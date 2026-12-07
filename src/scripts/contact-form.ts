/**
 * Progressive enhancement for the contact form:
 * - localized validation messages, an error summary and per-field errors;
 * - a character counter for the project description;
 * - URL-encoded AJAX submission to the form's own action (Netlify Forms), so a
 *   network failure keeps the user's text in the form. On success the browser
 *   goes to the localized confirmation page.
 * Without JavaScript the form still posts natively with browser validation.
 */
interface Messages {
  summary: string;
  required: string;
  email: string;
  tooShort: string;
  tooLong: string;
  select: string;
  consent: string;
  network: string;
  sending: string;
  characterCount: string;
}

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fill = (template: string, values: Record<string, number>) =>
  template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );

function validate(el: Control, m: Messages): string {
  if (el instanceof HTMLInputElement && el.type === 'checkbox') {
    return el.required && !el.checked ? m.consent : '';
  }
  const value = el.value.trim();
  if (el instanceof HTMLSelectElement) return el.required && !value ? m.select : '';
  if (!value) return el.required ? m.required : '';
  if (el instanceof HTMLInputElement && el.type === 'email' && !EMAIL.test(value)) return m.email;
  const min = 'minLength' in el ? el.minLength : -1;
  const max = 'maxLength' in el ? el.maxLength : -1;
  if (min > 0 && value.length < min) return fill(m.tooShort, { min });
  if (max > 0 && value.length > max) return fill(m.tooLong, { max });
  return '';
}

function labelText(form: HTMLFormElement, el: Control): string {
  const label = form.querySelector<HTMLLabelElement>(`label[for="${el.id}"]`);
  return (label?.textContent ?? el.name).replace(/\s+/g, ' ').trim();
}

function setError(el: Control, message: string): void {
  const field = el.closest('.field');
  if (!field) return;
  const errorId = `${el.id}-error`;
  let error = field.querySelector<HTMLElement>(`#${errorId}`);
  const describedBy = (el.getAttribute('aria-describedby') ?? '')
    .split(' ')
    .filter((id) => id && id !== errorId);

  if (message) {
    if (!error) {
      error = document.createElement('p');
      error.id = errorId;
      error.className = 'field-error';
      field.append(error);
    }
    error.textContent = message;
    el.setAttribute('aria-invalid', 'true');
    el.setAttribute('aria-describedby', [...describedBy, errorId].join(' '));
  } else {
    error?.remove();
    el.removeAttribute('aria-invalid');
    if (describedBy.length) el.setAttribute('aria-describedby', describedBy.join(' '));
    else el.removeAttribute('aria-describedby');
  }
}

function init(form: HTMLFormElement): void {
  const m = JSON.parse(form.dataset['messages'] ?? '{}') as Messages;
  const summary = document.getElementById('form-summary');
  const summaryList = summary?.querySelector('ul');
  const status = document.getElementById('form-status');
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]');
  const submitLabel = submit?.textContent?.trim() ?? '';
  const controls = [...form.querySelectorAll<Control>('input, select, textarea')].filter(
    (el) => el.id && el.type !== 'hidden' && el.name !== 'bot-field',
  );
  let sending = false;

  form.noValidate = true;

  // Character counter
  for (const counter of form.querySelectorAll<HTMLElement>('[data-count-for]')) {
    const target = document.getElementById(counter.dataset['countFor'] ?? '') as Control | null;
    if (!target || !('maxLength' in target)) continue;
    const update = () => {
      counter.textContent = fill(m.characterCount, {
        count: target.value.length,
        max: target.maxLength,
      });
    };
    target.addEventListener('input', update);
    update();
  }

  // Re-validate live once a field has been flagged.
  for (const el of controls) {
    const recheck = () => {
      if (el.getAttribute('aria-invalid') === 'true') setError(el, validate(el, m));
    };
    el.addEventListener('input', recheck);
    el.addEventListener('change', recheck);
    el.addEventListener('blur', () => {
      if (el.value.trim()) setError(el, validate(el, m));
    });
  }

  const setSending = (on: boolean) => {
    sending = on;
    if (!submit) return;
    submit.setAttribute('aria-disabled', String(on));
    submit.textContent = on ? m.sending : submitLabel;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;
    if (status) status.textContent = '';

    const results = controls.map((el) => ({ el, message: validate(el, m) }));
    for (const { el, message } of results) setError(el, message);
    const invalid = results.filter(({ message }) => message !== '');

    if (invalid.length) {
      if (summary && summaryList) {
        summaryList.replaceChildren(
          ...invalid.map(({ el, message }) => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = `#${el.id}`;
            a.textContent = `${labelText(form, el)}: ${message}`;
            a.addEventListener('click', (e) => {
              e.preventDefault();
              el.focus();
            });
            li.append(a);
            return li;
          }),
        );
        summary.hidden = false;
        summary.focus();
      } else {
        invalid[0]?.el.focus();
      }
      return;
    }
    if (summary) summary.hidden = true;

    setSending(true);
    try {
      const body = new URLSearchParams();
      for (const [key, value] of new FormData(form)) {
        if (typeof value === 'string') body.append(key, value);
      }
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      window.location.assign(form.action);
    } catch {
      setSending(false);
      if (status) status.textContent = m.network;
    }
  });
}

const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
if (form) init(form);

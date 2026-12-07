/**
 * Site-wide progressive enhancements. Every feature works (or degrades to plain links)
 * without this script.
 */
const root = document.documentElement;
const THEME_KEY = 'vs-theme';

/* Theme ------------------------------------------------------------------ */
const themeToggles = document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]');

function applyThemeLabels(): void {
  const isDark = root.dataset['theme'] !== 'light';
  themeToggles.forEach((btn) => {
    // The button is named after the theme it switches to.
    const label = isDark ? btn.dataset['labelLight'] : btn.dataset['labelDark'];
    if (label) btn.setAttribute('aria-label', label);
  });
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', isDark ? '#0b1220' : '#f5f7fa');
}

themeToggles.forEach((btn) => {
  btn.addEventListener('click', () => {
    const next = root.dataset['theme'] === 'light' ? 'dark' : 'light';
    root.dataset['theme'] = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* storage unavailable: the choice lasts for this page only */
    }
    applyThemeLabels();
  });
});
applyThemeLabels();

/* Mobile navigation ------------------------------------------------------ */
const header = document.querySelector<HTMLElement>('[data-header]');
const menuToggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const mobileNav = document.querySelector<HTMLElement>('[data-mobile-nav]');

function setMenu(open: boolean, restoreFocus = true): void {
  if (!menuToggle || !mobileNav || !header) return;
  if (open) {
    const top = Math.max(0, header.getBoundingClientRect().bottom);
    mobileNav.style.setProperty('--mobile-top', `${top}px`);
  }
  menuToggle.setAttribute('aria-expanded', String(open));
  const label = open ? menuToggle.dataset['labelClose'] : menuToggle.dataset['labelOpen'];
  if (label) menuToggle.setAttribute('aria-label', label);
  mobileNav.classList.toggle('is-open', open);
  root.classList.toggle('menu-open', open);
  if (open) mobileNav.querySelector<HTMLElement>('a')?.focus();
  else if (restoreFocus) menuToggle.focus();
}

menuToggle?.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});
mobileNav?.addEventListener('click', (event) => {
  if ((event.target as Element).closest('a')) setMenu(false, false);
});
window.matchMedia('(min-width: 75rem)').addEventListener('change', (e) => {
  if (e.matches) setMenu(false, false);
});

/* Services mega menu ----------------------------------------------------- */
const mega = document.querySelector<HTMLElement>('[data-mega]');
const megaToggle = mega?.querySelector<HTMLButtonElement>('[data-mega-toggle]');
const megaPanel = mega?.querySelector<HTMLElement>('[data-mega-panel]');

function setMega(open: boolean): void {
  if (!megaToggle || !megaPanel) return;
  megaToggle.setAttribute('aria-expanded', String(open));
  megaPanel.hidden = !open;
}

if (mega && megaToggle && megaPanel) {
  megaToggle.addEventListener('click', () => {
    setMega(megaToggle.getAttribute('aria-expanded') !== 'true');
  });
  mega.addEventListener('focusout', (event) => {
    if (!mega.contains(event.relatedTarget as Node | null)) setMega(false);
  });
  document.addEventListener('click', (event) => {
    if (!mega.contains(event.target as Node)) setMega(false);
  });
  // Hover intent for fine pointers; click and keyboard remain the primary controls.
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let hoverTimer: number | undefined;
    mega.addEventListener('pointerenter', () => {
      window.clearTimeout(hoverTimer);
      hoverTimer = window.setTimeout(() => setMega(true), 120);
    });
    mega.addEventListener('pointerleave', () => {
      window.clearTimeout(hoverTimer);
      hoverTimer = window.setTimeout(() => setMega(false), 220);
    });
  }
}

/* Escape closes whatever is open ----------------------------------------- */
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (megaToggle?.getAttribute('aria-expanded') === 'true') {
    setMega(false);
    megaToggle.focus();
  }
  if (menuToggle?.getAttribute('aria-expanded') === 'true') setMenu(false);
});

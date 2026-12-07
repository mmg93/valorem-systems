/**
 * Replays the Resolution diagram once: business → analysis → architecture → engineering → value.
 * Runs only when motion is allowed. Every animation uses `fill: 'backwards'`, so after it
 * ends the stylesheet's resting state applies — the script never owns the final look.
 */
const STAGE_MS = 640;
const START_MS = 150;
const EASE = 'cubic-bezier(0.2, 0.7, 0.1, 1)';

function play(view: HTMLElement): void {
  const steps = [...view.querySelectorAll<HTMLElement>('.rl-step')];
  const shapes = [...view.querySelectorAll<SVGElement>('[data-anim]')];
  const targets = shapes.map((el) => Number(getComputedStyle(el).opacity) || 1);

  shapes.forEach((el, i) => {
    const stage = Number(el.dataset['stage']);
    const kind = el.dataset['anim'];
    const base = START_MS + stage * STAGE_MS;
    const opacity = targets[i] ?? 1;
    const jitter = kind === 'point' || kind === 'line' ? Math.random() * STAGE_MS * 0.55 : 0;
    const options: KeyframeAnimationOptions = {
      delay: base + jitter,
      easing: EASE,
      fill: 'backwards',
    };

    if (kind === 'seg') {
      el.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
        ...options,
        duration: STAGE_MS,
        easing: 'cubic-bezier(0.45, 0, 0.55, 1)',
      });
    } else if (kind === 'line') {
      el.animate(
        [
          { strokeDashoffset: 1, strokeDasharray: 1, opacity },
          { strokeDashoffset: 0, strokeDasharray: 1, opacity },
        ],
        {
          ...options,
          duration: STAGE_MS * 0.8,
        },
      );
    } else if (kind === 'grid') {
      el.animate([{ opacity: 0 }, { opacity }], { ...options, duration: STAGE_MS });
    } else {
      el.animate(
        [
          { opacity: 0, transform: 'scale(0.4)' },
          { opacity, transform: 'scale(1)' },
        ],
        { ...options, duration: kind === 'node' ? STAGE_MS * 1.4 : STAGE_MS * 0.7 },
      );
    }
  });

  steps.forEach((step, i) => {
    window.setTimeout(
      () => {
        steps.forEach((s) => s.classList.toggle('is-current', s === step));
      },
      START_MS + i * STAGE_MS,
    );
  });
  window.setTimeout(
    () => steps.forEach((s) => s.classList.remove('is-current')),
    START_MS + steps.length * STAGE_MS + 900,
  );
}

const figure = document.querySelector<HTMLElement>('[data-resolution]');
if (figure) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // The orientation currently displayed (the other one is display: none).
  const view = [...figure.querySelectorAll<HTMLElement>('.rl-view')].find(
    (v) => v.offsetParent !== null,
  );
  const canAnimate =
    view && !reduce && 'animate' in Element.prototype && 'IntersectionObserver' in window;
  figure.classList.add('is-ready');
  if (canAnimate) {
    // Hold the empty state until the diagram is actually seen, then play once.
    figure.classList.add('is-pending');
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        figure.classList.remove('is-pending');
        play(view);
      },
      { threshold: 0.35 },
    );
    observer.observe(view);
  }
}

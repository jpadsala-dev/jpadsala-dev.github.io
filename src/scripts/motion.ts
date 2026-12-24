import { animate, inView, scroll, stagger, spring } from 'motion';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

/**
 * 1. Audience Switcher (runs in BOTH reduced-motion and full-motion modes so
 *    tabs remain 100% interactive and keyboard-accessible).
 */
function initAudienceSwitcher() {
  const roots = document.querySelectorAll<HTMLElement>('[data-audience-tabs]');
  roots.forEach((root) => {
    const tablist = root.querySelector<HTMLElement>('[role="tablist"]');
    const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const panels = Array.from(root.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
    const indicator = root.querySelector<HTMLElement>('[data-tab-indicator]');
    const activeLabel = root.querySelector<HTMLElement>('[data-audience-active-label]');

    if (!tablist || tabs.length === 0 || panels.length === 0) return;

    let activeIndex = Math.max(
      0,
      tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true')
    );

    const positionIndicator = (index: number, immediate = false) => {
      const tab = tabs[index];
      if (!tab || !indicator) return;
      const x = tab.offsetLeft;
      const width = tab.offsetWidth;

      if (immediate || reducedMotion) {
        indicator.style.transform = `translateX(${x}px)`;
        indicator.style.width = `${width}px`;
        indicator.style.opacity = '1';
      } else {
        animate(
          indicator,
          { x, width, opacity: 1 },
          { type: spring, stiffness: 420, damping: 34 }
        );
      }
    };

    const activate = (nextIndex: number, focusTab = false, immediate = false) => {
      if (nextIndex < 0 || nextIndex >= tabs.length) return;
      const changed = nextIndex !== activeIndex;
      activeIndex = nextIndex;

      const activeTab = tabs[activeIndex];
      const accent = activeTab.dataset.accent ?? '#146ef5';
      root.style.setProperty('--active-accent', accent);

      if (activeLabel) {
        activeLabel.textContent = activeTab.dataset.label ?? activeTab.textContent ?? '';
      }

      tabs.forEach((tab, i) => {
        const selected = i === activeIndex;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
      });

      panels.forEach((panel, i) => {
        const show = i === activeIndex;
        panel.hidden = !show;
        if (show && changed && !reducedMotion && !immediate) {
          animate(
            panel,
            { opacity: [0, 1], y: [8, 0] },
            { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
          );
        } else if (show) {
          panel.style.opacity = '1';
          panel.style.transform = 'none';
        }
      });

      positionIndicator(activeIndex, immediate);

      if (focusTab) {
        activeTab.focus();
      }
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activate(index, false, false));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          activate((index + 1) % tabs.length, true, false);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          activate((index - 1 + tabs.length) % tabs.length, true, false);
        } else if (e.key === 'Home') {
          e.preventDefault();
          activate(0, true, false);
        } else if (e.key === 'End') {
          e.preventDefault();
          activate(tabs.length - 1, true, false);
        }
      });
    });

    // Keep gliding pill aligned if fonts finish loading or window resizes.
    const syncLayout = () => positionIndicator(activeIndex, true);
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(syncLayout);
      ro.observe(tablist);
    } else {
      window.addEventListener('resize', syncLayout, { passive: true });
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncLayout).catch(() => {});
    }

    activate(activeIndex, false, true);
  });
}

/**
 * 2. Scroll-linked #146ef5 top progress rail.
 */
function initScrollProgress() {
  const bar = document.querySelector<HTMLElement>('.scroll-progress');
  if (!bar) return;
  scroll(animate(bar, { scaleX: [0, 1] }, { ease: 'linear' }));
}

/**
 * 3. Hero staggered masked line reveal + spring entrance on Release Spec card.
 */
function initHeroEntrance() {
  const lines = Array.from(document.querySelectorAll<HTMLElement>('[data-hero-line]'));
  if (lines.length > 0) {
    animate(
      lines,
      { y: ['105%', '0%'], opacity: [0, 1] },
      { duration: 0.65, delay: stagger(0.08), ease: [0.22, 1, 0.36, 1] }
    );
  }

  const card = document.querySelector<HTMLElement>('[data-hero-card]');
  if (card) {
    animate(
      card,
      { opacity: [0, 1], y: [22, 0], scale: [0.985, 1] },
      { type: spring, stiffness: 260, damping: 26, delay: 0.14 }
    );
  }
}

/**
 * 4. Desktop fine-pointer rAF-throttled radial spotlight on [data-spotlight] cards.
 */
function initSpotlights() {
  if (!finePointer) return;
  const cards = document.querySelectorAll<HTMLElement>('[data-spotlight]');
  cards.forEach((card) => {
    let rafId = 0;
    let clientX = 0;
    let clientY = 0;

    const commit = () => {
      rafId = 0;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${clientX - rect.left}px`);
      card.style.setProperty('--my', `${clientY - rect.top}px`);
    };

    card.addEventListener(
      'pointermove',
      (e) => {
        clientX = e.clientX;
        clientY = e.clientY;
        if (!rafId) rafId = requestAnimationFrame(commit);
      },
      { passive: true }
    );
  });
}

/**
 * 5. Safe inView staggered reveals on [data-reveal-group] and standalone [data-reveal].
 *    Marks any element already in or above the viewport immediately so nothing ever stays hidden.
 */
function initReveals() {
  const allReveals = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (allReveals.length === 0) return;

  const isInOrAboveViewport = (el: HTMLElement) => {
    const rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight * 0.96;
  };

  allReveals.forEach((el) => {
    if (isInOrAboveViewport(el)) {
      el.classList.add('is-revealed');
    }
  });

  // Enable initial-hidden CSS only after above-the-fold items are marked revealed.
  document.documentElement.classList.add('motion-ready');

  const handled = new Set<HTMLElement>();

  const groups = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal-group]'));
  groups.forEach((group) => {
    const children = Array.from(group.querySelectorAll<HTMLElement>('[data-reveal]'));
    children.forEach((c) => handled.add(c));
    const pending = children.filter((c) => !c.classList.contains('is-revealed'));
    if (pending.length === 0) return;

    inView(
      group,
      () => {
        pending.forEach((el) => el.classList.add('is-revealed'));
        animate(
          pending,
          { opacity: [0, 1], y: [18, 0] },
          { duration: 0.5, delay: stagger(0.055), ease: [0.22, 1, 0.36, 1] }
        );
      },
      { amount: 0.05 }
    );
  });

  allReveals.forEach((el) => {
    if (handled.has(el) || el.classList.contains('is-revealed')) return;
    inView(
      el,
      () => {
        el.classList.add('is-revealed');
        animate(
          el,
          { opacity: [0, 1], y: [18, 0] },
          { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
        );
      },
      { amount: 0.05 }
    );
  });
}

/**
 * 6. Animated tabular counters ([data-count-up]) that play once in view and
 *    always settle on the exact SSR text.
 */
function initCounters() {
  const counters = Array.from(document.querySelectorAll<HTMLElement>('[data-count-up]'));
  counters.forEach((el) => {
    const rawTarget = Number(el.dataset.countUp);
    if (!Number.isFinite(rawTarget)) return;

    const prefix = el.dataset.countPrefix ?? '';
    const suffix = el.dataset.countSuffix ?? '';
    const decimals = Number(el.dataset.countDecimals ?? 0);
    const finalText = el.textContent?.trim() || `${prefix}${rawTarget.toFixed(decimals)}${suffix}`;

    let played = false;
    const run = () => {
      if (played) return;
      played = true;
      const controls = animate(0, rawTarget, {
        duration: 0.95,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (latest) => {
          const formatted = decimals > 0 ? latest.toFixed(decimals) : String(Math.round(latest));
          el.textContent = `${prefix}${formatted}${suffix}`;
        },
      });
      controls.finished.then(() => {
        el.textContent = finalText;
      });
    };

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
      run();
    } else {
      inView(el, () => run(), { amount: 0.25 });
    }
  });
}

/**
 * 7. Subtle ±3° fine-pointer 3D tilt on [data-tilt] project cards.
 */
function initTilt() {
  if (!finePointer) return;
  const cards = document.querySelectorAll<HTMLElement>('[data-tilt]');
  cards.forEach((card) => {
    let rafId = 0;
    let rx = 0;
    let ry = 0;

    const apply = () => {
      rafId = 0;
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    };

    card.addEventListener(
      'pointermove',
      (e) => {
        const rect = card.getBoundingClientRect();
        const px = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
        const py = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
        rx = -py * 3;
        ry = px * 3;
        if (!rafId) rafId = requestAnimationFrame(apply);
      },
      { passive: true }
    );

    card.addEventListener('pointerleave', () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      card.style.transform = '';
    });
  });
}

/**
 * 8. Desktop fine-pointer rAF-throttled monochrome grid cursor reveal on .hero.
 */
function initHeroGridReveal() {
  if (!finePointer) return;
  const hero = document.querySelector<HTMLElement>('.hero');
  if (!hero) return;

  let rafId = 0;
  let clientX = 0;
  let clientY = 0;

  const commit = () => {
    rafId = 0;
    const rect = hero.getBoundingClientRect();
    hero.style.setProperty('--hx', `${clientX - rect.left}px`);
    hero.style.setProperty('--hy', `${clientY - rect.top}px`);
  };

  hero.addEventListener(
    'pointermove',
    (e) => {
      clientX = e.clientX;
      clientY = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(commit);
    },
    { passive: true }
  );

  hero.addEventListener('pointerleave', () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    hero.style.removeProperty('--hx');
    hero.style.removeProperty('--hy');
  });
}

// Always wire accessible interactive tabs.
initAudienceSwitcher();

// Only run decorative/motion choreography when user allows motion.
if (!reducedMotion) {
  initScrollProgress();
  initHeroEntrance();
  initSpotlights();
  initReveals();
  initCounters();
  initTilt();
  initHeroGridReveal();
}

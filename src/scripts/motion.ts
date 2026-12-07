import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

declare global { interface Window { __motionReady?: boolean } }

const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];
const EASE = 'expo.out';
// Scrolling is the browser's own (fast, off the main thread); anchor links glide via CSS scroll-behavior.

// In-page links glide with the browser's own smooth scrolling (respects scroll-padding).
function anchors() {
  document.addEventListener('click', e => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    const hash = a?.getAttribute('href');
    if (!a || !hash || hash === '#') return;
    const target = document.querySelector<HTMLElement>(hash);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', hash);
  });
}

/* ---------------------------------------------------------------- one shared "has come into view" watcher */
// A single IntersectionObserver for every reveal, count-up and photo effect, instead of dozens of scroll listeners.
const watchers = new Map<Element, (el: HTMLElement, order: number) => void>();
const seen = new IntersectionObserver(entries => {
  let order = 0;
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    const run = watchers.get(entry.target);
    seen.unobserve(entry.target);
    watchers.delete(entry.target);
    run?.(entry.target as HTMLElement, order++);
  }
}, { rootMargin: '0px 0px -8% 0px' });
const whenSeen = (el: Element, run: (el: HTMLElement, order: number) => void) => { watchers.set(el, run); seen.observe(el); };

/* ---------------------------------------------------------------- header + progress */
function header() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  gsap.to(bar, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

  const head = document.querySelector<HTMLElement>('.site-header');
  if (!head) return;
  // Off-screen switch between the in-hero header and the floating one, so it never visibly jumps.
  const instant = (fn: () => void) => { head.style.transition = 'none'; fn(); void head.offsetHeight; head.style.transition = ''; };
  let last = 0;
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: self => {
      const y = self.scroll();
      const floating = head.classList.contains('is-floating');
      if (!floating && y > 320) instant(() => head.classList.add('is-floating'));
      else if (floating && y < 6) instant(() => head.classList.remove('is-floating', 'is-shown'));
      if (head.classList.contains('is-floating')) {
        if (y < last - 2) head.classList.add('is-shown');
        else if (y > last + 2) head.classList.remove('is-shown');
      }
      if (head.querySelector('details[open]')) head.classList.add('is-shown');
      last = y;
    },
  });
}

/* ---------------------------------------------------------------- headings */
function splitHeadings() {
  const targets = $$([
    'main h2:not(.visually-hidden)',
  ].join(','))
    .filter(el => !el.closest('.info-card, .booking-card, .booking-help, .callback-complete, dialog, .concept-card, .prototype-hero'));
  targets.forEach(el => {
    const above = el.getBoundingClientRect().top < innerHeight;
    SplitText.create(el, {
      type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true,
      onSplit(self) {
        gsap.set(el, { visibility: 'visible' });
        return gsap.from(self.lines, {
          yPercent: 115, rotate: 2.5, duration: 1.25, stagger: 0.09, ease: EASE,
          delay: above ? 0.25 : 0,
          scrollTrigger: above ? undefined : { trigger: el, start: 'top 88%', once: true },
        });
      },
    });
  });
}

/* ---------------------------------------------------------------- reveals */
const REVEAL = [
  '.clinic-finder-grid > li', '.treatment-grid > .treatment-card', '.team-grid > li',
  '.testimonial-grid > li', '.branch-review-links > li', '.resource-grid > *', '.why-layout li',
  '.branch-grid > *', '.info-card', '.faq details', '.stories', '.credentials li', '.choice-list li',
  '.concept-card', '.founder-feature > div', '.impact-stats li', '.impact-copy > :not(h2)', '.booking-card',
  '.neighbourhood-clinics li', '.visit-intro > :not(h2)', '.visit-steps li', '.closing-inner > :not(div)', '.closing-inner > div > p',
  '.section-title > p', '.section-title > a', '.finder-lead', '.source-note', '.team-note', '.branch-review-heading',
  '.patient-video-more', '.body-copy > *', '.detail-note', '.inline-cta', '.branch-photo',
  '.treatment-hero-photo', '.about-photo', '.experience-figures > div', '.treatment-marquee',
].join(',');

// Elements fade up with CSS transitions (GPU-friendly); JS only adds a class when they come into view.
function reveals() {
  const show = (el: HTMLElement, order: number) => {
    const delay = Math.min(order * 80, 400);
    if (delay) el.style.transitionDelay = `${delay}ms`;
    el.classList.add('is-in');
    // Once settled, hand transitions back to the element's own hover effects.
    setTimeout(() => { el.style.transitionDelay = ''; el.classList.add('is-done'); }, delay + 1700);
  };
  // Anything at the top of a page (hero, page intro) is animated by CSS on first paint instead.
  const atTop = (el: Element) => !!el.closest('.prototype-hero, .page-intro, .booking-page');
  $$(REVEAL).filter(el => !atTop(el)).forEach(el => { el.classList.add('reveal'); whenSeen(el, show); });
  // Photos: framed photos open from a clipped frame; card photos settle from a slight zoom.
  $$('.founder-feature img, .treatment-hero-photo, .about-photo, .branch-photo img, .home-portrait').filter(el => !atTop(el)).forEach(el => { el.classList.add('reveal-clip'); whenSeen(el, show); });
  $$('.treatment-card-photo, .video-media').forEach(el => { el.classList.add('reveal-zoom'); whenSeen(el, show); });
}

/* ---------------------------------------------------------------- numbers */
function counters() {
  $$('.experience-figures dd, .impact-stats strong').forEach(el => {
    const m = el.textContent!.trim().match(/^([\d,]+)(.*)$/);
    if (!m) return;
    const to = Number(m[1].replace(/,/g, ''));
    const suffix = m[2];
    const finalText = el.textContent!.trim();
    el.setAttribute('aria-label', finalText);
    // Keep the box at its final width while counting, so nothing around it reflows.
    el.style.minWidth = `${el.getBoundingClientRect().width}px`;
    el.textContent = '0' + suffix;
    whenSeen(el, () => {
      const o = { v: 0 };
      gsap.to(o, { v: to, duration: 2, ease: 'power3.out', onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString('en-IN') + suffix), onComplete: () => { el.textContent = finalText; } });
    });
  });
}

/* ---------------------------------------------------------------- first visit journey */
function journey() {
  const list = document.querySelector<HTMLElement>('.visit-steps');
  if (!list) return;
  gsap.fromTo(list, { '--progress': 0 }, {
    '--progress': 1, ease: 'none',
    scrollTrigger: { trigger: list, start: 'top 70%', end: 'bottom 55%', scrub: true },
  });
  $$('li', list).forEach(step => {
    ScrollTrigger.create({ trigger: step, start: 'top 68%', end: 'bottom 30%', toggleClass: { targets: step, className: 'is-active' } });
  });
}

/* ---------------------------------------------------------------- marquee */
function marquee() {
  const rows = $$('[data-marquee]');
  if (!rows.length) return;
  const lean = rows.map(r => gsap.quickTo(r, 'skewX', { duration: 0.5, ease: 'power3' }));
  ScrollTrigger.create({
    onUpdate: st => {
      const v = gsap.utils.clamp(-8, 8, st.getVelocity() / 260);
      lean.forEach(set => set(-v));
    },
  });
  // Pause the marquee while it is off screen.
  $$('.treatment-marquee').forEach(el => ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', toggleClass: { targets: el, className: 'is-live' } }));
}

/* ---------------------------------------------------------------- magnetic buttons */
function magnetic() {
  if (!finePointer.matches) return;
  $$('[data-magnetic], .closing-inner .button, .visit-intro .button, .founder-feature .button').forEach(el => {
    const x = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, .4)' });
    const y = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, .4)' });
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * 0.3);
      y((e.clientY - r.top - r.height / 2) * 0.4);
    });
    el.addEventListener('pointerleave', () => { x(0); y(0); });
  });
}

/* ---------------------------------------------------------------- home hero */
function hero() {
  const root = document.querySelector<HTMLElement>('[data-hero]');
  if (!root) return;

  // The entrance (headline, tooth, chips, crew, badge) is pure CSS in motion.css, so it starts on first paint
  // without waiting for this script.

  // Scroll: the scene eases back while the copy drifts away.
  gsap.to('[data-hero-scene]', {
    yPercent: -10, scale: 0.94, ease: 'none',
    scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
  });
  gsap.to(root.querySelector('.relative.z-10'), {
    yPercent: -18, opacity: 0.2, ease: 'none',
    scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
  });
  // Every looping hero animation (crew, chips, badge ring) pauses once the hero is off screen.
  ScrollTrigger.create({
    trigger: root, start: 'top bottom', end: 'bottom top',
    onToggle: self => root.classList.toggle('is-paused', !self.isActive),
  });

  // Pointer: the tooth tilts toward the cursor.
  const tooth = root.querySelector<HTMLElement>('[data-hero-tilt]');
  if (tooth && finePointer.matches) {
    const rx = gsap.quickTo(tooth, 'rotationX', { duration: 1, ease: 'power3' });
    const ry = gsap.quickTo(tooth, 'rotationY', { duration: 1, ease: 'power3' });
    root.addEventListener('pointermove', e => {
      const r = root.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 22);
      rx(-((e.clientY - r.top) / r.height - 0.5) * 14);
    });
    root.addEventListener('pointerleave', () => { rx(0); ry(0); });
  }
}

/* ---------------------------------------------------------------- WhatsApp: badge → corner */
function whatsapp() {
  const fab = document.querySelector<HTMLElement>('[data-wa-fab]');
  if (!fab) return;
  const core = fab.querySelector<HTMLElement>('.wa-fab-core')!;
  const shell = fab.querySelector<HTMLElement>('.wa-fab-shell');
  const label = fab.querySelector<HTMLElement>('.wa-fab-label')!;
  const badge = document.querySelector<HTMLElement>('[data-wa-origin]');
  const hero = document.querySelector<HTMLElement>('[data-hero]');

  // Other pages: the button simply pops in.
  if (!badge || !hero) {
    fab.dataset.state = 'corner';
    gsap.from(fab, { scale: 0, rotate: -120, duration: 1, ease: 'back.out(1.7)', delay: 0.8, clearProps: 'transform' });
    return;
  }

  const state = { p: 0 };
  const ease = gsap.parseEase('power3.inOut');
  const smooth = (a: number, b: number, t: number) => { const x = gsap.utils.clamp(0, 1, (t - a) / (b - a)); return x * x * (3 - 2 * x); };
  let corner = { x: 0, y: 0, w: 1 };
  let flying = false;

  // Where the button sits when it has landed (measured once per flight, not every frame).
  const measureCorner = () => {
    const prev = fab.style.transform;
    fab.style.transform = 'none';
    const r = fab.getBoundingClientRect();
    fab.style.transform = prev;
    corner = { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width };
  };
  // Start the flying copy's text ring at exactly the same angle as the hero badge's.
  const ringAnim = (el: Element | null) => el?.querySelector('.wa-badge-ring')?.getAnimations?.()[0];
  const syncRings = () => {
    const from = ringAnim(badge), to = ringAnim(fab);
    if (from && to && from.currentTime != null) to.currentTime = from.currentTime;
  };

  const render = () => {
    const t = ease(state.p);
    const b = badge.getBoundingClientRect();
    if (!b.width) {
      // Badge not shown at this size: pop in place instead of flying.
      gsap.set(fab, { x: 0, y: 0, scale: t, rotate: (1 - t) * -120, opacity: t > 0 ? 1 : 0 });
      return;
    }
    const bx = b.left + b.width / 2, by = b.top + b.height / 2;
    // One smooth arc (quadratic curve) from the badge to the corner, lifted a little above both ends.
    const cx = (bx + corner.x) / 2;
    const cy = Math.min(by, corner.y) - Math.abs(corner.x - bx) * 0.16;
    const u = 1 - t;
    const x = u * u * bx + 2 * u * t * cx + t * t * corner.x;
    const y = u * u * by + 2 * u * t * cy + t * t * corner.y;
    const scale = (b.width + (corner.w - b.width) * t) / corner.w;
    // A full roll to the left, so it starts and ends upright.
    fab.style.transform = `translate3d(${x - corner.x}px, ${y - corner.y}px, 0) scale(${scale}) rotate(${-360 * t}deg)`;
    if (shell) shell.style.opacity = String(1 - smooth(0.12, 0.6, t));
    core.style.transform = `scale(${0.56 + 0.44 * smooth(0.18, 0.78, t)})`;
  };

  const takeOff = () => {
    if (flying) return;
    flying = true;
    gsap.killTweensOf(core);
    measureCorner();
    syncRings();
    render(); // positioned on the badge before it becomes visible, so nothing flashes in the corner
    fab.dataset.state = 'flying';
    fab.style.opacity = '1';
    badge.style.visibility = 'hidden';
    // Re-positioned every frame from the badge's live position, and on every scroll event too
    // (scroll events carry the fresh scroll position), so it never trails the page by a frame.
    gsap.ticker.add(render);
    addEventListener('scroll', render, { passive: true });
  };

  const land = (to: 0 | 1) => {
    gsap.ticker.remove(render);
    removeEventListener('scroll', render);
    flying = false;
    fab.style.transform = '';
    core.style.transform = '';
    if (shell) shell.style.opacity = '';
    if (to === 1) {
      fab.dataset.state = 'corner';
      // Soft landing: a small squash and settle, starting from its current size (no jump).
      gsap.timeline()
        .to(core, { scale: 1.1, duration: 0.16, ease: 'power2.out' })
        .to(core, { scale: 1, duration: 0.7, ease: 'elastic.out(1, .5)', clearProps: 'transform' });
      gsap.fromTo(label, { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out', delay: 0.2, clearProps: 'all' });
      fab.classList.add('is-peeking');
      setTimeout(() => fab.classList.remove('is-peeking'), 2600);
    } else {
      fab.dataset.state = 'docked';
      fab.style.opacity = '';
      badge.style.visibility = '';
    }
  };

  const fly = (to: 0 | 1) => {
    gsap.killTweensOf(state);
    takeOff();
    gsap.to(state, { p: to, duration: 1.05, ease: 'none', onComplete: () => land(to) });
  };

  ScrollTrigger.create({
    trigger: hero, start: 'bottom 72%',
    onEnter: () => fly(1),
    onLeaveBack: () => fly(0),
  });
  addEventListener('resize', () => { if (flying) measureCorner(); });
}

/* ---------------------------------------------------------------- init */
function init() {
  window.__motionReady = true;
  if (reduce.matches) {
    document.documentElement.classList.remove('js-motion');
    const fab = document.querySelector<HTMLElement>('[data-wa-fab]');
    if (fab) fab.dataset.state = 'corner';
    return;
  }
  document.documentElement.classList.add('js-motion');
  // What you can see first runs straight away…
  anchors();
  header();
  hero();
  whatsapp();
  reveals();
  counters();
  // …the rest waits until the browser is idle, so the first screen is ready sooner.
  const later = () => { journey(); marquee(); magnetic(); ScrollTrigger.refresh(); };
  if ('requestIdleCallback' in window) requestIdleCallback(later, { timeout: 500 }); else setTimeout(later, 200);
  // Split text only once the font is in, so line breaks are measured correctly.
  document.fonts.ready.then(() => { splitHeadings(); ScrollTrigger.refresh(); });
}

init();

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

declare global { interface Window { __motionReady?: boolean; __lenis?: Lenis | null } }

const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];
const EASE = 'expo.out';

/* ---------------------------------------------------------------- smooth scroll */
let lenis: Lenis | null = null;
function initLenis() {
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  window.__lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.addEventListener('click', e => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    const hash = a?.getAttribute('href');
    if (!a || !hash || hash === '#') return;
    const target = document.querySelector<HTMLElement>(hash);
    if (!target) return;
    e.preventDefault();
    lenis!.scrollTo(target, { offset: -24, duration: 1.4 });
    history.replaceState(null, '', hash);
  });
  // Keep native behaviour inside open dialogs.
  document.querySelectorAll('dialog').forEach(d => d.setAttribute('data-lenis-prevent', ''));
}

/* ---------------------------------------------------------------- custom cursor */
function initCursor() {
  if (!finePointer.matches) return;
  const c = document.createElement('div');
  c.className = 'cursor is-hidden';
  c.setAttribute('aria-hidden', 'true');
  c.innerHTML = '<span></span>';
  document.body.appendChild(c);
  const label = c.querySelector('span')!;
  const x = gsap.quickTo(c, 'x', { duration: 0.45, ease: 'power3' });
  const y = gsap.quickTo(c, 'y', { duration: 0.45, ease: 'power3' });
  addEventListener('pointermove', e => { x(e.clientX); y(e.clientY); c.classList.remove('is-hidden'); }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => c.classList.add('is-hidden'));
  $$('.treatment-card').forEach(el => (el.dataset.cursor ||= 'View'));
  $$('.video-play').forEach(el => (el.dataset.cursor ||= 'Play'));
  document.addEventListener('pointerover', e => {
    const t = (e.target as Element).closest<HTMLElement>('[data-cursor]');
    c.classList.toggle('is-big', !!t);
    label.textContent = t?.dataset.cursor ?? '';
    c.classList.toggle('is-link', !t && !!(e.target as Element).closest('a, button, summary, label'));
  });
}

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
    '.page-intro h1', '.booking-intro h1',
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
  '.neighbourhood-clinics li', '.visit-intro > :not(h2)', '.closing-inner > :not(div)', '.closing-inner > div > p',
  '.section-title > p', '.section-title > a', '.finder-lead', '.source-note', '.team-note', '.branch-review-heading',
  '.patient-video-more', '.body-copy > *', '.detail-note', '.inline-cta', '.branch-photo', '.page-intro .lead',
  '.page-intro .actions', '.page-intro .breadcrumbs', '.page-intro .eyebrow', '.treatment-hero-photo', '.about-photo',
  '.booking-intro > *:not(h1)', '.experience-figures > div',
].join(',');

function reveals() {
  const items = $$(REVEAL).filter(el => !el.closest('.prototype-hero'));
  gsap.set(items, { opacity: 0, y: 42 });
  ScrollTrigger.batch(items, {
    start: 'top 92%', once: true,
    onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, duration: 1.1, ease: EASE, stagger: 0.08, overwrite: 'auto', clearProps: 'transform' }),
  });
  // Filters and tabs can reveal elements that were hidden at load.
  document.addEventListener('change', () => requestAnimationFrame(() => {
    ScrollTrigger.refresh();
    items.filter(el => !el.hidden && +getComputedStyle(el).opacity < 1 && el.getBoundingClientRect().top < innerHeight)
      .forEach(el => gsap.to(el, { opacity: 1, y: 0, duration: 0.8, ease: EASE }));
  }));
}

/* ---------------------------------------------------------------- numbers */
function counters() {
  $$('.experience-figures dd, .impact-stats strong').forEach(el => {
    const m = el.textContent!.trim().match(/^([\d,]+)(.*)$/);
    if (!m) return;
    const to = Number(m[1].replace(/,/g, ''));
    const suffix = m[2];
    const o = { v: 0 };
    el.setAttribute('aria-label', el.textContent!.trim());
    el.textContent = '0' + suffix;
    gsap.to(o, {
      v: to, duration: 2.2, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString('en-IN') + suffix),
    });
  });
  $$('.experience-figures > div, .testimonial-grid > li').forEach(el => {
    gsap.fromTo(el, { '--line': 0 }, { '--line': 1, duration: 1.4, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
}

/* ---------------------------------------------------------------- images */
function imagery() {
  $$('.founder-feature img, .treatment-hero-photo, .about-photo, .branch-photo img, .home-portrait').forEach(el => {
    gsap.fromTo(el, { clipPath: 'inset(14% 10% 14% 10% round 28px)' }, {
      clipPath: 'inset(0% 0% 0% 0% round 20px)', ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 40%', scrub: true },
    });
  });
  $$('.treatment-card-photo img, .video-media img').forEach(el => {
    gsap.fromTo(el, { scale: 1.2 }, {
      scale: 1, ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'center center', scrub: true },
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
  $$('li', list).forEach((step, i) => {
    gsap.from(step, { opacity: 0, y: 34, duration: 1, ease: EASE, scrollTrigger: { trigger: step, start: 'top 88%', once: true }, delay: i * 0.05 });
    ScrollTrigger.create({ trigger: step, start: 'top 68%', end: 'bottom 30%', toggleClass: { targets: step, className: 'is-active' } });
  });
}

/* ---------------------------------------------------------------- marquee */
function marquee() {
  const rows = $$('[data-marquee]');
  if (!rows.length) return;
  ScrollTrigger.create({
    onUpdate: st => {
      const v = gsap.utils.clamp(-8, 8, st.getVelocity() / 260);
      rows.forEach(r => gsap.to(r, { skewX: -v, duration: 0.5, ease: 'power3', overwrite: 'auto' }));
    },
  });
  $$('.treatment-marquee').forEach(r => gsap.from(r.children, { opacity: 0, x: 120, duration: 1.6, ease: EASE, scrollTrigger: { trigger: r, start: 'top 95%', once: true } }));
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

  // Mask each headline line so it can rise into place.
  const lines = $$('h1 .h-display', root);
  lines.forEach(l => { l.innerHTML = `<span class="h-line-inner">${l.innerHTML}</span>`; });
  const crew = $$('.tooth-crew .crew-drop', root);

  const tl = gsap.timeline({ defaults: { ease: EASE } });
  tl.set(root.querySelector('h1'), { visibility: 'visible' })
    .fromTo('.h-line-inner', { yPercent: 110, rotate: 3 }, { yPercent: 0, rotate: 0, duration: 1.4, stagger: 0.12 }, 0.15)
    .fromTo(root.querySelectorAll('.hero-reviews, .hero-experience'), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 1, stagger: 0.1 }, 0.1)
    .fromTo('[data-hero-tooth]', { scale: 0.6, opacity: 0, rotate: -12, y: 60 }, { scale: 1, opacity: 1, rotate: 0, y: 0, duration: 1.8 }, 0.1)
    .fromTo('[data-hero-ring]', { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.6 }, 0.2)
    .fromTo('[data-hero-fade]', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.1 }, 0.55)
    .fromTo('[data-hero-chip]', { scale: 0.5, opacity: 0, y: 20 }, { scale: 1, opacity: 1, y: 0, duration: 1, stagger: 0.12, ease: 'back.out(1.8)' }, 0.7)
    .fromTo('[data-hero-card]', { opacity: 0, y: 50, rotate: -4 }, { opacity: 1, y: 0, rotate: 0, duration: 1.3 }, 0.8)
    .fromTo('[data-hero-badge]', { scale: 0, rotate: -90, opacity: 1 }, { scale: 1, rotate: 0, opacity: 1, duration: 1.2, ease: 'back.out(1.6)' }, 1)
    .fromTo('[data-hero-sparkles] path', { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.8, stagger: 0.08, ease: 'back.out(3)' }, 1)
    // The crew drops in on bungee cords, one by one.
    .fromTo(crew, { y: -140, opacity: 0 }, { y: 0, opacity: 1, duration: 1.3, stagger: 0.18, ease: 'bounce.out' }, 1.15);

  // Scroll: the scene eases back while the copy drifts away.
  gsap.to('[data-hero-scene]', {
    yPercent: -10, scale: 0.94, ease: 'none',
    scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
  });
  gsap.to(root.querySelector('.relative.z-10'), {
    yPercent: -18, opacity: 0.2, ease: 'none',
    scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
  });
  // Chips float gently.
  $$('[data-hero-chip]', root).forEach((chip, i) => {
    gsap.to(chip, { y: i % 2 ? 10 : -10, duration: 2.6 + i * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2 + i * 0.3 });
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

/* ---------------------------------------------------------------- page intros */
function pageIntro() {
  const intro = document.querySelector<HTMLElement>('.page-intro, .booking-page');
  if (!intro || intro.closest('.prototype-hero')) return;
  gsap.fromTo(intro, { clipPath: 'inset(6% 4% 6% 4% round 60px)' }, { clipPath: 'inset(0% 0% 0% 0% round 40px)', duration: 1.4, ease: EASE, clearProps: 'clipPath' });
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
  const interpX = gsap.parseEase('power2.inOut');
  const interpY = gsap.parseEase('power3.in');
  let flying = false;

  const render = () => {
    const p = state.p;
    const b = badge.getBoundingClientRect();
    const usable = b.width > 0;
    fab.style.transform = '';
    const f = fab.getBoundingClientRect();
    if (!usable) {
      // No badge on screen (very small phones): pop instead of fly.
      gsap.set(fab, { scale: p, rotate: (1 - p) * -120, opacity: p > 0 ? 1 : 0 });
      return;
    }
    const fx = f.left + f.width / 2, fy = f.top + f.height / 2;
    const bx = b.left + b.width / 2, by = b.top + b.height / 2;
    const cx = gsap.utils.interpolate(bx, fx, interpX(p));
    const cy = gsap.utils.interpolate(by, fy, interpY(p));
    const size = gsap.utils.interpolate(b.width, f.width, p);
    const s = size / f.width;
    fab.style.transform = `translate(${cx - fx}px, ${cy - fy}px) scale(${s}) rotate(${(1 - p) * -200}deg)`;
    fab.style.opacity = '1';
    if (shell) shell.style.opacity = String(gsap.utils.clamp(0, 1, 1 - p * 1.6));
    core.style.transform = `scale(${gsap.utils.interpolate(0.56, 1, gsap.utils.clamp(0, 1, p * 1.25))})`;
  };

  const fly = (to: 0 | 1) => {
    gsap.killTweensOf(state);
    flying = true;
    fab.dataset.state = 'flying';
    badge.style.visibility = 'hidden';
    gsap.to(state, {
      p: to, duration: 1.15, ease: 'none', onUpdate: render,
      onComplete: () => {
        flying = false;
        fab.style.transform = '';
        core.style.transform = '';
        if (shell) shell.style.opacity = '';
        if (to === 1) {
          fab.dataset.state = 'corner';
          gsap.fromTo(core, { scale: 0.86 }, { scale: 1, duration: 0.7, ease: 'elastic.out(1, .4)', clearProps: 'transform' });
          gsap.fromTo(label, { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out', delay: 0.15, clearProps: 'all' });
          fab.classList.add('is-peeking');
          setTimeout(() => fab.classList.remove('is-peeking'), 2600);
        } else {
          fab.dataset.state = 'docked';
          fab.style.opacity = '';
          badge.style.visibility = '';
        }
      },
    });
  };

  ScrollTrigger.create({
    trigger: hero, start: 'bottom 72%',
    onEnter: () => fly(1),
    onLeaveBack: () => fly(0),
  });
  // Keep the flight honest if the page is resized mid-flight.
  addEventListener('resize', () => { if (flying) render(); });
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
  initLenis();
  initCursor();
  header();
  reveals();
  counters();
  imagery();
  journey();
  marquee();
  magnetic();
  hero();
  pageIntro();
  whatsapp();
  // Split text only once the font is in, so line breaks are measured correctly.
  document.fonts.ready.then(() => { splitHeadings(); ScrollTrigger.refresh(); });
}

init();

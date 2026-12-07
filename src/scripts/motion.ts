// Ajoba Gods Gift Shack — motion and small interactions.
// Signature: scrolling the hero runs the clock from 8 AM to 11 PM on Querim beach,
// and the page below keeps following the sky, chapter by chapter.
// With reduced motion (or no JS) everything is simply visible and still.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => el.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => [...el.querySelectorAll<T>(s)];

/* ——— Open / closed, in Goa time (8 AM – 11 PM) ——— */
const OPEN = 8 * 60, CLOSE = 23 * 60;
function goaMinutes() {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  return Number(parts.find((p) => p.type === 'hour')?.value ?? 12) * 60 + Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
}
function updateStatus() {
  const m = goaMinutes();
  const open = m >= OPEN && m < CLOSE;
  $$('[data-status]').forEach((el) => {
    el.classList.toggle('closed', !open);
    const label = el.querySelector('span:last-child') || el.querySelector('span');
    const ru = document.documentElement.lang === 'ru';
    if (label) label.textContent = ru ? (open ? 'Открыто · до 23:00' : 'Закрыто · откроемся в 8:00') : open ? 'Open now · until 11 PM' : 'Closed now · opens 8 AM';
  });
}
updateStatus();
setInterval(updateStatus, 60_000);

/* ——— Header ——— */
const header = $('[data-header]');
let lastY = 0;
function onScroll(y: number) {
  if (!header) return;
  header.classList.toggle('scrolled', y > 40);
  const drawerOpen = $('[data-drawer]')?.classList.contains('open');
  if (!drawerOpen && y > lastY + 4 && y > 600) header.classList.add('hidden');
  if (y < lastY - 4) header.classList.remove('hidden');
  lastY = y;
}

/* ——— Mobile drawer ——— */
const burger = $<HTMLButtonElement>('[data-burger]');
const drawer = $('[data-drawer]');
function setDrawer(open: boolean) {
  if (!burger || !drawer) return;
  burger.setAttribute('aria-expanded', String(open));
  const sr = burger.querySelector('.sr');
  if (sr) sr.textContent = open ? 'Close menu' : 'Open menu';
  if (open) drawer.hidden = false;
  requestAnimationFrame(() => drawer.classList.toggle('open', open));
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) lenis?.stop(); else lenis?.start();
  if (!open) setTimeout(() => { if (!drawer.classList.contains('open')) drawer.hidden = true; }, 750);
}
burger?.addEventListener('click', () => setDrawer(burger.getAttribute('aria-expanded') !== 'true'));
drawer?.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) setDrawer(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setDrawer(false); });

/* ——— Smooth scroll ——— */
let lenis: Lenis | null = null;
if (!reduce) {
  lenis = new Lenis({ lerp: 0.1, anchors: { offset: -80 } });
  lenis.on('scroll', (e: { scroll: number }) => { ScrollTrigger.update(); onScroll(e.scroll); });
  gsap.ticker.add((t) => lenis?.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
} else {
  window.addEventListener('scroll', () => onScroll(window.scrollY), { passive: true });
}

/* ——— Hero: one day at Ajoba ——— */
type Sky = Record<string, string | number>;
const sky: Record<string, Sky> = {
  morning: {
    '--s1': '#6fc0ee', '--s2': '#b8e3f6', '--s3': '#fbefd8', '--sea1': '#3aa6c6', '--sea2': '#165f7c', '--wave1': '#4bb3cf', '--wave2': '#2a8fb0', '--foam': '#e9f8fb',
    '--sun': '#fff1b8', '--sunx': '1180px', '--suny': '170px', '--glint': 0.15, '--hill': '#3f7a4c', '--trees': '#2f5d3a', '--sand': '#f2dcb5', '--wood': '#6b4423',
    '--umbrella': '#e94f37', '--cloud': '#ffffff', '--clouds': 1, '--bird': '#2b3a4a', '--stars': 0, '--lights': 0, '--bulb': '#8a6a3a',
  },
  noon: {
    '--s1': '#2f9fee', '--s2': '#8fd2f5', '--s3': '#e6f6fb', '--sea1': '#2fb3c9', '--sea2': '#0f6c88', '--wave1': '#45c0d3', '--wave2': '#1f93ae', '--foam': '#f2fcfd',
    '--sun': '#fffbe6', '--sunx': '980px', '--suny': '90px', '--glint': 0.1, '--hill': '#3b7a47', '--trees': '#2b5a36', '--sand': '#f6e2bd', '--wood': '#6b4423',
    '--umbrella': '#ef4f37', '--cloud': '#ffffff', '--clouds': 1, '--bird': '#2b3a4a', '--stars': 0, '--lights': 0, '--bulb': '#8a6a3a',
  },
  golden: {
    '--s1': '#f0a35e', '--s2': '#fbcf86', '--s3': '#ffe6b8', '--sea1': '#e7a65e', '--sea2': '#265f78', '--wave1': '#d99a5a', '--wave2': '#3b7c8f', '--foam': '#ffe9c4',
    '--sun': '#ffc15a', '--sunx': '860px', '--suny': '420px', '--glint': 0.7, '--hill': '#5a5b37', '--trees': '#3f4528', '--sand': '#efc98f', '--wood': '#4a2c16',
    '--umbrella': '#d9452f', '--cloud': '#ffe2b0', '--clouds': 0.9, '--bird': '#3b2414', '--stars': 0, '--lights': 0.1, '--bulb': '#c8a060',
  },
  sunset: {
    '--s1': '#4a3486', '--s2': '#ee6b4d', '--s3': '#ffae5a', '--sea1': '#e8735a', '--sea2': '#352f63', '--wave1': '#c7605a', '--wave2': '#5a3f6e', '--foam': '#ffc9a8',
    '--sun': '#ff6a2c', '--sunx': '800px', '--suny': '650px', '--glint': 1, '--hill': '#2d2340', '--trees': '#24192e', '--sand': '#c98a6c', '--wood': '#2a1712',
    '--umbrella': '#7a2a2a', '--cloud': '#ff9f86', '--clouds': 0.85, '--bird': '#1d1020', '--stars': 0.15, '--lights': 0.8, '--bulb': '#ffd27a',
  },
  night: {
    '--s1': '#050a1f', '--s2': '#111c45', '--s3': '#2a2c5e', '--sea1': '#1b2654', '--sea2': '#070c26', '--wave1': '#1f2c5e', '--wave2': '#141d45', '--foam': '#3c4a86',
    '--sun': '#ff6a2c', '--sunx': '790px', '--suny': '780px', '--glint': 0, '--hill': '#0d1228', '--trees': '#0a0e20', '--sand': '#3a3352', '--wood': '#120c16',
    '--umbrella': '#2a1a2a', '--cloud': '#2a3366', '--clouds': 0.5, '--bird': '#050a1f', '--stars': 1, '--lights': 1, '--bulb': '#ffe2a0',
  },
};
// Phones only see the middle of the scene, so the sun takes a shorter path there.
if (window.matchMedia('(max-width: 700px)').matches) {
  const x: Record<string, string> = { morning: '930px', noon: '870px', golden: '820px', sunset: '790px', night: '790px' };
  for (const k of Object.keys(sky)) sky[k]['--sunx'] = x[k];
}
const scene = $<SVGSVGElement>('[data-scene]');
const hero = $('[data-hero]');
const clock = $('[data-clock]');
const clockBar = $('[data-clock-bar]');
const fmtHour = (h: number) => {
  const hh = Math.floor(h), mm = Math.floor((h - hh) * 60 / 15) * 15;
  const ap = hh >= 12 ? 'PM' : 'AM';
  const h12 = ((hh + 11) % 12) + 1;
  return `${h12}:${String(mm).padStart(2, '0')} ${ap}`;
};

if (scene && hero) {
  if (reduce) {
    gsap.set(scene, sky.golden);
  } else {
    gsap.set(scene, sky.morning);
    // Intro
    gsap.from('[data-hero-line]', { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.09, delay: 0.1 });
    gsap.from('[data-hero-in]', { y: 24, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, delay: 0.45 });
    // The day, scrubbed by scroll
    const tl = gsap.timeline({ defaults: { ease: 'none' } });
    tl.to(scene, { ...sky.noon, duration: 1 })
      .to(scene, { ...sky.golden, duration: 1.2 })
      .to(scene, { ...sky.sunset, duration: 1 })
      .to(scene, { ...sky.night, duration: 1 })
      .to('.hero-copy', { yPercent: -8, opacity: 0.0, duration: 0.6, ease: 'power1.in' }, 4.0)
      .to(clockBar, { scaleX: 1, duration: tl.duration() || 4.2 }, 0);
    ScrollTrigger.create({
      trigger: hero,
      start: 'top top',
      end: () => `+=${window.innerHeight * 2.2}`,
      pin: true,
      scrub: 0.6,
      animation: tl,
      onUpdate: (self) => { if (clock) clock.textContent = fmtHour(8 + self.progress * 15); },
    });
  }
}

/* ——— The day: page colour follows the sky ——— */
const day = $('[data-day]');
if (day) {
  const chapters = $$('[data-chapter]');
  const first = chapters[0];
  if (first) { day.style.setProperty('--bg', first.dataset.bg!); day.style.setProperty('--fg', first.dataset.fg!); }
  chapters.forEach((c) => {
    const to = () => gsap.to(day, { '--bg': c.dataset.bg, '--fg': c.dataset.fg, duration: reduce ? 0 : 0.9, ease: 'power2.out', overwrite: 'auto' });
    ScrollTrigger.create({ trigger: c, start: 'top 55%', end: 'bottom 55%', onEnter: to, onEnterBack: to });
  });
}

/* ——— Reveals ——— */
if (!reduce) {
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 86%',
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1 }),
  });
  $$('[data-clip]').forEach((el, i) => {
    gsap.to(el, {
      clipPath: 'inset(0% 0 0 0 round 22px)', duration: 1.3, ease: 'expo.out', delay: (i % 4) * 0.08,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });
  $$('[data-parallax]').forEach((img) => {
    gsap.fromTo(img, { yPercent: -6, scale: 1.14 }, {
      yPercent: 6, ease: 'none',
      scrollTrigger: { trigger: img.closest('figure'), start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
  $$('[data-sticker]').forEach((el) => {
    gsap.from(el, { scale: 0, rotate: -120, duration: 1, ease: 'back.out(2)', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
  });
  $$('[data-rcard]').forEach((el, i) => {
    gsap.from(el, { y: 60, opacity: 0, rotate: i % 2 ? 4 : -4, duration: 0.9, ease: 'power3.out', delay: Math.min(i, 4) * 0.08, scrollTrigger: { trigger: '[data-rtrack]', start: 'top 85%', once: true } });
  });
  // Celebration bulbs twinkle
  $$('[data-bulb]').forEach((b) => {
    gsap.to(b, { opacity: 0.25, duration: gsap.utils.random(0.6, 1.6), repeat: -1, yoyo: true, ease: 'sine.inOut', delay: gsap.utils.random(0, 2) });
  });
  // The map draws itself
  const map = $('[data-map]');
  if (map) {
    gsap.to($$('.draw', map), { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut', stagger: 0.25, scrollTrigger: { trigger: map, start: 'top 75%', once: true } });
    gsap.from('[data-pin]', { y: -80, opacity: 0, duration: 1, ease: 'bounce.out', delay: 1.2, scrollTrigger: { trigger: map, start: 'top 75%', once: true } });
  }
}

/* ——— Reviews: buttons + drag ——— */
const track = $('[data-rtrack]');
if (track) {
  const step = () => (track.querySelector<HTMLElement>('[data-rcard]')?.offsetWidth ?? 360) + 20;
  $('[data-rprev]')?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }));
  $('[data-rnext]')?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }));
  let down = false, startX = 0, startLeft = 0, moved = false;
  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    down = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft;
  });
  window.addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 4) { moved = true; track.classList.add('dragging'); }
    track.scrollLeft = startLeft - dx;
  });
  window.addEventListener('pointerup', () => { down = false; track.classList.remove('dragging'); });
  track.addEventListener('click', (e) => { if (moved) { e.preventDefault(); moved = false; } }, true);
}

/* ——— Celebration form → WhatsApp ——— */
const form = $<HTMLFormElement>('[data-celebrate]');
if (form) {
  const date = form.elements.namedItem('date') as HTMLInputElement;
  date.min = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const when = d.date ? new Date(`${d.date}T12:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) : '';
    const lines = [
      `Hi Ajoba! I’d like to plan a ${d.occasion?.toLowerCase() || 'celebration'} at the shack.`,
      `Name: ${d.name?.trim()}`,
      `Date: ${when}`,
      `Guests: ${d.guests}`,
      d.note?.trim() ? `Notes: ${d.note.trim()}` : '',
    ].filter(Boolean);
    window.open(`https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  });
}

/* ——— Menu: search + active section ——— */
const search = $<HTMLInputElement>('[data-msearch]');
if (search) {
  const items = $$('[data-mitem]');
  const sections = $$('[data-msection]');
  const groups = $$('[data-mgroup]');
  const empty = $('[data-mempty]');
  search.addEventListener('input', () => {
    const q = search.value.trim().toLowerCase();
    items.forEach((i) => { i.hidden = !!q && !i.dataset.text!.includes(q); });
    sections.forEach((s) => { s.hidden = !$$('[data-mitem]', s).some((i) => !i.hidden); });
    groups.forEach((g) => { g.hidden = !$$('[data-msection]', g).some((s) => !s.hidden); });
    if (empty) empty.hidden = groups.some((g) => !g.hidden);
    ScrollTrigger.refresh();
  });
  const links = $$<HTMLAnchorElement>('[data-cats] a');
  groups.forEach((g) => {
    ScrollTrigger.create({
      trigger: g, start: 'top 45%', end: 'bottom 45%',
      onToggle: (self) => {
        if (!self.isActive) return;
        links.forEach((a) => a.classList.toggle('on', a.hash === `#${g.id}`));
        const on = links.find((a) => a.hash === `#${g.id}`);
        on?.parentElement?.scrollTo({ left: on.offsetLeft - 20, behavior: 'smooth' });
      },
    });
  });
}

window.addEventListener('load', () => ScrollTrigger.refresh());

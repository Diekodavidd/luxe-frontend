import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { animate, inView, stagger, scroll } from 'framer-motion';

/*
 * Calm, editorial motion for the whole site (framer-motion).
 * - hero: slow image settle, headline and buttons rise in one after another
 * - sections: labels, headings, copy, photos and cards fade up as they scroll into view
 * - groups (cards, lists, video tiles) stagger
 * Runs again on every route change, skips elements that carry their own transform, and is off for
 * visitors who prefer reduced motion.
 */
const EASE = [0.22, 1, 0.36, 1];
const SINGLES = [
  'section .lab', 'section .hd', 'section h1', 'section h2', 'section h3', 'section .body', 'section .lnk',
  'section .btns', 'section .center .pill', 'section .head p', 'section .tog', 'section .plate',
  'main section p', 'section .d', 'section .pill',
];
const ENGRAVE_ROUTES = ['/shop', '/champagne-cart', '/live-engraving', '/contact', '/shipping-returns', '/cart', '/faq', '/privacy', '/terms', '/forgot-password'];
const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const GROUPS = ['.two', '.three', '.occ', '.mq-none'];

function reveal(el, delay = 0, y = 26) {
  if (!el || el.dataset.m || el.closest('header') || el.closest('.hero') || el.closest('.pv') || el.closest('.le-ph')) return;
  const r = el.getBoundingClientRect(); if (r.left > window.innerWidth - 20 || r.right < 0) return;
  const st = el.getAttribute('style') || '';
  if (/translate|rotate|scale\(/.test(st)) return;
  el.dataset.m = '1';
  el.style.opacity = '0';
  inView(el, () => {
    animate(el, { opacity: [0, 1], transform: [`translateY(${y}px)`, 'translateY(0px)'] }, { duration: 0.9, delay, ease: EASE })
      .then(() => { el.style.transform = ''; el.style.opacity = ''; });
  }, { margin: '0px 0px -8% 0px' });
}

// page headline: each word is burned in by a travelling laser point
function engraveH1(h) {
  if (!h || h.dataset.m || h.closest('.hero .eng') || h.classList.contains('eng')) return;
  const t = (h.innerText || h.textContent || '').replace(/\s+/g, ' ').trim(); if (!t) return;
  h.dataset.m = '1'; h.setAttribute('aria-label', t);
  h.innerHTML = t.split(' ').map((w, i) => `<span class="ew" aria-hidden="true" data-t="${esc(w)}" style="--d:${(0.25 + i * 0.17).toFixed(2)}s"><b>${esc(w)}</b></span>`).join(' ');
}
// section headings: words rise out of a mask as the heading scrolls into view
function riseH2(h) {
  if (!h || h.dataset.m || h.children.length || h.closest('.hero') || h.closest('header')) return;
  const t = (h.textContent || '').replace(/\s+/g, ' ').trim(); if (!t) return;
  h.dataset.m = '1'; h.setAttribute('aria-label', t);
  h.innerHTML = t.split(' ').map((w) => `<span class="wm" aria-hidden="true"><span class="wi" style="transform:translateY(112%)">${esc(w)}</span></span>`).join(' ');
  const words = h.querySelectorAll('.wi');
  inView(h, () => { animate(words, { transform: ['translateY(112%)', 'translateY(0%)'] }, { duration: 0.95, delay: stagger(0.07), ease: EASE }); }, { margin: '0px 0px -10% 0px' });
}
// photos drift slightly against the scroll
function parallax(el) {
  if (!el || el.dataset.px || el.closest('.white') || el.closest('.pv')) return;
  el.dataset.px = '1'; const host = el.closest('.ph') || el.parentElement;
  el.style.transform = 'scale(1.14)';
  scroll(animate(el, { transform: ['translateY(-5%) scale(1.14)', 'translateY(5%) scale(1.14)'] }, { ease: 'linear' }), { target: host, offset: ['start end', 'end start'] });
}

export default function Motion() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const run = () => {
      if (ENGRAVE_ROUTES.includes(pathname)) engraveH1(document.querySelector('main h1, h1'));
      document.querySelectorAll('section h2').forEach(riseH2);
      document.querySelectorAll('.ph img, .ph video').forEach(parallax);
      // hero
      const img = document.querySelector('.hero-img');
      if (img && !img.dataset.m) { img.dataset.m = '1'; animate(img, { transform: ['scale(1.12)', 'scale(1)'] }, { duration: 2.4, ease: EASE }); }
      const hc = document.querySelector('.hero-copy');
      if (hc && !hc.dataset.m) {
        hc.dataset.m = '1';
        const kids = [...hc.children]; kids.forEach((k) => { k.style.opacity = '0'; });
        animate(kids, { opacity: [0, 1], transform: ['translateY(34px)', 'translateY(0px)'] }, { duration: 1.1, delay: stagger(0.16, { startDelay: 0.25 }), ease: EASE })
          .then(() => kids.forEach((k) => { k.style.opacity = ''; k.style.transform = ''; }));
      }
      // groups first so their children are not animated twice
      GROUPS.forEach((g) => document.querySelectorAll('section ' + g).forEach((grp) => {
        if (grp.dataset.m) return; grp.dataset.m = '1';
        const kids = [...grp.children]; kids.forEach((k) => { k.dataset.m = '1'; k.style.opacity = '0'; });
        inView(grp, () => {
          animate(kids, { opacity: [0, 1], transform: ['translateY(30px)', 'translateY(0px)'] }, { duration: 0.9, delay: stagger(0.12), ease: EASE })
            .then(() => kids.forEach((k) => { k.style.opacity = ''; k.style.transform = ''; }));
        }, { margin: '0px 0px -8% 0px' });
      }));
      // split layouts: photo glides in from the side
      document.querySelectorAll('.split .ph').forEach((p) => {
        if (p.dataset.m) return; p.dataset.m = '1'; p.style.opacity = '0';
        inView(p, () => { animate(p, { opacity: [0, 1], transform: ['translateX(-28px)', 'translateX(0px)'] }, { duration: 1.1, ease: EASE }).then(() => { p.style.opacity = ''; p.style.transform = ''; }); }, { margin: '0px 0px -10% 0px' });
      });
      document.querySelectorAll('.split .tx > *').forEach((el, i) => reveal(el, i * 0.08, 22));
      SINGLES.forEach((sel) => document.querySelectorAll(sel).forEach((el) => reveal(el)));
      // other pages: cards, tiles, reel, form blocks
      document.querySelectorAll('section .card, section figure, section .reel > *, section form, section details, section img:not(.hero-img)')
        .forEach((el, i) => reveal(el, (i % 4) * 0.07, 22));
    };
    const t1 = setTimeout(run, 120); const t2 = setTimeout(run, 900); const t3 = setTimeout(run, 2200);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [pathname]);
  return null;
}

import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource-variable/inter/wght.css';
import './style.css';
import { destinations, packages, quotes } from './data.js';

const $ = (s) => document.querySelector(s);
const usd = (n) => '$' + n.toLocaleString('en-US');
const D = Object.fromEntries(destinations.map((d) => [d.id, d]));
let dest = 'all';

// Generated SVG scenery (no image requests, no CLS)
const scene = (d, seed = 0) => {
  const [a, b] = D[d].hue, id = d + seed;
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="s${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
  <rect width="400" height="300" fill="url(#s${id})"/><circle cx="${280 - seed * 20}" cy="90" r="34" fill="#fff" opacity=".35"/>
  <path d="M0 210c60-50 110-30 170-10s120 10 230-40v140H0z" fill="${b}" opacity=".55"/><path d="M0 240c80-30 150-10 220 5s120-5 180-25v80H0z" fill="${b}" opacity=".85"/></svg>`;
};

// ---------- Globe: lazy, only when visible ----------
const wrap = $('#globeWrap'), canvas = $('#globe'), tip = $('#tip');
let globe = null;
const pick = (id) => { setDest(id, true); };
async function bootGlobe() {
  if (globe) return globe.start();
  const { createGlobe } = await import('./globe.js');
  globe = createGlobe(canvas, destinations, pick); globe.start(); globe.select(dest === 'all' ? null : dest);
}
new IntersectionObserver(([e]) => {
  if (e.isIntersecting) { if (!matchMedia('(prefers-reduced-motion:reduce)').matches || !globe) bootGlobe(); } else globe?.stop();
}, { threshold: 0.1 }).observe(wrap);

// ---------- Destination chips ----------
$('#destRow').innerHTML = `<button type="button" class="chip" data-d="all" aria-pressed="true">All</button>` + destinations.map((d) => `<button type="button" class="chip" data-d="${d.id}" aria-pressed="false">${d.name}</button>`).join('');
$('#destRow').addEventListener('click', (e) => { const b = e.target.closest('[data-d]'); if (b) setDest(b.dataset.d); });
$('#fd').innerHTML = destinations.map((d) => `<option value="${d.id}">${d.name}</option>`).join('');
function setDest(id, scroll) {
  dest = id;
  document.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', c.dataset.d === id));
  globe?.select(id === 'all' ? null : id);
  tip.textContent = id === 'all' ? 'Drag the globe · select a destination' : `${D[id].name} — ${packages.filter((p) => p.dest === id).length} journey(s)`;
  if (id !== 'all') $('#fd').value = id;
  render(); if (scroll) $('#packages').scrollIntoView({ behavior: 'smooth' });
}

// ---------- Packages ----------
const reveal = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); } }), { threshold: 0.12 });
const observe = () => document.querySelectorAll('.reveal:not(.in)').forEach((el) => reveal.observe(el));
function render() {
  const max = +$('#bud').value, dur = +$('#dur').value;
  $('#budOut').textContent = max >= 12000 ? 'Any' : 'up to ' + usd(max);
  const list = packages.filter((p) => (dest === 'all' || p.dest === dest) && p.price <= max && (dur === 0 || (dur === 99 ? p.nights > 10 : p.nights <= dur)));
  $('#count').textContent = `${list.length} journey${list.length === 1 ? '' : 's'}`;
  $('#grid').innerHTML = list.map((p, i) => `<article class="card pkg reveal" data-id="${p.id}"><div class="pic">${scene(p.dest, i % 3)}<span class="badge">${p.nights} nights</span></div>
    <div class="body"><div class="cat">${D[p.dest].name}</div><h3>${p.title}</h3><ul>${p.tags.map((t) => `<li>${t}</li>`).join('')}</ul>
    <div class="row"><div class="price"><span>from</span> <b>${usd(p.price)}</b></div><button class="btn btn-sm" data-i="${p.id}">Inquire</button></div></div></article>`).join('') || '<p class="muted">No journeys match — widen your budget or duration.</p>';
  observe();
}
document.querySelector('.filters').addEventListener('input', render);

// 3D tilt on pointer devices (CSS transform only, rAF-throttled)
if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
  $('#grid').addEventListener('pointermove', (e) => {
    const c = e.target.closest('.pkg'); if (!c) return;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    requestAnimationFrame(() => { c.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`; });
  });
  $('#grid').addEventListener('pointerout', (e) => { const c = e.target.closest('.pkg'); if (c && !c.contains(e.relatedTarget)) c.style.transform = ''; });
}
$('#grid').addEventListener('click', (e) => {
  const b = e.target.closest('[data-i]'); if (!b) return;
  const p = packages.find((q) => q.id === b.dataset.i); $('#fd').value = p.dest;
  $('#form').elements.x.value = `Interested in "${p.title}" (${p.nights} nights, from ${usd(p.price)} pp).`; $('#inquire').scrollIntoView({ behavior: 'smooth' });
});

// ---------- Testimonials + form ----------
$('#quotes').innerHTML = quotes.map(([q, n, w]) => `<figure class="quote reveal"><blockquote>“${q}”</blockquote><figcaption>${n}<span> · ${w}</span></figcaption></figure>`).join('');
$('#form').addEventListener('submit', (e) => {
  e.preventDefault(); const f = e.target.elements;
  const ok = $('#ok'); ok.hidden = false; ok.textContent = `Merci, ${f.n.value.split(' ')[0]}. An advisor will write to ${f.e.value} within one working day with a first itinerary sketch.`; e.target.reset();
});
render(); observe();
$('#news').addEventListener('submit', (e) => { e.preventDefault(); $('#nlOk').hidden = false; e.target.reset(); });
observe();

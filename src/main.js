import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource-variable/inter/wght.css';
import './style.css';
import { destinations, packages, quotes } from './data.js';
import { photo, creditList } from './img.js';
const PH = { maldives: 'maldives', santorini: 'santorini', kyoto: 'kyoto', marrakech: 'marrakech', patagonia: 'patagonia', bali: 'bali', serengeti: 'serengeti', amalfi: 'amalfi' };
const sceneSvg = (d, k, par, uid) => photo(PH[d], D[d].name, par ? '(max-width:860px) 96vw, 60vw' : '(max-width:700px) 92vw, 380px');

const $ = (s) => document.querySelector(s);
const usd = (n) => '$' + n.toLocaleString('en-US');
const D = Object.fromEntries(destinations.map((d) => [d.id, d]));
let dest = 'all';

const scene = (d, seed = 0) => sceneSvg(d, seed);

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
  feature(); render(); if (scroll) $('#packages').scrollIntoView({ behavior: 'smooth' });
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

// ---------- Featured destination (parallax) ----------
const INFO = { maldives: ['Nov – Apr', '9 h from Casablanca'], santorini: ['May – Oct', '5 h from Casablanca'], kyoto: ['Mar – May · Oct – Nov', '17 h from Casablanca'], marrakech: ['Mar – May · Sep – Nov', '1 h from Casablanca'], patagonia: ['Nov – Mar', '22 h from Casablanca'], bali: ['Apr – Oct', '19 h from Casablanca'], serengeti: ['Jun – Oct', '13 h from Casablanca'], amalfi: ['May – Sep', '4 h from Casablanca'] };
function feature() {
  const id = dest === 'all' ? 'maldives' : dest, d = D[id], list = packages.filter((p) => p.dest === id), low = Math.min(...list.map((p) => p.price));
  $('#feature').innerHTML = `<div class="fscene" id="fscene">${sceneSvg(id, 0, true, 'f')}<div class="fshade"></div></div>
    <div class="fcopy"><p class="eyebrow">Featured destination</p><h3>${d.name}</h3><dl><div><dt>Best time</dt><dd>${INFO[id][0]}</dd></div><div><dt>Flight</dt><dd>${INFO[id][1]}</dd></div><div><dt>Journeys</dt><dd>${list.length} from ${usd(low)}</dd></div></dl><a class="btn btn-sm" href="#packages" data-view-dest="${id}">View journeys</a></div>`;
}
$('#feature').addEventListener('pointermove', (e) => { const r = e.currentTarget.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; requestAnimationFrame(() => { e.currentTarget.style.setProperty('--mx', x.toFixed(3)); e.currentTarget.style.setProperty('--my', y.toFixed(3)); }); });
$('#feature').addEventListener('click', (e) => { if (e.target.dataset.viewDest) setDest(e.target.dataset.viewDest); });
feature();

// ---------- Journey detail ----------
const dlg = $('#dlg');
function openJourney(p) {
  const days = ['Arrival and private transfer', ...p.tags, 'A free day at leisure — your advisor can suggest options', 'Departure with private transfer'];
  $('#dlgBody').innerHTML = `<button class="x" type="button" id="dX" aria-label="Close">×</button><div class="dhero">${sceneSvg(p.dest, 1, false, 'd')}<div class="fshade"></div><div class="dt"><p class="eyebrow">${D[p.dest].name} · ${p.nights} nights</p><h3>${p.title}</h3></div></div>
  <div class="dcols"><div><h4>Itinerary</h4><ol class="days">${days.map((t, i) => `<li><b>Day ${i + 1}</b><span>${t}</span></li>`).join('')}</ol></div>
  <div><h4>Included</h4><ul class="incl"><li>Handpicked luxury stays</li><li>All private transfers</li><li>Expert local guides</li><li>Daily breakfast &amp; select dinners</li><li>24/7 concierge line</li></ul><div class="dprice"><span>from</span> <b>${usd(p.price)}</b> <small>per person</small></div><button class="btn full" type="button" id="dInq">Request this journey</button></div></div>`;
  dlg.showModal();
  dlg.onclick = (e) => { if (e.target.id === 'dX' || e.target === dlg) dlg.close(); if (e.target.id === 'dInq') { dlg.close(); $('#fd').value = p.dest; $('#form').elements.x.value = `Interested in "${p.title}" (${p.nights} nights, from ${usd(p.price)} pp).`; $('#inquire').scrollIntoView({ behavior: 'smooth' }); } };
}
$('#grid').addEventListener('click', (e) => { if (e.target.closest('[data-i]')) return; const c = e.target.closest('.pkg'); if (c) openJourney(packages.find((p) => p.id === c.dataset.id)); });

$('#credits').innerHTML = creditList().map((c) => `<li><a href="${c.page}" target="_blank" rel="noopener">${c.title.replace(/_/g, ' ').slice(0, 60)}</a> · ${c.author || 'Wikimedia Commons'} · ${c.license}</li>`).join('');

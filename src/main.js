import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource-variable/inter/wght.css';
import './style.css';
import { destinations, packages, faq } from './data.js';
import { photo, creditList } from './img.js';

const $ = (s) => document.querySelector(s);
const mad = (n) => n.toLocaleString('fr-FR').replace(/\u202f/g, ' ') + ' MAD';
const D = Object.fromEntries(destinations.map((d) => [d.id, d]));
let dest = 'all', max = 0;

// filters
$('#chips').innerHTML = `<button type="button" class="chip" data-d="all" aria-pressed="true">Tous</button>` + destinations.map((d) => `<button type="button" class="chip" data-d="${d.id}" aria-pressed="false">${d.name}</button>`).join('');
$('#fdest').innerHTML += destinations.map((d) => `<option value="${d.id}">${d.name}</option>`).join('');
$('#fd').innerHTML = destinations.map((d) => `<option value="${d.id}">${d.name}</option>`).join('');
function setDest(id) { dest = id; document.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', c.dataset.d === id)); $('#fdest').value = id; if (id !== 'all') $('#fd').value = id; render(); }
$('#chips').addEventListener('click', (e) => { const b = e.target.closest('[data-d]'); if (b) setDest(b.dataset.d); });
$('#finder').addEventListener('submit', (e) => { e.preventDefault(); max = +$('#fbud').value; setDest($('#fdest').value); $('#packages').scrollIntoView({ behavior: 'smooth' }); });

const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
const observe = () => document.querySelectorAll('.reveal:not(.in)').forEach((el) => io.observe(el));

function render() {
  const list = packages.filter((p) => (dest === 'all' || p.dest === dest) && (!max || p.price <= max));
  $('#count').textContent = `${list.length} voyage${list.length > 1 ? 's' : ''}`;
  $('#grid').innerHTML = list.map((p) => `<article class="card pkg reveal" data-id="${p.id}" tabindex="0" role="button" aria-label="${p.title}, voir le détail"><div class="pic">${photo(p.photo, p.title)}<span class="badge">${p.duration}</span></div>
    <div class="body"><div class="cat">${D[p.dest].name}</div><h3>${p.title}</h3><ul>${p.tags.map((t) => `<li>${t}</li>`).join('')}</ul>
    <div class="row"><div class="price"><span>dès</span> <b>${mad(p.price)}</b><small> / pers.</small></div><button class="btn btn-sm" type="button" data-i="${p.id}">Devis</button></div></div></article>`).join('') || '<p class="muted">Aucun voyage ne correspond à ces critères.</p>';
  observe();
}
render();

function ask(p) { $('#fd').value = p.dest; $('#form').elements.x.value = `Intéressé par « ${p.title} » (${p.duration}), dès ${mad(p.price)} / pers.`; $('#inquire').scrollIntoView({ behavior: 'smooth' }); }
const dlg = $('#dlg');
function openPkg(p) {
  $('#dlgBody').innerHTML = `<button class="x" type="button" id="dX" aria-label="Fermer">×</button><div class="dhero">${photo(p.photo, p.title, '(max-width:900px) 96vw, 860px')}<div class="fshade"></div><div class="dt"><p class="eyebrow">${D[p.dest].name} · ${p.duration}</p><h3>${p.title}</h3></div></div>
  <div class="dcols"><div><h4>Au programme</h4><ul class="incl">${p.tags.map((t) => `<li>${t}</li>`).join('')}</ul><p class="muted">${p.note}</p></div>
  <div><div class="dprice"><span>dès</span> <b>${mad(p.price)}</b> <small>par personne</small></div><button class="btn full" type="button" id="dInq">Demander un devis</button><p class="muted small">Prix indicatif — devis écrit avant tout paiement.</p></div></div>`;
  dlg.showModal();
  dlg.onclick = (e) => { if (e.target.id === 'dX' || e.target === dlg) dlg.close(); if (e.target.id === 'dInq') { dlg.close(); ask(p); } };
}
$('#grid').addEventListener('click', (e) => { const q = e.target.closest('[data-i]'); if (q) return ask(packages.find((p) => p.id === q.dataset.i)); const c = e.target.closest('.pkg'); if (c) openPkg(packages.find((p) => p.id === c.dataset.id)); });
$('#grid').addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.classList.contains('pkg')) e.target.click(); });

$('#faqList').innerHTML = faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('');
$('#form').addEventListener('submit', (e) => { e.preventDefault(); const f = e.target.elements; const ok = $('#ok'); ok.hidden = false; ok.textContent = `Merci ${f.n.value.split(' ')[0]}. Nous vous appelons au ${f.t.value} sous 24 h avec votre devis.`; e.target.reset(); });
$('#credits').innerHTML = creditList().map((c) => `<li><a href="${c.page}" target="_blank" rel="noopener">${c.title.replace(/_/g, ' ').slice(0, 60)}</a> · ${c.author || 'Wikimedia Commons'} · ${c.license}</li>`).join('');
observe();

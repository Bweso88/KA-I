import { domaines, fracIron, galerie } from './data.js';

const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/* ---------- Rendu des listes ---------- */
$('#domaines-grid').innerHTML = domaines.map((d) => `
  <article class="card h-full p-6 flex flex-col gap-4">
    <header class="flex items-start justify-between gap-3">
      <h3 class="text-headline-sm">${esc(d.titre)}</h3>
      <span class="material-symbols-outlined text-accent-dark p-2 rounded bg-surface-low" aria-hidden="true">${d.icone}</span>
    </header>
    <ul class="flex flex-col gap-1.5 text-body-sm text-ink-variant" role="list">
      ${d.items.map((i) => `<li class="flex gap-2"><span class="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true"></span>${esc(i)}</li>`).join('')}
    </ul>
  </article>`).join('');

$('#frac-iron-list').innerHTML = fracIron.map((p) => `
  <li class="flex items-center gap-2 px-4 py-3 rounded bg-primary-container border border-white/10 font-headline text-label-md">
    <span class="material-symbols-outlined text-accent" aria-hidden="true">plumbing</span>${esc(p)}
  </li>`).join('');

$('#gallery').innerHTML = galerie.map((g, i) => `
  <li>
    <button type="button" data-index="${i}" class="group block w-full text-left card overflow-hidden">
      <img src="${g.src}" alt="${esc(g.titre)}" loading="lazy" class="w-full aspect-[4/3] object-cover group-hover:scale-[1.03] transition-transform duration-enter ease-enter">
      <span class="block px-3 py-2 font-headline text-label-md text-primary">${esc(g.titre)}</span>
    </button>
  </li>`).join('');

/* ---------- Menu mobile ---------- */
const toggle = $('#menu-toggle');
const mobileNav = $('#mobile-nav');
const setMenu = (open) => {
  mobileNav.classList.toggle('hidden', !open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  $('.material-symbols-outlined', toggle).textContent = open ? 'close' : 'menu';
};
toggle.addEventListener('click', () => setMenu(mobileNav.classList.contains('hidden')));
mobileNav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

/* ---------- Lien actif selon la section visible ---------- */
const navLinks = [...document.querySelectorAll('.nav-link')];
const sections = navLinks.map((a) => $(a.getAttribute('href'))).filter(Boolean);
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach((s) => observer.observe(s));

/* ---------- Lightbox galerie ---------- */
const lb = $('#lightbox');
const lbImg = $('#lightbox-img');
const lbCaption = $('#lightbox-caption');
let current = 0;
const show = (i) => {
  current = (i + galerie.length) % galerie.length;
  lbImg.src = galerie[current].src;
  lbImg.alt = galerie[current].titre;
  lbCaption.textContent = `${galerie[current].titre} (${current + 1}/${galerie.length})`;
};
$('#gallery').addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-index]');
  if (!btn) return;
  show(Number(btn.dataset.index));
  lb.showModal();
});
lb.addEventListener('click', (e) => {
  const action = e.target.closest('[data-lb]')?.dataset.lb;
  if (action === 'prev') show(current - 1);
  else if (action === 'next') show(current + 1);
  else if (action === 'close' || e.target === lb) lb.close();
});
lb.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') show(current - 1);
  if (e.key === 'ArrowRight') show(current + 1);
});

/* ---------- Formulaire de contact (mailto, sans backend) ---------- */
const form = $('#contact-form');
const status = $('#form-status');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    status.textContent = 'Merci de compléter les champs obligatoires (*).';
    status.className = 'sm:col-span-2 text-body-sm text-[#BA1A1A]';
    return;
  }
  const d = Object.fromEntries(new FormData(form));
  const subject = `[Site web] ${d.objet} — ${d.societe || d.nom}`;
  const body = [
    `Nom : ${d.nom}`,
    `Société : ${d.societe || '-'}`,
    `E-mail : ${d.email}`,
    `Téléphone : ${d.telephone || '-'}`,
    '',
    d.message,
  ].join('\n');
  window.location.href = `mailto:contact@ka-icongo.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  status.textContent = 'Votre messagerie va s’ouvrir avec la demande pré-remplie. Il ne reste qu’à envoyer le message.';
  status.className = 'sm:col-span-2 text-body-sm text-success';
});

$('#year').textContent = new Date().getFullYear();

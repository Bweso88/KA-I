import { domaines, fracIron, galerie as photos, clients } from './data.js';
import fr from './i18n/fr.js';
import en from './i18n/en.js';

// Langue de la page (<html lang="fr|en">, écrite au build) et textes correspondants.
const lang = document.documentElement.lang === 'en' ? 'en' : 'fr';
const t = { fr, en }[lang];
const siteRoot = document.documentElement.dataset.root || './';
const galerie = photos.map((g) => ({ src: g.src, titre: g.titre[lang] }));

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/* ---------- Rendu des listes (contenu dans src/data.js) ---------- */

// Logos clients : la liste est dupliquée pour que le défilement boucle sans saut.
const logoItem = (c, hidden = false) => {
  const contenu = c.logo
    ? `<img src="${c.logo}" alt="${hidden ? '' : esc(c.nom)}" loading="lazy" class="max-h-12 max-w-full object-contain">`
    : `<span class="font-headline text-label-lg text-primary text-center leading-tight">${esc(c.nom)}</span>`;
  const classes = `h-20 w-44 rounded-lg bg-surface-lowest ring-1 ring-surface-container flex items-center justify-center px-5
                   grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition duration-enter`;
  const tuile = c.lien
    ? `<a href="${c.lien}" target="_blank" rel="noopener noreferrer" class="${classes}" ${hidden ? 'tabindex="-1"' : `aria-label="${esc(c.nom)} ${t.ui.new_tab}"`}>${contenu}</a>`
    : `<div class="${classes}">${contenu}</div>`;
  return `<li class="shrink-0" ${hidden ? 'aria-hidden="true"' : ''}>${tuile}</li>`;
};
$('#clients-track').innerHTML =
  clients.map((c) => logoItem(c)).join('') + clients.map((c) => logoItem(c, true)).join('');

$('#domaines-grid').innerHTML = domaines.map((d, i) => `
  <article data-reveal style="--delay:${(i % 4) * 70}ms"
           class="group card card-hover relative overflow-hidden h-full p-6 flex flex-col gap-5">
    <span class="absolute inset-x-0 top-0 h-1 bg-accent scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-slow ease-enter" aria-hidden="true"></span>
    <div class="flex items-center justify-between">
      <span class="icon-tile group-hover:bg-accent group-hover:text-primary transition-colors duration-enter">
        <span class="material-symbols-outlined" aria-hidden="true">${d.icone}</span>
      </span>
      <span class="font-mono text-mono-md text-outline-variant">${String(i + 1).padStart(2, '0')}</span>
    </div>
    <h3 class="text-headline-sm">${esc(d.titre[lang])}</h3>
    <ul class="flex flex-wrap gap-1.5" role="list">
      ${d.items[lang].map((it) => `<li class="px-2.5 py-1 rounded-full bg-surface-low text-body-sm text-ink-variant">${esc(it)}</li>`).join('')}
    </ul>
  </article>`).join('');

$('#frac-iron-list').innerHTML = fracIron.map((p, i) => `
  <li data-reveal style="--delay:${(i % 6) * 40}ms"
      class="flex items-center gap-3 px-4 py-3.5 rounded-md bg-white/5 ring-1 ring-inset ring-white/10 hover:bg-white/10 hover:ring-accent/50 transition duration-enter font-headline text-label-md">
    <span class="w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true"></span>${esc(p)}
  </li>`).join('');

// Mosaïque : certaines photos prennent 2 colonnes et/ou 2 lignes.
// Disposition calculée pour remplir la grille sans trou en 4 colonnes (ordinateur) et en 2 colonnes (mobile).
const spans = { 0: 'col-span-2 row-span-2', 2: 'row-span-2', 5: 'col-span-2 row-span-2', 6: 'row-span-2', 8: 'row-span-2', 11: 'row-span-2', 13: 'row-span-2' };
$('#gallery').innerHTML = galerie.map((g, i) => `
  <li class="${spans[i] || ''}" data-reveal style="--delay:${(i % 4) * 60}ms">
    <button type="button" data-index="${i}" class="group relative block w-full h-full overflow-hidden rounded-lg text-left">
      <img src="${g.src}" alt="${esc(g.titre)}" loading="lazy"
           class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-slow ease-enter">
      <span class="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/10 to-transparent opacity-90 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-enter" aria-hidden="true"></span>
      <span class="absolute left-3 right-3 bottom-3 flex items-center justify-between gap-2 text-white font-headline text-label-md
                   md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition duration-enter">
        ${esc(g.titre)}
        <span class="material-symbols-outlined text-accent hidden sm:inline-block" aria-hidden="true">zoom_in</span>
      </span>
    </button>
  </li>`).join('');

/* ---------- Header : opaque après défilement ---------- */
const header = $('#site-header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- Menu mobile ---------- */
const toggle = $('#menu-toggle');
const mobileNav = $('#mobile-nav');
const setMenu = (open) => {
  mobileNav.classList.toggle('hidden', !open);
  header.classList.toggle('is-scrolled', open || window.scrollY > 24);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? t.ui.menu_close : t.ui.menu_open);
  $('.material-symbols-outlined', toggle).textContent = open ? 'close' : 'menu';
};
toggle.addEventListener('click', () => setMenu(mobileNav.classList.contains('hidden')));
mobileNav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

/* ---------- Lien actif selon la section visible ---------- */
const navLinks = $$('.nav-link');
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
navLinks.map((a) => $(a.getAttribute('href'))).filter(Boolean).forEach((s) => navObserver.observe(s));

/* ---------- Apparition au défilement ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    revealObserver.unobserve(entry.target);
  });
}, { rootMargin: '0px 0px -8% 0px' });
$$('[data-reveal]').forEach((el) => revealObserver.observe(el));

/* ---------- Compteurs animés du hero ---------- */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion) {
  $$('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / 1200, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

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

/* ---------- Formulaire de contact ----------
 * Envoi vers public/contact.php (PHP). Si le script n'est pas disponible
 * (ex. serveur de dev Vite sans PHP), repli sur un e-mail pré-rempli (mailto).
 */
const form = $('#contact-form');
const status = $('#form-status');
const setStatus = (msg, ok) => {
  status.textContent = msg;
  status.className = `sm:col-span-2 text-body-sm rounded-md px-4 py-3 ${ok ? 'bg-success/10 text-success' : 'bg-[#BA1A1A]/10 text-[#BA1A1A]'}`;
};
const mailtoFallback = (d) => {
  const objet = $('#f-objet').selectedOptions[0]?.text || d.objet;
  const sep = lang === 'fr' ? ' : ' : ': ';
  const subject = `${t.mailto.subject} ${objet} — ${d.societe || d.nom}`;
  const body = [
    `${t.mailto.name}${sep}${d.nom}`, `${t.mailto.company}${sep}${d.societe || '-'}`,
    `${t.contact.email}${sep}${d.email}`, `${t.contact.phone}${sep}${d.telephone || '-'}`, '', d.message,
  ].join('\n');
  window.location.href = `mailto:contact@ka-icongo.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  setStatus(t.ui.mailto_opened, true);
};

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    setStatus(t.ui.form_incomplete, false);
    return;
  }
  const data = new FormData(form);
  const button = $('button[type="submit"]', form);
  button.disabled = true;
  try {
    const res = await fetch(`${siteRoot}contact.php`, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
    const json = res.headers.get('content-type')?.includes('application/json') ? await res.json() : null;
    if (!json) throw new Error('PHP indisponible');
    setStatus(json.message, json.ok);
    if (json.ok) form.reset();
  } catch {
    mailtoFallback(Object.fromEntries(data));
  } finally {
    button.disabled = false;
  }
});

$('#year').textContent = new Date().getFullYear();

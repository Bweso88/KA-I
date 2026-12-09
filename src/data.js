// Contenu éditable du site (issu de la brochure KA-I CONGO 2026).
// Modifier ici pour mettre à jour les listes sans toucher au HTML.

// Préfixe des URL ("/" en local, "/ka-i/" sur GitHub Pages) — défini par Vite.
const base = import.meta.env.BASE_URL;

export const domaines = [
  { titre: 'Instrumentation', icone: 'speed', items: ['Instruments de mesure et de contrôle', 'Capteurs', 'Manomètres', 'Accessoires et composants', 'Raccords'] },
  { titre: 'Mécanique', icone: 'settings', items: ['Roulements', 'Éléments de machines', 'Mesure de dimensionnement', 'Pièces mécaniques', 'Composants'] },
  { titre: 'Électricité', icone: 'bolt', items: ['Câbles industriels', 'Connecteurs', 'Composants électriques', 'Transformateurs', 'Relais', 'Disjoncteurs', 'Matériel ATEX'] },
  { titre: 'QHSE', icone: 'health_and_safety', items: ['EPI', 'Sécurité et environnement', 'Harnais'] },
  { titre: 'Outillage', icone: 'build', items: ['Pièces détachées', 'Outillage industriel', 'Outils de maintenance et réparation'] },
  { titre: 'Robinetterie', icone: 'valve', items: ['Tuyaux', 'Raccords', 'Valves', 'Clapets non-retour', 'Flexibles', 'Pompes centrifuges', 'Pompes hydrauliques'] },
  { titre: 'Métaux', icone: 'view_in_ar', items: ['HEB', 'IPE', 'Cornières', 'Tubes', 'Tôles'] },
  { titre: 'Marine', icone: 'directions_boat', items: ['Cordage', 'Chaînes', 'Bouées de défense', 'Ancrage et amarrage', 'Matériel de plongée', 'Moteurs hors-bord', 'Accessoires de navigation', 'Radio communication'] },
];

export const fracIron = [
  'Pup Joint', 'Chiksan Swivel Joint', 'Tee', 'Laterals',
  'Union Seal Rings', 'Choke Assembly', 'Restraint System', 'Whip Check Safety',
  'Elbow', 'Union Adapter', 'Check Valve Flapper', 'Bull Plug Assy',
  'Union Seal', 'Repair Kit Swivel', 'Union', 'Union Blanking Cap',
];

const dir = `${base}images/realisations/`;
export const galerie = [
  { src: `${dir}reservoir-frac-vue-laterale.jpg`, titre: 'Réservoir Frac sur patins' },
  { src: `${dir}reservoir-frac-escalier.jpg`, titre: 'Réservoir Frac — accès et collecteur' },
  { src: `${dir}reservoirs-frac-allee.jpg`, titre: 'Réservoirs Frac et jauge de niveau' },
  { src: `${dir}reservoir-frac-manifold.jpg`, titre: 'Collecteur et vannes papillon' },
  { src: `${dir}reservoir-frac-atelier-vannes.jpg`, titre: 'Réservoir Frac — vannes et trou d’homme' },
  { src: `${dir}reservoir-frac-atelier-passerelle.jpg`, titre: 'Réservoirs Frac avec passerelle de sécurité' },
  { src: `${dir}reservoirs-frac-atelier-paire.jpg`, titre: 'Réservoirs Frac prêts à l’expédition' },
  { src: `${dir}boucles-chiksan.jpg`, titre: 'Boucles Chiksan' },
  { src: `${dir}chiksan-swivel.jpg`, titre: 'Chiksan Swivel Joint' },
  { src: `${dir}coudes-haute-pression.jpg`, titre: 'Coudes haute pression' },
  { src: `${dir}tes-haute-pression.jpg`, titre: 'Tés haute pression' },
  { src: `${dir}laterals-y.jpg`, titre: 'Laterals (raccords en Y)' },
  { src: `${dir}vanne-a-volant.jpg`, titre: 'Vanne à volant' },
  { src: `${dir}frac-iron-caisse.jpg`, titre: 'Composants Frac Iron emballés' },
  { src: `${dir}adaptateurs-union.jpg`, titre: 'Adaptateurs bride / union' },
  { src: `${dir}adaptateurs-brides.jpg`, titre: 'Brides et raccords union' },
  { src: `${dir}caisse-brides.jpg`, titre: 'Livraison de brides en caisse' },
];

// Logos « Ils nous font confiance ». `logo` = fichier image (sinon le nom s'affiche), `lien` = site web (optionnel).
export const clients = [
  { nom: 'Trident Energy', logo: `${base}images/clients/trident-energy.png` },
  { nom: 'Baker Hughes', logo: `${base}images/clients/baker-hughes.png` },
  { nom: 'KEP — Kouilou Exploration et Production', logo: `${base}images/clients/kep.png` },
  { nom: 'GNCAC', logo: `${base}images/clients/gncac.png` },
  { nom: 'AGL — Africa Global Logistics', logo: `${base}images/clients/agl.png` },
  { nom: 'Eni', logo: `${base}images/clients/eni.png` },
  { nom: 'Congo Terminal Pointe-Noire', logo: `${base}images/clients/congo-terminal.png` },
  // Pas encore de fichier logo : le nom s'affiche en texte. Ajouter `logo:` quand le fichier officiel sera fourni.
  { nom: 'Newpark Fluids Systems', lien: 'https://www.newpark.com/' },
];

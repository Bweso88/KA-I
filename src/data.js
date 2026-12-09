// Contenu éditable du site (issu de la brochure KA-I CONGO 2026), en français (fr) et en anglais (en).
// Modifier ici pour mettre à jour les listes sans toucher au HTML.

// Chemin vers la racine du site ("./" sur la page française, "../" sur /en/) — écrit par le build.
const base = document.documentElement.dataset.root || './';

export const domaines = [
  { icone: 'speed',
    titre: { fr: 'Instrumentation', en: 'Instrumentation' },
    items: { fr: ['Instruments de mesure et de contrôle', 'Capteurs', 'Manomètres', 'Accessoires et composants', 'Raccords'],
             en: ['Measuring and control instruments', 'Sensors', 'Pressure gauges', 'Accessories and components', 'Fittings'] } },
  { icone: 'settings',
    titre: { fr: 'Mécanique', en: 'Mechanical' },
    items: { fr: ['Roulements', 'Éléments de machines', 'Mesure de dimensionnement', 'Pièces mécaniques', 'Composants'],
             en: ['Bearings', 'Machine elements', 'Dimensional measurement', 'Mechanical parts', 'Components'] } },
  { icone: 'bolt',
    titre: { fr: 'Électricité', en: 'Electrical' },
    items: { fr: ['Câbles industriels', 'Connecteurs', 'Composants électriques', 'Transformateurs', 'Relais', 'Disjoncteurs', 'Matériel ATEX'],
             en: ['Industrial cables', 'Connectors', 'Electrical components', 'Transformers', 'Relays', 'Circuit breakers', 'ATEX equipment'] } },
  { icone: 'health_and_safety',
    titre: { fr: 'QHSE', en: 'QHSE' },
    items: { fr: ['EPI', 'Sécurité et environnement', 'Harnais'],
             en: ['PPE', 'Safety and environment', 'Harnesses'] } },
  { icone: 'build',
    titre: { fr: 'Outillage', en: 'Tools' },
    items: { fr: ['Pièces détachées', 'Outillage industriel', 'Outils de maintenance et réparation'],
             en: ['Spare parts', 'Industrial tools', 'Maintenance and repair tools'] } },
  { icone: 'valve',
    titre: { fr: 'Robinetterie', en: 'Valves & piping' },
    items: { fr: ['Tuyaux', 'Raccords', 'Valves', 'Clapets non-retour', 'Flexibles', 'Pompes centrifuges', 'Pompes hydrauliques'],
             en: ['Pipes', 'Fittings', 'Valves', 'Check valves', 'Hoses', 'Centrifugal pumps', 'Hydraulic pumps'] } },
  { icone: 'view_in_ar',
    titre: { fr: 'Métaux', en: 'Steel' },
    items: { fr: ['HEB', 'IPE', 'Cornières', 'Tubes', 'Tôles'],
             en: ['HEB beams', 'IPE beams', 'Angles', 'Tubes', 'Plates'] } },
  { icone: 'directions_boat',
    titre: { fr: 'Marine', en: 'Marine' },
    items: { fr: ['Cordage', 'Chaînes', 'Bouées de défense', 'Ancrage et amarrage', 'Matériel de plongée', 'Moteurs hors-bord', 'Accessoires de navigation', 'Radio communication'],
             en: ['Ropes', 'Chains', 'Fenders', 'Anchoring and mooring', 'Diving equipment', 'Outboard motors', 'Navigation accessories', 'Radio communication'] } },
];

// Noms techniques : identiques en français et en anglais.
export const fracIron = [
  'Pup Joint', 'Chiksan Swivel Joint', 'Tee', 'Laterals',
  'Union Seal Rings', 'Choke Assembly', 'Restraint System', 'Whip Check Safety',
  'Elbow', 'Union Adapter', 'Check Valve Flapper', 'Bull Plug Assy',
  'Union Seal', 'Repair Kit Swivel', 'Union', 'Union Blanking Cap',
];

const dir = `${base}images/realisations/`;
export const galerie = [
  { src: `${dir}reservoir-frac-vue-laterale.jpg`, titre: { fr: 'Réservoir Frac sur patins', en: 'Skid-mounted Frac tank' } },
  { src: `${dir}reservoir-frac-escalier.jpg`, titre: { fr: 'Réservoir Frac — accès et collecteur', en: 'Frac tank — stairway and manifold' } },
  { src: `${dir}reservoirs-frac-allee.jpg`, titre: { fr: 'Réservoirs Frac et jauge de niveau', en: 'Frac tanks and level gauge' } },
  { src: `${dir}reservoir-frac-manifold.jpg`, titre: { fr: 'Collecteur et vannes papillon', en: 'Manifold and butterfly valves' } },
  { src: `${dir}reservoir-frac-atelier-vannes.jpg`, titre: { fr: 'Réservoir Frac — vannes et trou d’homme', en: 'Frac tank — valves and manway' } },
  { src: `${dir}reservoir-frac-atelier-passerelle.jpg`, titre: { fr: 'Réservoirs Frac avec passerelle de sécurité', en: 'Frac tanks with safety walkway' } },
  { src: `${dir}reservoirs-frac-atelier-paire.jpg`, titre: { fr: 'Réservoirs Frac prêts à l’expédition', en: 'Frac tanks ready for shipment' } },
  { src: `${dir}boucles-chiksan.jpg`, titre: { fr: 'Boucles Chiksan', en: 'Chiksan loops' } },
  { src: `${dir}chiksan-swivel.jpg`, titre: { fr: 'Chiksan Swivel Joint', en: 'Chiksan Swivel Joint' } },
  { src: `${dir}coudes-haute-pression.jpg`, titre: { fr: 'Coudes haute pression', en: 'High-pressure elbows' } },
  { src: `${dir}tes-haute-pression.jpg`, titre: { fr: 'Tés haute pression', en: 'High-pressure tees' } },
  { src: `${dir}laterals-y.jpg`, titre: { fr: 'Laterals (raccords en Y)', en: 'Laterals (Y fittings)' } },
  { src: `${dir}vanne-a-volant.jpg`, titre: { fr: 'Vanne à volant', en: 'Handwheel valve' } },
  { src: `${dir}frac-iron-caisse.jpg`, titre: { fr: 'Composants Frac Iron emballés', en: 'Packed Frac Iron components' } },
  { src: `${dir}adaptateurs-union.jpg`, titre: { fr: 'Adaptateurs bride / union', en: 'Flange / union adapters' } },
  { src: `${dir}adaptateurs-brides.jpg`, titre: { fr: 'Brides et raccords union', en: 'Flanges and union fittings' } },
  { src: `${dir}caisse-brides.jpg`, titre: { fr: 'Livraison de brides en caisse', en: 'Crated flange delivery' } },
];

// Logos « Ils nous font confiance ». `logo` = fichier image (sinon le nom s'affiche), `lien` = site web (optionnel).
// Les noms d'entreprises ne se traduisent pas.
export const clients = [
  { nom: 'Trident Energy', logo: `${base}images/clients/trident-energy.png` },
  { nom: 'Baker Hughes', logo: `${base}images/clients/baker-hughes.png` },
  { nom: 'KEP — Kouilou Exploration et Production', logo: `${base}images/clients/kep.png` },
  { nom: 'GNCAC', logo: `${base}images/clients/gncac.png` },
  { nom: 'AGL — Africa Global Logistics', logo: `${base}images/clients/agl.png` },
  { nom: 'Eni', logo: `${base}images/clients/eni.png` },
  { nom: 'Congo Terminal Pointe-Noire', logo: `${base}images/clients/congo-terminal.png` },
  { nom: 'Newpark Fluids Systems', logo: `${base}images/clients/newpark.png`, lien: 'https://www.newpark.com/' },
];

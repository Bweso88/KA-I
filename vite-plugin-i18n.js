/**
 * Plugin Vite « i18n » — génère une page HTML par langue à partir d'un seul gabarit.
 *
 *   src/page.html        gabarit avec des clés {{ section.cle }}  (≈ une vue Blade)
 *   src/i18n/fr.js       textes français                         (≈ lang/fr/*.php)
 *   src/i18n/en.js       textes anglais                          (≈ lang/en/*.php)
 *
 * Pages produites : /index.html (français) et /en/index.html (anglais).
 * Les fichiers index.html et en/index.html à la racine ne sont que des points d'entrée.
 * Si une clé manque dans une langue, le build s'arrête en indiquant laquelle.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const TEMPLATE = resolve(root, 'src/page.html');
const LANGS = {
  fr: { dict: resolve(root, 'src/i18n/fr.js'), dir: '' },
  en: { dict: resolve(root, 'src/i18n/en.js'), dir: 'en/' },
};

// { a: { b: 'x' } } -> { 'a.b': 'x' }
const flatten = (obj, prefix = '') =>
  Object.entries(obj).reduce((acc, [k, v]) => {
    const key = prefix + k;
    return typeof v === 'object' && v !== null ? { ...acc, ...flatten(v, `${key}.`) } : { ...acc, [key]: v };
  }, {});

const loadDict = async (file) => flatten((await import(`${pathToFileURL(file).href}?t=${Date.now()}`)).default);

export default function i18n({ base = './' } = {}) {
  const relative = !base.startsWith('/');

  return {
    name: 'ka-i-i18n',
    transformIndexHtml: {
      order: 'pre',
      async handler(_html, ctx) {
        const lang = ctx.path.replace(/^\//, '').startsWith('en/') ? 'en' : 'fr';
        const other = lang === 'fr' ? 'en' : 'fr';
        const dicts = { fr: await loadDict(LANGS.fr.dict), en: await loadDict(LANGS.en.dict) };

        // Les deux langues doivent avoir exactement les mêmes clés.
        for (const [a, b] of [['fr', 'en'], ['en', 'fr']]) {
          const missing = Object.keys(dicts[a]).filter((k) => !(k in dicts[b]));
          if (missing.length) throw new Error(`[i18n] Clés absentes de src/i18n/${b}.js : ${missing.join(', ')}`);
        }

        // Chemin vers la racine du site depuis la page ("./" pour /, "../" pour /en/).
        const siteRoot = relative ? (LANGS[lang].dir ? '../' : './') : base;
        const vars = {
          ...dicts[lang],
          root: siteRoot,
          'alt.href': siteRoot + LANGS[other].dir,
          'alt.lang': other,
          'class.fr': lang === 'fr' ? 'is-current' : 'is-other',
          'class.en': lang === 'en' ? 'is-current' : 'is-other',
        };

        return readFileSync(TEMPLATE, 'utf-8').replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, key) => {
          if (!(key in vars)) throw new Error(`[i18n] Clé inconnue dans src/page.html : {{ ${key} }}`);
          return vars[key];
        });
      },
    },
    // En développement : recharger la page quand le gabarit ou une traduction change.
    configureServer(server) {
      server.watcher.add([TEMPLATE, LANGS.fr.dict, LANGS.en.dict]);
    },
    handleHotUpdate({ file, server }) {
      if ([TEMPLATE, LANGS.fr.dict, LANGS.en.dict].includes(file)) {
        server.ws.send({ type: 'full-reload' });
        return [];
      }
    },
  };
}

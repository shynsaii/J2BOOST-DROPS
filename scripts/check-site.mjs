import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';

const pages = ['index.html', 'packs.html', 'boosting.html', 'checkout.html'];
const errors = [];

for (const page of pages) {
  if (!existsSync(page)) {
    errors.push(`Page manquante : ${page}`);
    continue;
  }
  const html = readFileSync(page, 'utf8');
  const refs = [...html.matchAll(/(?:src|href)=(["'])([^"'#]+)\1/g)].map(m => m[2]);
  for (const ref of refs) {
    if (/^(?:https?:|mailto:|tel:|data:|javascript:)/i.test(ref)) continue;
    const clean = ref.split('?')[0];
    const target = resolve(dirname(page), clean);
    if (!existsSync(target)) errors.push(`${page} → référence locale introuvable : ${ref}`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('Vérification terminée : pages et références locales présentes.');

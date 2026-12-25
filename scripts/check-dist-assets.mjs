import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, 'dist');

const required = [
  'index.html',
  '404.html',
  'robots.txt',
  'sitemap.xml',
  'site.webmanifest',
  'monitor/tracker.js',
];
const forbidden = [
  'prototypes',
  'art/card-back.png',
  'art/cs2.jpg',
  'art/ankuzo-head-master.png',
  'art/onest-latin-ext.woff2',
];

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(file));
    else out.push(file);
  }
  return out;
}

const problems = [];
for (const rel of required) {
  if (!fs.existsSync(path.join(dist, rel))) problems.push(`missing required: ${rel}`);
}
for (const rel of forbidden) {
  if (fs.existsSync(path.join(dist, rel))) problems.push(`forbidden output: ${rel}`);
}
for (const file of walk(path.join(dist, "data"))) {
  if (file.endsWith(".gz")) problems.push(`stale gzip sidecar over runtime data: ${path.relative(dist, file)}`);
}

const textExtensions = new Set(['.html', '.css', '.js']);
const corpus = walk(dist)
  .filter((file) => textExtensions.has(path.extname(file)))
  .map((file) => fs.readFileSync(file, 'utf8'))
  .join('\n');

const artDir = path.join(dist, 'art');
for (const file of walk(artDir)) {
  const rel = path.relative(dist, file).replaceAll('\\', '/');
  if (rel.endsWith('.txt') || rel.endsWith('.gz')) continue;
  const base = path.basename(file);
  if (!corpus.includes(base) && !corpus.includes(rel)) problems.push(`unreferenced art asset: ${rel}`);
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`dist output OK: ${required.length} required files, ${forbidden.length} forbidden paths absent, all art assets referenced`);

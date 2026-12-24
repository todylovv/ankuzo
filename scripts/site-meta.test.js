import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

test('document head keeps resource hints, manifest and social metadata', () => {
  const html = read('index.html');
  assert.match(html, /rel="preconnect" href="https:\/\/shared\.akamai\.steamstatic\.com"/);
  assert.match(html, /rel="preconnect" href="https:\/\/distribution\.faceit-cdn\.net"/);
  assert.match(html, /rel="dns-prefetch" href="https:\/\/avatars\.steamstatic\.com"/);
  assert.match(html, /rel="dns-prefetch" href="https:\/\/cdn\.discordapp\.com"/);
  assert.match(html, /rel="manifest" href="\/site\.webmanifest"/);
  const manifest = JSON.parse(read('public/site.webmanifest'));
  assert.equal(manifest.start_url, './');
  assert.equal(manifest.scope, './');
  for (const icon of manifest.icons) {
    assert.ok(fs.existsSync(path.join(root, 'public', icon.src)), `icon exists: ${icon.src}`);
  }
  const sitemap = read('public/sitemap.xml');
  assert.match(sitemap, /<lastmod>2026-12-24<\/lastmod>/);
  assert.match(read('deploy/nginx.conf'), /gzip_static on;/);
});

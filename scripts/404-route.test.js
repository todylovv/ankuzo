import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const html = fs.readFileSync(new URL('public/404.html', root), 'utf8');
const nginx = fs.readFileSync(new URL('deploy/nginx.conf', root), 'utf8');

test('production 404 inline script is allowed by its own CSP hash', () => {
  const match = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(match, '404.html inline script is present');
  const hash = createHash('sha256').update(match[1]).digest('base64');
  const block = nginx.match(/location = \/404\.html \{[\s\S]*?\n    \}/);
  assert.ok(block, 'internal /404.html location is present');
  assert.ok(block[0].includes(`script-src 'self' 'sha256-${hash}'`), 'CSP matches the inline script exactly');
  assert.ok(!html.includes('onclick='), 'no inline event handler remains on 404');
});

test('404 redirect only handles the exact PlayStation share route', () => {
  const match = html.match(/<script>([\s\S]*?)<\/script>/);
  const run = new Function('location', 'document', match[1]);
  const check = (hostname, pathname, search = '') => {
    const calls = [];
    const location = {
      hostname,
      pathname,
      search,
      hash: '',
      replace: url => calls.push(url),
    };
    const home = { href: '/' };
    const document = { querySelector: selector => (selector === 'a[data-home]' ? home : null) };
    run(location, document);
    return { calls, home };
  };
  assert.deepEqual(check('todylovv.github.io', '/ankuzo/playstation', '?x=1').calls, ['/ankuzo/index.html?playstation=1&x=1']);
  assert.deepEqual(check('todylovv.github.io', '/ankuzo/playstation/').calls, ['/ankuzo/index.html?playstation=1']);
  assert.deepEqual(check('todylovv.github.io', '/ankuzo/foo/playstation').calls, []);
  assert.deepEqual(check('todylovv.github.io', '/ankuzo/missing').calls, []);
  assert.equal(check('todylovv.github.io', '/ankuzo/missing').home.href, '/ankuzo/');
  assert.deepEqual(check('ankuzo.online', '/ankuzo/playstation').calls, []);
  assert.deepEqual(check('ankuzo.online', '/playstation').calls, ['/index.html?playstation=1']);
});

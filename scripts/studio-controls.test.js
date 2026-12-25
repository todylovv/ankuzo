import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = file => readFileSync(join(root, file), 'utf8');
const STUDIO_VERSION = 'studio-title-20261225';
const STUDIO_PAGES = [
  ['stream-tools/obs/app/control.html', ['control.css', 'control.js', 'glass.css'], STUDIO_VERSION],
  ['stream-tools/obs/app/follow-control.html', ['control.css', 'follow-control.css', 'glass.css', 'follow-control.js'], STUDIO_VERSION],
  ['stream-tools/obs/app/layout.html', ['glass.css'], STUDIO_VERSION],
  ['stream-tools/music/public/index.html', ['control.css', 'glass.css', 'control.js'], 'music-progress-20261225'],
];

test('studio pages reference existing assets with current cache markers', () => {
  for (const [page, assets, version] of STUDIO_PAGES) {
    const html = read(page);
    for (const asset of assets) {
      assert.ok(existsSync(join(root, dirname(page), asset)), `${page}: missing ${asset}`);
      const escaped = asset.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const marker = html.match(new RegExp(`(?:href|src)="${escaped}\\?v=([^"]+)"`));
      assert.ok(marker, `${page}: ${asset} needs a cache marker`);
      assert.equal(marker[1], version, `${page}: stale marker for ${asset}`);
    }
  }
});

test('studio shell exposes one health surface and child panels report into it', () => {
  const shell = read('stream-tools/obs/app/control.js');
  assert.doesNotMatch(shell, /\$\('studio-status'\)|getElementById\('studio-status'\)/);
  assert.match(shell, /id="studio-health"/);
  assert.match(shell, /offline\.id='studio-offline'|id="studio-offline"/);
  assert.match(shell, /ankuzo:panel-status/);
  for (const panel of ['scenes', 'music', 'alerts']) assert.match(shell, new RegExp(`data-health="${panel}"`));
  for (const [file, panel] of [
    ['stream-tools/obs/app/follow-control.js', 'alerts'],
    ['stream-tools/music/public/control.js', 'music'],
  ]) {
    const source = read(file);
    assert.match(source, new RegExp(`panel:\\s*'${panel}'`));
    assert.match(source, /postMessage\(\{\s*type:\s*'ankuzo:panel-status'/);
  }
});

test('live panels pause when hidden and resume on visibility or reconnect', () => {
  for (const file of [
    'stream-tools/obs/app/control.js',
    'stream-tools/obs/app/follow-control.js',
    'stream-tools/music/public/control.js',
  ]) {
    const source = read(file);
    assert.match(source, /visibilitychange/, `${file}: visibility handling`);
    assert.match(source, /addEventListener\('online'/, `${file}: reconnect handling`);
    assert.match(source, /document\.hidden/, `${file}: hidden pause`);
  }
});

test('mobile studio navigation and touch floors stay in the final style layer', () => {
  const obsControl = read('stream-tools/obs/app/control.css');
  const obsGlass = read('stream-tools/obs/app/glass.css');
  const musicGlass = read('stream-tools/music/public/glass.css');
  assert.match(obsControl, /\.studio-health\{/);
  assert.match(obsControl, /\.studio-offline\{/);
  assert.match(obsGlass, /\.studio-installed \.studio-health\{/);
  assert.match(obsGlass, /\.studio-installed \.studio-offline\{/);
  assert.match(obsGlass, /\.studio-installed \.studio-rail \.studio-nav\{[^}]*position:fixed/);
  assert.match(obsGlass, /\.studio-installed \.studio-rail \.studio-music-links\{[^}]*flex-wrap:nowrap/);
  assert.match(obsGlass, /@media\(max-width:980px\),\(pointer:coarse\)\{[\s\S]*?min-height:44px/);
  assert.match(musicGlass, /@media\(max-width:800px\),\(pointer:coarse\)\{[\s\S]*?\.connection button[\s\S]*?min-height:44px/);
});

test('studio diagnostics keep journal, retry and child refresh wiring', () => {
  const shell = read('stream-tools/obs/app/control.js');
  const follow = read('stream-tools/obs/app/follow-control.js');
  const music = read('stream-tools/music/public/control.js');
  const glass = read('stream-tools/obs/app/glass.css');
  assert.match(shell, /id="studio-offline-retry"/);
  assert.match(shell, /studio-log-dialog/);
  assert.match(shell, /ankuzo:panel-log/);
  assert.match(shell, /ankuzo:retry/);
  assert.match(shell, /postMessage\(\{type:'ankuzo:refresh'/);
  for (const child of [follow, music]) {
    assert.match(child, /ankuzo:panel-log/);
    assert.match(child, /ankuzo:refresh/);
  }
  assert.match(music, /pollEpoch/);
  assert.match(glass, /\.studio-log-dialog\{/);
  assert.match(glass, /\.studio-installed \.studio-offline-retry\{/);
});

test('studio keeps one page heading in the header instead of duplicating it in main', () => {
  const shell = read('stream-tools/obs/app/control.js');
  const glass = read('stream-tools/obs/app/glass.css');
  assert.match(shell, /class="studio-breadcrumb".*?<h1 id="studio-title">/);
  assert.doesNotMatch(shell, /id="studio-description"/);
  assert.doesNotMatch(shell, /id="studio-current"/);
  assert.doesNotMatch(shell, /class="studio-heading"/);
  assert.match(glass, /\.studio-installed \.studio-breadcrumb h1#studio-title\{/);
});

test('Twitch account control is bridged into the studio top bar', () => {
  const shell = read('stream-tools/obs/app/control.js');
  const music = read('stream-tools/music/public/control.js');
  const obsGlass = read('stream-tools/obs/app/glass.css');
  const musicGlass = read('stream-tools/music/public/glass.css');
  assert.match(shell, /id="studio-twitch"/);
  assert.match(shell, /id="studio-twitch-connect"/);
  assert.match(shell, /ankuzo:music-twitch/);
  assert.match(shell, /ankuzo:music-twitch-action/);
  assert.match(music, /type:'ankuzo:music-twitch'/);
  assert.match(music, /ankuzo:music-twitch-action/);
  assert.match(obsGlass, /\.studio-installed \.studio-twitch\{/);
  assert.match(obsGlass, /\.studio-installed \.studio-twitch-connect\{/);
  assert.match(musicGlass, /\.workspace-embedded \.title-row\{display:none!important\}/);
});

test('music progress keeps one clock, pending seek state and server anchors', () => {
  const js = read('stream-tools/music/public/control.js');
  const html = read('stream-tools/music/public/index.html');
  const queue = read('stream-tools/music/lib/queue.mjs');
  assert.match(js, /function progressValue\(\)/);
  assert.match(js, /function startSeek\(target\)/);
  assert.match(js, /pendingSeek/);
  assert.match(js, /function progressLoop\(\)/);
  assert.match(js, /next\.serverNow<state\.serverNow/);
  assert.match(js, /AbortSignal\.timeout/);
  assert.match(html, /id="seek"[^>]*step="0\.1"/);
  assert.match(queue, /settle\(now=this\.now\(\)\)/);
  assert.match(queue, /Math\.min\(3000/);
});

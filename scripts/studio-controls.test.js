import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = file => readFileSync(join(root, file), 'utf8');
const PANEL_VERSION = 'liquid-glass-panel-20261225';
const STUDIO_VERSION = 'studio-title-20261225';
const STUDIO_PAGES = [
  ['stream-tools/obs/app/control.html', ['panel/panel.css', 'panel/panel.js'], PANEL_VERSION],
  ['stream-tools/obs/app/follow-control.html', ['control.css', 'follow-control.css', 'glass.css', 'follow-control.js'], STUDIO_VERSION],
  ['stream-tools/obs/app/layout.html', ['glass.css'], STUDIO_VERSION],
  ['stream-tools/music/public/index.html', ['panel/panel.css', 'panel/panel.js'], PANEL_VERSION],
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
  const shell = read('src/studio-panel/StudioPanel.tsx');
  const music = read('src/music-panel/controller.ts');
  const alerts = read('stream-tools/obs/app/follow-control.js');
  assert.doesNotMatch(shell, /id="studio-status"/);
  assert.match(shell, /id="studio-health"/);
  assert.match(shell, /id="studio-offline"/);
  assert.match(shell, /ankuzo:panel-status/);
  for (const panel of ['scenes', 'music', 'alerts']) assert.match(shell, new RegExp(`data-health="${panel}"`));
  assert.match(alerts, /panel:\s*'alerts'/);
  assert.match(alerts, /postMessage\(\{\s*type:\s*'ankuzo:panel-status'/);
  assert.match(music, /panel:\s*"music"/);
  assert.match(music, /type:\s*"ankuzo:panel-status"/);
});

test('live panels pause when hidden and resume on visibility or reconnect', () => {
  for (const file of [
    'src/studio-panel/StudioController.ts',
    'src/music-panel/controller.ts',
    'stream-tools/obs/app/follow-control.js',
  ]) {
    const source = read(file);
    assert.match(source, /visibilitychange/, `${file}: visibility handling`);
    assert.match(source, /addEventListener\(['"]online['"]|addEventListener\("online"/, `${file}: reconnect handling`);
    assert.match(source, /document\.hidden/, `${file}: hidden pause`);
  }
});

test('mobile studio navigation and touch floors stay in the final style layer', () => {
  const studio = read('src/studio-panel/panel.css');
  const music = read('src/music-panel/extra.css');
  assert.match(studio, /\.st-health\s*\{/);
  assert.match(studio, /\.st-offline\s*\{/);
  assert.match(studio, /\.st-mobile-nav\s*\{[\s\S]*?position:\s*fixed/);
  assert.match(studio, /min-height:\s*44px/);
  assert.match(studio, /@media\s*\(max-width:\s*980px\)/);
  assert.match(music, /body\.workspace-embedded \.title-row\s*\{\s*display:\s*none\s*!important/);
  assert.match(music, /min-height:\s*44px/);
  assert.match(music, /@media\s*\(max-width:\s*760px\)/);
});

test('studio diagnostics keep journal, retry and child refresh wiring', () => {
  const shell = read('src/studio-panel/StudioPanel.tsx');
  const controller = read('src/studio-panel/StudioController.ts');
  const follow = read('stream-tools/obs/app/follow-control.js');
  const music = read('src/music-panel/controller.ts');
  const studioCss = read('src/studio-panel/panel.css');
  assert.match(shell, /id="studio-offline-retry"/);
  assert.match(shell, /id="studio-log-dialog"|id="studio-log-title"/);
  assert.match(shell, /id="studio-log-copy"/);
  assert.match(shell, /id="studio-mobile-log"/);
  assert.match(shell, /ankuzo:panel-log/);
  assert.match(shell, /ankuzo:refresh/);
  assert.match(controller, /получен|appendLog|ankuzo:retry/);
  for (const child of [follow, music]) {
    assert.match(child, /ankuzo:panel-log/);
    assert.match(child, /ankuzo:refresh/);
  }
  assert.match(music, /pollEpoch/);
  assert.match(studioCss, /\.st-log-dialog\s*\{/);
  assert.match(studioCss, /\.st-offline\s*\{/);
});

test('studio keeps one page heading in the header instead of duplicating it in main', () => {
  const shell = read('src/studio-panel/StudioPanel.tsx');
  const css = read('src/studio-panel/panel.css');
  assert.match(shell, /className="st-breadcrumb"[\s\S]*?<h1 id="studio-title"/);
  assert.doesNotMatch(shell, /id="studio-description"/);
  assert.doesNotMatch(shell, /id="studio-current"/);
  assert.doesNotMatch(shell, /class="studio-heading"/);
  assert.match(shell, /className="st-breadcrumb"/);
  assert.match(css, /\.st-breadcrumb h1\s*\{/);
});

test('Twitch account control is bridged into the studio top bar', () => {
  const shell = read('src/studio-panel/StudioPanel.tsx');
  const music = read('src/music-panel/controller.ts');
  const studioCss = read('src/studio-panel/panel.css');
  const musicCss = read('src/music-panel/extra.css');
  assert.match(shell, /id="studio-twitch"/);
  assert.match(shell, /id="studio-twitch-connect"/);
  assert.match(shell, /ankuzo:music-twitch/);
  assert.match(shell, /ankuzo:music-twitch-action/);
  assert.match(music, /type:\s*"ankuzo:music-twitch"/);
  assert.match(music, /ankuzo:music-twitch-action/);
  assert.match(studioCss, /\.st-twitch\s*\{/);
  assert.match(studioCss, /\.st-twitch button\s*\{/);
  assert.match(musicCss, /\.workspace-embedded \.title-row\s*\{\s*display:\s*none\s*!important/);
});

test('music progress keeps one clock, pending seek state and server anchors', () => {
  const js = read('src/music-panel/controller.ts');
  const panel = read('src/music-panel/MusicPanel.tsx');
  const queue = read('stream-tools/music/lib/queue.mjs');
  assert.match(js, /progressValue\(\)/);
  assert.match(js, /private startSeek\(target/);
  assert.match(js, /pendingSeek/);
  assert.match(js, /progressAnchor/);
  assert.match(js, /next\.serverNow < current\.serverNow/);
  assert.match(js, /AbortSignal\.timeout/);
  assert.match(panel, /id="seek"/);
  assert.match(panel, /RangeSlider/);
  assert.match(queue, /settle\(now=this\.now\(\)\)/);
  assert.match(queue, /Math\.min\(3000/);
});

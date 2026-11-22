import test from 'node:test';
import assert from 'node:assert/strict';
import { mountRenderActivity } from '../src/art/renderActivity.js';

test('decorations pause for intro, hidden tabs and dialogs, then resume without duplicate events', t => {
  const savedDocument = globalThis.document, savedObserver = globalThis.MutationObserver;
  let intro = true, modal = false, observerCallback, disconnected = false;
  const doc = new EventTarget();
  doc.hidden = false;
  doc.body = { classList: { contains: () => intro } };
  globalThis.document = doc;
  globalThis.MutationObserver = class {
    constructor(callback) { observerCallback = callback; }
    observe() {}
    disconnect() { disconnected = true; }
  };
  t.after(() => {
    if (savedDocument === undefined) delete globalThis.document; else globalThis.document = savedDocument;
    if (savedObserver === undefined) delete globalThis.MutationObserver; else globalThis.MutationObserver = savedObserver;
  });
  const root = new EventTarget(); root.dataset = {}; root.querySelector = () => modal;
  let events = 0; root.addEventListener('ankuzo:render-activity', () => ++events);
  const dispose = mountRenderActivity(root);
  assert.equal(root.dataset.renderPaused, 'true');
  intro = false; doc.dispatchEvent(new Event('ankuzo:intro-complete'));
  assert.equal(root.dataset.renderPaused, 'false');
  modal = true; observerCallback();
  assert.equal(root.dataset.renderPaused, 'true');
  observerCallback(); assert.equal(events, 3, 'unchanged attributes must not restart every renderer');
  doc.hidden = true; doc.dispatchEvent(new Event('visibilitychange'));
  modal = false; observerCallback();
  assert.equal(root.dataset.renderPaused, 'true', 'closing a dialog in a hidden tab must not resume');
  doc.hidden = false; doc.dispatchEvent(new Event('visibilitychange'));
  assert.equal(root.dataset.renderPaused, 'false');
  root.dataset.motionBusy = 'true'; observerCallback();
  assert.equal(root.dataset.renderPaused, 'false', 'scrolling must never freeze the smoke background');
  root.dataset.motionBusy = 'false'; observerCallback();
  assert.equal(root.dataset.renderPaused, 'false', 'decoration resumes at the same resolution after the deck settles');
  dispose(); assert.equal(disconnected, true);
  doc.hidden = true; doc.dispatchEvent(new Event('visibilitychange'));
  assert.equal(root.dataset.renderPaused, undefined);
  assert.equal(events, 4);
});

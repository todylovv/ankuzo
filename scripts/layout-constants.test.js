import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { CARD_ASPECT } from '../src/art/silkGeometry.js';

const artCss = fs.readFileSync(new URL('../src/art/art.css', import.meta.url), 'utf8');

test('silk geometry constants stay aligned with card CSS', () => {
  assert.equal(CARD_ASPECT, 3 / 2);
  assert.match(artCss, /\.traveller\{[^}]*aspect-ratio:2\/3/);
  assert.match(artCss, /\.game-card\{aspect-ratio:2\/3/);
  assert.match(artCss, /\.tie-anchor\{[^}]*top:60%/);
});

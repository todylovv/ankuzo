import { gsap } from 'gsap';

// One demand-driven clock for foreground and decoration. Callbacks queued while
// painting belong to the next tick; cancellation never leaves an idle ticker.
const pending = new Map();
let nextId = 0, listening = false, arming = false;
function tick() {
  // Waking a sleeping GSAP ticker can dispatch synchronously inside add().
  // Preserve requestAnimationFrame semantics: the caller receives its handle first.
  if (arming) return;
  const now = performance.now(), frame = [...pending];
  for (const [id, callback] of frame) {
    if (!pending.delete(id)) continue;
    callback(now);
  }
  if (!pending.size) { gsap.ticker.remove(tick); listening = false; }
}
export function requestSceneFrame(callback) {
  const id = ++nextId;
  pending.set(id, callback);
  if (!listening) {
    listening = true; arming = true;
    try { gsap.ticker.add(tick); } finally { arming = false; }
  }
  return id;
}
export function cancelSceneFrame(id) {
  pending.delete(id);
  if (!pending.size && listening) { gsap.ticker.remove(tick); listening = false; }
}

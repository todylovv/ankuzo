/** One activity signal for every decorative renderer; modal content gets the GPU. */
export function mountRenderActivity(root) {
  const life = new AbortController();
  const sync = () => {
    const paused = document.hidden || document.body.classList.contains('intro-pending') || Boolean(root.querySelector('dialog[open]'));
    if (root.dataset.renderPaused === String(paused)) return;
    root.dataset.renderPaused = String(paused);
    root.dispatchEvent(new Event('ankuzo:render-activity'));
  };
  const observer = new MutationObserver(sync);
  observer.observe(root, { subtree: true, attributes: true, attributeFilter: ['open'] });
  document.addEventListener('visibilitychange', sync, { signal: life.signal });
  document.addEventListener('ankuzo:intro-complete', sync, { signal: life.signal });
  sync();
  return () => { life.abort(); observer.disconnect(); delete root.dataset.renderPaused; };
}

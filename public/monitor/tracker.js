(() => {
  if (navigator.webdriver || navigator.doNotTrack === '1') return;
  const script = document.currentScript;
  const site = script?.dataset.site;
  if (!['main', 'story'].includes(site)) return;
  let sessionId;
  try {
    sessionId = sessionStorage.getItem('ankuzo-monitor-session');
    if (!/^[a-f0-9-]{36}$/.test(sessionId || '')) {
      sessionId = crypto.randomUUID();
      sessionStorage.setItem('ankuzo-monitor-session', sessionId);
    }
  } catch { sessionId = crypto.randomUUID(); }
  const endpoint = 'https://ankuzo.online/monitor/api/events';
  const emit = (type) => {
    const clean = (location.pathname + (type === 'section' ? location.hash : '')).replace(/[^a-zA-Z0-9_./#%-]/g, '').slice(0, 160) || '/';
    const body = JSON.stringify({eventId: crypto.randomUUID(), sessionId, site, type, path: clean});
    const send = (attempt) => fetch(endpoint, {method: 'POST', headers: {'Content-Type': 'application/json'}, body, keepalive: true, credentials: 'omit'})
      .then(r => {if (r.status >= 500 && attempt < 2) setTimeout(() => send(attempt + 1), 2000 * (attempt + 1));})
      .catch(() => {if (attempt < 2) setTimeout(() => send(attempt + 1), 2000 * (attempt + 1));});
    void send(0);
  };
  emit('pageview');
  addEventListener('hashchange', () => emit('section'), {passive: true});
  addEventListener('click', event => {
    if (!(event.target instanceof Element) || document.hidden) return;
    const link = event.target.closest('a[href]');
    if (!link) return;
    let url;
    try { url = new URL(link.href, location.origin); } catch { return; }
    const host = url.hostname.toLowerCase().replace(/^www\./, '');
    const type = host === 'twitch.tv' ? 'outbound_twitch' : ['discord.gg','discord.com'].includes(host) ? 'outbound_discord' : ['steamcommunity.com','store.steampowered.com'].includes(host) ? 'outbound_steam' : null;
    if (type) emit(type);
  }, {passive: true});
  if (site === 'story') {
    const passed = new Set();
    let scheduled = false;
    addEventListener('scroll', () => {
      if (scheduled || document.hidden) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        const reading = document.querySelector('[data-monitor-reading], article, main');
        if (!reading) return;
        const rect = reading.getBoundingClientRect();
        if (rect.height <= 0) return;
        const percent = Math.max(0, Math.min(100, (innerHeight - rect.top) / rect.height * 100));
        for (const threshold of [25,50,75,100]) {
          if (percent >= threshold && !passed.has(threshold)) { passed.add(threshold); emit('read_' + threshold); }
        }
      });
    }, {passive: true});
  }
})();

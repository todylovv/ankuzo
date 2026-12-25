(() => {
  'use strict';
  const { formatTime } = window.AnkuzoTimer;
  function emitStudioLog(source, level, text) {
    const entry = { time: Date.now(), source, level, text: String(text).slice(0, 240) };
    if (typeof window.AnkuzoStudioLog === 'function') window.AnkuzoStudioLog(entry);
    else (window.__ankuzoLogPending = window.__ankuzoLogPending || []).push(entry);
  }
  const $ = id => document.getElementById(id);
  const form = $('settings-form');
  let state = null;
  let sourceMetrics = null;
  let dirty = false;
  let filled = false;
  let offset = 0;
  let inFlight = false;
  const apiBase = new URL('.', location.href);
  apiBase.username = ''; apiBase.password = '';
  const sceneParam = new URLSearchParams(location.search).get('scene');
  if(sceneParam==='follow'){location.replace(new URL('follow-control.html',apiBase));return;}
  let selectedScene = ['break', 'overlay','mapcover'].includes(sceneParam) ? sceneParam : 'starting';
  const busyControls = '.transport button, #show-timer, #scene-selector, #settings-form button, #settings-form input, #settings-form select';
  const apiUrl = (route, scene = selectedScene) => {
    const url = new URL(route, apiBase);
    if (scene !== 'starting') url.searchParams.set('scene', scene);
    return url;
  };
  function updateSceneView() {
    $('scene-selector').value = selectedScene;
    const overlay = selectedScene === 'overlay';
    const mapcover=selectedScene==='mapcover',widget=overlay||mapcover;
    const page = ({starting:'scene.html',break:'break.html',overlay:'overlay.html',mapcover:'mapcover.html'})[selectedScene];
    $('source-mode').value='widget';sourceMetrics=null;
    document.querySelector('.scene-link').href = page;
    document.querySelector('.section-intro p').textContent = mapcover?'Миникарта закрыта, чат — на обороте карты.':overlay ? 'Текст, размещение и появление поверх игры.' : 'Надписи и таймер — под твоим контролем.';
    $('scene-scope').textContent = widget?'Отдельный виджет: размещай мышью в OBS.':'Отдельные надписи и таймер для каждой сцены.';
    $('subtitle-field').hidden = selectedScene === 'starting'||mapcover;
    $('title-field').hidden=mapcover;
    $('timer-panel').hidden = widget;$('countdown-fields').hidden = widget;$('overlay-fields').hidden = !overlay;$('mapcover-fields').hidden=!mapcover;$('layout-link').hidden = !widget;
    $('title-label').textContent = widget ? 'Ник на виджете' : 'Текст заставки';$('title').maxLength = widget ? 24 : 80;
    $('subtitle-label').textContent = overlay ? 'Подпись под ником' : 'Текст под заголовком';$('subtitle').maxLength = overlay ? 60 : 80;
    $('preview-kind').textContent = mapcover?'Непрозрачная заглушка · холст 1920 × 1080':overlay ? 'Прозрачный фон · 1920 × 1080' : 'Предпросмотр · 16:9';
    document.querySelector('.preview-frame').classList.toggle('overlay-preview',widget);
    document.querySelector('.controls').classList.toggle('overlay-controls',widget);
    document.querySelector('.local-note').textContent = mapcover?'Подгони заглушку по радару в OBS с небольшим запасом. Ссылка виджета сохраняется, изменения приходят автоматически.':overlay ? 'Настройки оверлея сохраняются на сервере и обновляют источник OBS автоматически.' : 'Настройки сохраняются на сервере. Таймер запускается только по твоей команде.';
    configureSource();
    $('connection').textContent = 'Загружаем сцену…';
    document.querySelectorAll(busyControls).forEach(el => { if (el.id !== 'scene-selector') el.disabled = true; });
  }
  function smallScene(){return selectedScene==='overlay'||selectedScene==='mapcover';}
  function compactSource(){return smallScene()&&$('source-mode').value==='widget';}
  function sourceDimensions(){
    if(!compactSource())return {width:1920,height:1080};
    if(sourceMetrics)return sourceMetrics;
    if(selectedScene==='mapcover'&&state)return {width:state.settings.width,height:state.settings.height};
    return null;
  }
  function syncSourceDimensions(){
    const compact=compactSource(),size=sourceDimensions();
    const dimensions=size?`${size.width} × ${size.height}`:'Определяем размер…';
    $('source-dimensions').textContent=dimensions;$('obs-source-configuration').textContent=dimensions+' · 60 FPS';
    $('preview-kind').textContent=compact?'Отдельный виджет · '+dimensions+' px':smallScene()?'Холст 1920 × 1080':'Предпросмотр · 16:9';
    const preview=document.querySelector('.preview-frame'),caption=document.querySelector('.preview-caption');
    preview.style.aspectRatio=compact&&size?`${size.width}/${size.height}`:'16/9';
    const maxWidth=compact&&size?Math.min(640,360*size.width/size.height):640;
    preview.style.maxWidth=caption.style.maxWidth=maxWidth+'px';
  }
  function syncSourceLink(){
    if(!$('scene-url').value)return;
    const url=new URL($('scene-url').value);
    if(compactSource())url.searchParams.set('widget','1');else url.searchParams.delete('widget');
    $('scene-url').value=url.href;
  }
  function syncPlacementControls(){
    document.querySelectorAll('[data-source-placement] input,[data-source-placement] select').forEach(el=>{
      const active=selectedScene==='overlay'?el.closest('#overlay-fields'):selectedScene==='mapcover'?el.closest('#mapcover-fields'):false;
      el.disabled=compactSource()||inFlight||!state||!active;
    });
  }
  function configureSource(){
    const compact=compactSource(),page=({starting:'scene.html',break:'break.html',overlay:'overlay.html',mapcover:'mapcover.html'})[selectedScene]+(compact?'?widget=1':'');
    $('source-format').hidden=!smallScene();$('source-guidance').hidden=!compact;
    document.querySelectorAll('[data-source-placement]').forEach(el=>{el.hidden=compact;});
    if($('preview').getAttribute('src')!==page)$('preview').src=page;
    document.querySelector('.scene-link').href=page;
    if(smallScene())document.querySelector('.local-note').textContent=compact?'Положение и масштаб задаются в OBS. Текст, внешний вид и появление обновляются из пульта по той же ссылке.':'Старый формат: положение и отступы на холсте задаются в пульте.';
    syncPlacementControls();syncSourceDimensions();syncSourceLink();
  }
  $('source-mode').addEventListener('change',()=>{configureSource();linkFeedback('Формат выбран. Скопируй ссылку и укажи размеры источника выше.');});
  addEventListener('message',event=>{
    if(event.origin!==location.origin||event.source!==$('preview').contentWindow||event.data?.type!=='ankuzo-widget-size'||event.data.scene!==selectedScene)return;
    const {width,height}=event.data;
    if(!Number.isInteger(width)||!Number.isInteger(height)||width<1||height<1||width>2000||height>2000)return;
    sourceMetrics={width,height};syncSourceDimensions();
  });
  let linkBusy = false;
  let linkNoticeTimer;
  let linkRetryTimer;
  function enableControls() {
    document.querySelectorAll(busyControls).forEach(el=>{el.disabled=false;});
    for(const id of ['countdown-fields','timer-panel','overlay-fields','mapcover-fields'])if($(id).hidden)$(id).querySelectorAll('input,select,button').forEach(el=>{el.disabled=true;});
    updateAppearanceFields();
    updateCoverFields();
    if(selectedScene==='mapcover')$('title').disabled=true;
    syncPlacementControls();
  }
  function updateCoverFields(){
    const active=selectedScene==='mapcover'&&!inFlight,chat=active&&$('cover-chat').checked;
    const rectangle=$('cover-shape').value==='rectangle';$('cover-height-field').hidden=!rectangle;$('cover-height').disabled=!active||!rectangle;
    $('cover-width-label').textContent=rectangle?'Ширина, px':'Сторона, px';if(!rectangle)$('cover-height').value=$('cover-width').value;
    $('cover-chat-fields').hidden=!$('cover-chat').checked;
    $('cover-chat-fields').querySelectorAll('input,select,button').forEach(el=>{el.disabled=!chat;});
    $('cover-x').max=String(1920-Number($('cover-width').value));$('cover-y').max=String(1080-Number($('cover-height').value));
  }
  for(const id of ['cover-width','cover-height','cover-chat','cover-shape'])$(id).addEventListener('input',updateCoverFields);
  $('cover-shape').addEventListener('change',updateCoverFields);
  $('cover-chat-preview').addEventListener('click',()=>{$('preview').contentWindow.postMessage({type:'ankuzo-chat-preview'},location.origin);});
  function updateAppearanceFields() {
    const periodic=selectedScene==='overlay'&&$('overlay-appearance').value==='periodic';
    $('overlay-schedule-fields').hidden=!periodic;
    $('overlay-interval').disabled=!periodic||inFlight;$('overlay-duration').disabled=!periodic||inFlight;
    $('overlay-duration').max=String(Math.min(120,Math.max(3,Number($('overlay-interval').value)*60-1)));
  }
  $('overlay-appearance').addEventListener('change',updateAppearanceFields);
  $('overlay-interval').addEventListener('input',updateAppearanceFields);
  function feedback(text, error = false) {
    $('feedback').textContent = text;
    $('feedback').classList.toggle('error', error);
  }
  function fill(settings) {
    $('title').value = settings.title;
    $('subtitle').value = settings.subtitle || '';
    $('timer-label').value = settings.timerLabel;
    $('minutes').value = settings.minutes;
    $('finish-text').value = settings.finishedText;
    $('motion').value = !settings.motion ? 'off' : settings.quality === 'light' ? 'light' : 'full';
    if(selectedScene==='overlay'){
      $('overlay-visible').checked=settings.overlayVisible;$('overlay-show-cards').checked=settings.showCards;$('overlay-show-subtitle').checked=settings.showSubtitle;
      $('overlay-position').value=settings.position;$('overlay-size').value=settings.size;$('overlay-opacity').value=settings.opacity;
      $('overlay-x').value=settings.marginX;$('overlay-y').value=settings.marginY;
      $('overlay-background').checked=settings.showBackground;$('overlay-appearance').value=settings.appearanceMode;
      $('overlay-interval').value=settings.intervalSeconds/60;$('overlay-duration').value=settings.visibleSeconds;
      updateAppearanceFields();
    }
    if(selectedScene==='mapcover'){
      $('cover-shape').value=settings.shape;
      for(const [id,key]of [['cover-width','width'],['cover-height','height'],['cover-x','x'],['cover-y','y'],['cover-chat-duration','chatDuration']])$(id).value=settings[key];
      $('cover-lines').value=String(settings.chatLines);$('cover-chat').checked=settings.chatEnabled;$('cover-visible').checked=settings.coverVisible;updateCoverFields();
    }
    filled = true;
  }
  function apply(next, syncForm = false) {
    const changed = next.revision !== state?.revision;
    state = next;
    offset = next.serverNow - Date.now();
    if (!filled || syncForm || (changed && !dirty)) { fill(next.settings); dirty = false; }
    $('show-timer').checked = next.settings.showTimer;
    $('connection').textContent = 'Пульт подключён';
    $('connection').classList.remove('error');
    if (!inFlight) enableControls();
    syncSourceDimensions();
    tick();
  }
  function tick() {
    if (!state) return;
    if(selectedScene==='mapcover')return;
    if (selectedScene === 'overlay') {
      const a=state.appearance,remaining=a?.nextChangeAt?Math.max(0,Math.ceil((a.nextChangeAt-Date.now()-offset)/1000)):0;
      $('overlay-cycle-status').textContent=!state.settings.overlayVisible?'Оверлей скрыт. Включи «Оверлей в кадре», чтобы возобновить показ.':state.settings.appearanceMode==='always'?'Оверлей показывается постоянно.':a?.visible?`В кадре · скроется через ${remaining} сек.`:`Следующее появление через ${formatTime(remaining)}.`;
      return;
    }
    const time = state.timer.running ? Math.max(0, state.timer.endAt - Date.now() - offset) : state.timer.remainingMs;
    $('control-time').textContent = formatTime(time / 1000);
    $('toggle-timer').textContent = time <= 0 ? 'Заново' : state.timer.running ? 'Пауза' : 'Запустить';
    $('timer-status').textContent = time <= 0 ? 'Время вышло' : state.timer.running ? 'Идёт отсчёт' : 'Ожидает запуска';
    $('timer-hint').textContent = state.settings.showTimer ? 'Таймер виден зрителям.' : state.timer.running ? 'Отсчёт идёт, таймер скрыт от зрителей.' : 'Запуск автоматически покажет таймер в кадре.';
    const timerPanel = $('timer-panel');
    if (timerPanel) timerPanel.dataset.state = time <= 0 ? 'finished' : state.timer.running ? 'running' : 'idle';
  }
  const actionLabels = { settings: 'Настройки сцены сохранены', start: 'Таймер запущен', pause: 'Таймер на паузе', reset: 'Таймер сброшен', add: 'Добавлена минута', visibility: 'Показ таймера переключён' };
  async function command(action, extra = {}) {
    if (inFlight) return null;
    inFlight = true;
    document.querySelectorAll(busyControls).forEach(control => { control.disabled = true; });
    try {
      const response = await fetch(new URL('api/control', apiBase), { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Ankuzo-Control': '1' }, body: JSON.stringify({ action, scene: selectedScene, ...extra }), signal: AbortSignal.timeout(4000) });
      if (response.status === 401) throw new Error('Нужна авторизация. Обнови пульт и войди заново.');
      if (!response.ok) throw new Error('Не удалось сохранить настройки на сервере. Повтори действие.');
      const next = await response.json();
      apply(next, action === 'settings');
      emitStudioLog('scenes', 'ok', actionLabels[action] || 'Действие сцены выполнено');
      return next;
    } catch (error) {
      const networkError = error.name === 'TypeError' || error.name === 'TimeoutError';
      emitStudioLog('scenes', 'error', (actionLabels[action] || 'Действие сцены') + ' — ' + (networkError ? 'сервер временно недоступен' : error.message));
      feedback(networkError ? 'Сервер временно недоступен. Проверь соединение и повтори действие.' : error.message, true);
      return null;
    } finally {
      inFlight = false;
      enableControls();
    }
  }
  async function save() {
    if (!form.reportValidity()) return false;
    const mode = $('motion').value;
    const next = await command('settings', { settings: {
      title: $('title').value, timerLabel: $('timer-label').value,
      subtitle: $('subtitle').value,
      minutes: Number($('minutes').value), finishedText: $('finish-text').value,
      motion: mode !== 'off', quality: mode === 'light' ? 'light' : 'full',
      ...(selectedScene==='overlay'?{overlayVisible:$('overlay-visible').checked,showCards:$('overlay-show-cards').checked,showSubtitle:$('overlay-show-subtitle').checked,position:$('overlay-position').value,size:$('overlay-size').value,opacity:Number($('overlay-opacity').value),marginX:Number($('overlay-x').value),marginY:Number($('overlay-y').value)}:{}),
      ...(selectedScene==='overlay'?{showBackground:$('overlay-background').checked,appearanceMode:$('overlay-appearance').value,intervalSeconds:Number($('overlay-interval').value)*60,visibleSeconds:Number($('overlay-duration').value)}:{}),
      ...(selectedScene==='mapcover'?{shape:$('cover-shape').value,width:Number($('cover-width').value),height:Number($('cover-height').value),x:Number($('cover-x').value),y:Number($('cover-y').value),coverVisible:$('cover-visible').checked,chatEnabled:$('cover-chat').checked,chatLines:Number($('cover-lines').value),chatDuration:Number($('cover-chat-duration').value)}:{}),
    } });
    if (next) feedback('Изменения уже в сцене. Настройки сохранены.');
    return Boolean(next);
  }
  form.addEventListener('input', () => { dirty = true; feedback('Есть изменения — примени их к сцене.'); });
  form.addEventListener('submit', async event => { event.preventDefault(); await save(); });
  $('scene-selector').addEventListener('change', async event => {
    const nextScene = event.target.value;
    if (dirty && !(await save())) { $('scene-selector').value = selectedScene; return; }
    if(nextScene==='follow'){location.href=new URL('follow-control.html',apiBase);return;}
    selectedScene = nextScene;
    state = null; filled = false; dirty = false;
    feedback('');
    const pageUrl = new URL(location.href);
    if (selectedScene !== 'starting') pageUrl.searchParams.set('scene', selectedScene); else pageUrl.searchParams.delete('scene');
    history.replaceState(null, '', pageUrl);
    updateSceneView();
    $('scene-url').value = '';
    showUrl(false);closeReplace();
    await loadLink();
  });
  $('toggle-timer').addEventListener('click', async () => {
    if (!state) return;
    if (dirty && !(await save())) return;
    await command(state.timer.running && state.timer.endAt > Date.now() + offset ? 'pause' : 'start');
  });
  $('reset-timer').addEventListener('click', async () => {
    if (dirty && !(await save())) return;
    if (await command('reset')) feedback('Отсчёт сброшен и ждёт запуска.');
  });
  $('add-time').addEventListener('click', () => command('add'));
  $('show-timer').addEventListener('change', async event => {
    const next = await command('visibility', { visible: event.target.checked });
    if (!next && state) event.target.checked = state.settings.showTimer;
  });
  function linkFeedback(text, error = false) {
    $('link-feedback').textContent = text;
    $('link-feedback').classList.toggle('error', error);
  }
  function showUrl(visible) {
    $('url-details').hidden = !visible;
    $('show-url').setAttribute('aria-expanded', String(visible));
    $('show-url').textContent = visible ? 'Скрыть ссылку' : 'Показать ссылку';
    if (!visible) linkFeedback('Ссылка готова. Скопируй её один раз — она сохранится для следующих эфиров.');
  }
  function closeReplace() {
    $('replace-confirm').hidden = true;
    $('replace-link').setAttribute('aria-expanded', 'false');
  }
  async function loadLink(replace = false, retries = 1) {
    if (linkBusy) return;
    const requestedScene = selectedScene;
    clearTimeout(linkNoticeTimer);
    clearTimeout(linkRetryTimer);
    let retryRead = false;
    linkBusy = true;
    $('copy-url').textContent = 'Скопировать ссылку';
    const controls = ['copy-url', 'show-url', 'replace-link', 'confirm-replace', 'cancel-replace', 'retry-link'];
    controls.forEach(id => { $(id).disabled = true; });
    $('retry-link').hidden = true;
    linkFeedback(replace ? 'Меняем ссылку…' : 'Загружаем ссылку…');
    try {
      const response = await fetch(apiUrl('api/obs-link', requestedScene), {
        method: replace ? 'POST' : 'GET', cache: 'no-store', signal: AbortSignal.timeout(5000),
        ...(replace ? { headers: { 'Content-Type': 'application/json', 'X-Ankuzo-Control': '1' }, body: '{}' } : {}),
      });
      if (response.status === 401) throw new Error('Обнови пульт и войди заново, чтобы получить ссылку.');
      if (!response.ok) throw new Error(replace ? 'Не удалось заменить ссылку. Текущая ссылка продолжает работать.' : 'Не удалось загрузить ссылку. Проверь соединение и повтори.');
      const next = await response.json();
      if (requestedScene !== selectedScene) return;
      const url = new URL(next.url);
      if (url.origin !== location.origin || !url.pathname.startsWith(apiBase.pathname + 'view/')) throw new Error('Не удалось получить ссылку. Повтори загрузку.');
      $('scene-url').value = url.href;syncSourceLink();
      closeReplace();
      linkFeedback(replace ? 'Ссылка заменена. Скопируй новую и вставь в OBS.' : 'Ссылка готова. Скопируй её один раз — она сохранится для следующих эфиров.');
      if (replace) emitStudioLog('scenes', 'ok', 'OBS-ссылка заменена');
      if (replace) $('copy-url').focus();
    } catch (error) {
      // A timed-out replacement may have committed; disable stale copies until refreshed.
      if (requestedScene !== selectedScene) return;
      if (replace) $('scene-url').value = '';
      const networkError = ['TypeError', 'TimeoutError', 'AbortError'].includes(error.name);
      retryRead = networkError && !replace && retries > 0;
      linkFeedback(networkError ? retryRead ? 'Нет ответа от сервера. Повторяем загрузку ссылки…' : 'Нет ответа от сервера. Повтори загрузку, чтобы получить действующую ссылку.' : error.message, true);
      if (!retryRead) emitStudioLog('scenes', 'error', 'OBS-ссылка: ' + (networkError ? 'нет ответа сервера' : error.message));
      $('retry-link').hidden = false;
    } finally {
      linkBusy = false;
      controls.forEach(id => { $(id).disabled = !['retry-link', 'cancel-replace'].includes(id) && !$('scene-url').value; });
      if (replace && $('replace-confirm').hidden && $('scene-url').value) $('copy-url').focus();
      if (requestedScene !== selectedScene) loadLink();
      else if (retryRead) linkRetryTimer = setTimeout(() => loadLink(false, retries - 1), 1000);
    }
  }
  $('show-url').addEventListener('click', () => showUrl($('url-details').hidden));
  $('replace-link').addEventListener('click', () => {
    $('replace-confirm').hidden = false;
    $('replace-link').setAttribute('aria-expanded', 'true');
    $('cancel-replace').focus();
  });
  $('cancel-replace').addEventListener('click', () => { closeReplace(); $('replace-link').focus(); });
  $('confirm-replace').addEventListener('click', () => loadLink(true));
  $('retry-link').addEventListener('click', () => loadLink());
  $('copy-url').addEventListener('click', async () => {
    clearTimeout(linkNoticeTimer);
    try {
      await navigator.clipboard.writeText($('scene-url').value);
      $('copy-url').textContent = 'Скопировано';
      const size=sourceDimensions();linkFeedback('Готово. Вставь URL в «Браузер»'+(size?` и задай ${size.width} × ${size.height} px`:'')+'.');
      linkNoticeTimer = setTimeout(() => { $('copy-url').textContent = 'Скопировать ссылку'; }, 2500);
    } catch {
      showUrl(true);
      $('scene-url').focus(); $('scene-url').select();
      linkFeedback('Ссылка выделена. Скопируй её вручную: Ctrl+C или удержание на телефоне.');
    }
  });
  let pollDelay = 500, pollTimer = 0, polling = false;
  async function poll() {
    clearTimeout(pollTimer); pollTimer = 0;
    if (document.hidden || polling) return;
    polling = true;
    const requestedScene = selectedScene;
    try {
      const response = await fetch(apiUrl('api/state', requestedScene), { cache: 'no-store', signal: AbortSignal.timeout(4000) });
      if (!response.ok) throw new Error('Connection failed');
      const next = await response.json();
      if (!inFlight && requestedScene === selectedScene) apply(next);
      pollDelay = 500;
    } catch {
      if (requestedScene === selectedScene) {
        $('connection').textContent = 'Нет связи с сервером · переподключаемся…';
        $('connection').classList.add('error');
        pollDelay = Math.min(5000, Math.max(1000, pollDelay * 2));
      }
    } finally {
      polling = false;
      clearTimeout(pollTimer); pollTimer = 0;
      if (!document.hidden) pollTimer = setTimeout(poll, pollDelay);
    }
  }
  function resumePoll() {
    if (document.hidden) return;
    pollDelay = 500;
    if (polling) return;
    clearTimeout(pollTimer); pollTimer = 0; void poll();
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) { clearTimeout(pollTimer); pollTimer = 0; } else resumePoll(); });
  addEventListener('online', resumePoll);
  addEventListener('ankuzo:retry', () => { resumePoll(); if (!$('scene-url').value) loadLink(); });
  setInterval(tick, 100);
  async function chatStatusPoll(){
    if(!document.hidden&&selectedScene==='mapcover'&&$('cover-chat').checked){try{const r=await fetch(new URL('api/chat',apiBase),{cache:'no-store',signal:AbortSignal.timeout(4000)});if(!r.ok)throw new Error();const s=await r.json();$('cover-chat-status').textContent=s.status==='connected'?'Чат ankuzo подключён. Ждём сообщения зрителей.':'Чат переподключается; миникарта остаётся закрытой.';}catch{$('cover-chat-status').textContent='Чат временно недоступен; миникарта остаётся закрытой.';}}
    setTimeout(chatStatusPoll,3000);
  }
  updateSceneView();
  loadLink();
  poll();
  chatStatusPoll();
})();

// Keep optional tools folded while preserving visible controls for a live microphone.
(() => {
  const details=document.getElementById('speech-disclosure'),count=document.getElementById('speech-count'),stop=document.getElementById('speech-stop');
  if(!details||!count||!stop)return;
  const value=document.getElementById('speech-compact-count'),status=document.getElementById('speech-compact-status');
  function sync(){
    if(value.textContent!==count.textContent)value.textContent=count.textContent;
    const active=!stop.disabled,next=active?'Микрофон включён':'Микрофон выключен';
    if(status.textContent!==next)status.textContent=next;
    details.classList.toggle('mic-active',active);
    if(active)details.open=true;
  }
  new MutationObserver(sync).observe(count,{childList:true,characterData:true,subtree:true});
  new MutationObserver(sync).observe(stop,{attributes:true,attributeFilter:['disabled']});
  details.addEventListener('toggle',()=>{if(!details.open&&!stop.disabled)details.open=true;});
  details.querySelector('summary').addEventListener('click',event=>{if(details.open&&!stop.disabled)event.preventDefault();});
  sync();
})();


/* A persistent workspace around the existing controllers. No settings are copied
   or reset when moving between sections; music retains its single-player lease. */
(() => {
  'use strict';
  if (document.body.classList.contains('studio-installed')) return;
  document.body.classList.add('studio-installed');
  const $ = id => document.getElementById(id);
  const oldMain = document.querySelector('main.workspace');
  const oldHeader = document.querySelector('.page-header');
  const preview = document.querySelector('.preview-section');
  const controls = document.querySelector('aside.controls');
  const speech = $('speech-disclosure');
  const sceneLink = document.querySelector('.scene-link');
  if (!oldMain || !preview || !controls || !speech) return;
  const icons = {
    scenes: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',
    music: '<path d="M9 18V5l12-2v13M9 8l12-2"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="18" cy="16" rx="3" ry="2"/>',
    alerts: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
    rewards:'<circle cx="12" cy="12" r="9"/><path d="M8 9h5a3 3 0 0 1 0 6H9m0-8v10m-2-4h8"/>',
    speech: '<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5m-4 0h8"/>'
  };
  const musicViews=new Set(['music','background','playback','rewards']);
  const labels = {background:'Мой фон',playback:'Настройки музыки',scenes:'Сцены',music:'Музыка',rewards:'Баллы',alerts:'Оповещения',speech:'Речь'};
  const titles = {background:'Фоновая музыка',playback:'Настройки музыки',scenes:'Сцены и эфир',music:'Музыка',rewards:'Баллы и награды',alerts:'Оповещения',speech:'Речь и реакции'};
  const descriptions = {
    background:'Моя волна, коллекция и поиск Яндекс Музыки.',
    playback:'Лимиты очереди, воспроизведение и музыкальные сервисы.',
    scenes:'Всё, что зрители видят в кадре.',
    music:'Текущий трек, заказы зрителей и твой фон.',
    rewards:'Награды канала и правила возврата. Каждая механика настраивается отдельно.',
    alerts:'Фоллоу, подписки и донаты — в одном месте.',
    speech:'Микрофон, распознавание и счётчик мата.'
  };
  const svg = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name]}</svg>`;
  const rail = document.createElement('aside');
  rail.className='studio-rail';
  rail.innerHTML=`<a class="studio-brand" href="./" aria-label="Ankuzo — студия">Ankuzo<span>.</span></a>
    <span class="studio-kicker">СТУДИЯ СТРИМА</span>
    <nav class="studio-nav" aria-label="Управление стримом">${Object.keys(labels).filter(key=>!['background','playback'].includes(key)).map(key=>`<button type="button" data-studio-view="${key}" aria-controls="studio-${key==='rewards'?'music':key}">${svg(key)}<span>${labels[key]}</span>${key==='speech'?'<span id="studio-mic-dot" class="studio-mic-dot" hidden aria-label="Микрофон включён"></span>':''}</button>`).join('')}</nav>
    <div class="studio-rail-bottom"><button type="button" id="studio-log-open"><span aria-hidden="true">≡</span> Журнал событий</button><button id="studio-sources" type="button"><span aria-hidden="true">↗</span> Источники OBS</button><a href="/obs/auth/account">Аккаунт Twitch <span aria-hidden="true">↗</span></a><a class="studio-back" href="/">На сайт Ankuzo <span aria-hidden="true">↗</span></a></div>`;
  const top = document.createElement('header');
  top.className='studio-top';
  top.innerHTML='<div class="studio-breadcrumb">Ankuzo <span>/</span> <span id="studio-current">Сцены</span></div><div class="studio-top-right"><div id="studio-health" class="studio-health" role="group" aria-label="Состояние сервисов"><span class="studio-health-item" data-health="scenes" data-online="unknown" role="status"><span>Сцена</span></span><span class="studio-health-item" data-health="music" data-online="unknown" role="status" hidden><span>Музыка</span></span><span class="studio-health-item" data-health="alerts" data-online="unknown" role="status" hidden><span>Оповещения</span></span></div><div id="studio-twitch" class="studio-twitch" hidden><span class="studio-twitch-dot" aria-hidden="true"></span><span id="studio-twitch-status" class="studio-twitch-status" role="status">Twitch</span><button type="button" id="studio-twitch-connect" class="studio-twitch-connect">Переподключить</button></div></div>';
  if(sceneLink)top.querySelector('.studio-top-right').append(sceneLink);
  const more=document.createElement('details');more.id='studio-more';more.className='studio-more';
  more.innerHTML='<summary aria-label="Дополнительные действия">Ещё</summary><div><button type="button" id="studio-mobile-log">Журнал событий</button><button type="button" id="studio-mobile-sources">Источники OBS</button><a href="/obs/auth/account">Аккаунт Twitch</a><a href="/">На сайт Ankuzo</a></div>';
  top.querySelector('.studio-top-right').append(more);
  more.addEventListener('keydown',event=>{if(event.key==='Escape'){more.open=false;more.querySelector('summary').focus();}});
  document.addEventListener('click',event=>{if(more.open&&!more.contains(event.target))more.open=false;});
  const main=document.createElement('main');main.id='studio-main';main.tabIndex=-1;main.className='studio-main';
  main.innerHTML='<div class="studio-heading"><div><h1 id="studio-title">Сцены и эфир</h1><p id="studio-description">Всё, что зрители видят в кадре.</p></div></div>';
  const scenes=document.createElement('section');scenes.id='studio-scenes';scenes.className='studio-view studio-scene-grid';scenes.setAttribute('aria-label','Сцены и эфир');scenes.append(preview,controls);
  const sources=preview.querySelector('.obs-setup');
  const sourceDetails=document.createElement('section');sourceDetails.className='studio-source-details';sourceDetails.id='studio-source-details';
  const sourceSummary=document.createElement('h2');sourceSummary.tabIndex=-1;sourceSummary.className='studio-source-heading';sourceSummary.textContent='Добавить эту сцену в OBS';sourceDetails.append(sourceSummary,sources);preview.append(sourceDetails);
  const intro=preview.querySelector('.section-intro');intro.querySelector('h1').classList.add('studio-legacy-title');
  const picker=preview.querySelector('.scene-picker');preview.insertBefore(picker,intro);intro.classList.add('studio-scene-description');
  const followOption=preview.querySelector('#scene-selector').querySelector('option[value="follow"]');if(followOption)followOption.remove();
  main.append(scenes);
  const speechView=document.createElement('section');speechView.id='studio-speech';speechView.className='studio-view studio-speech-view';speechView.hidden=true;speechView.setAttribute('aria-label','Речь и реакции');speech.open=true;speechView.append(speech);main.append(speechView);
  const frames={};
  for(const kind of ['music','alerts']){
    const view=document.createElement('section');view.id='studio-'+kind;view.className='studio-view studio-embedded-view';view.hidden=true;view.setAttribute('aria-label',titles[kind]);
    const loading=document.createElement('div');loading.className='studio-frame-loading';loading.setAttribute('role','status');loading.textContent='Загружаем '+(kind==='music'?'музыкальный пульт':'оповещения')+'…';
    const frame=document.createElement('iframe');frame.id='studio-'+kind+'-frame';frame.title=titles[kind];frame.setAttribute('allow','autoplay; clipboard-write');frame.className='studio-content-frame';frame.hidden=true;
    view.append(loading,frame);main.append(view);frames[kind]={frame,view,loading,loaded:false,failed:false,timer:null,observers:[]};
    frame.addEventListener('load',()=>{if(frames[kind].loaded)prepareFrame(kind);});
  }
  const dock=document.createElement('div');dock.className='studio-music-dock';dock.hidden=true;
  dock.innerHTML=`<img id="studio-dock-cover" class="studio-dock-cover" width="56" height="56" alt="" hidden>${svg('music')}<button class="studio-dock-track" type="button" id="studio-dock-track"><span id="studio-dock-label">МУЗЫКА</span><strong id="studio-dock-title">Плеер</strong></button><span id="studio-dock-time" class="studio-dock-time"></span><button type="button" id="studio-dock-play" aria-label="Воспроизвести или приостановить музыку">Пауза / пуск</button><button type="button" id="studio-dock-skip" aria-label="Следующий трек">Следующий ↗</button>`;
  main.append(dock);dock.querySelector('#studio-dock-cover').addEventListener('error',()=>{$('studio-dock-cover').hidden=true;});
  const skip=document.createElement('a');skip.href='#studio-main';skip.className='studio-skip';skip.textContent='К управлению';
  let active='scenes';
  const offline=document.createElement('div');
  offline.id='studio-offline';offline.className='studio-offline';offline.setAttribute('role','alert');offline.hidden=true;
  offline.innerHTML='<span id="studio-offline-text"></span><button type="button" id="studio-offline-retry" class="studio-offline-retry">Проверить сейчас</button>';
  main.prepend(offline);
  const health={scenes:null,music:undefined,alerts:undefined};
  const healthNames={scenes:'Сцена',music:'Музыка',alerts:'Оповещения'};
  const healthItems={};
  for(const item of top.querySelectorAll('[data-health]'))healthItems[item.dataset.health]=item;
  const twitchPill=top.querySelector('#studio-twitch'),twitchStatus=top.querySelector('#studio-twitch-status'),twitchButton=top.querySelector('#studio-twitch-connect');
  let twitchState=null,twitchBusy=false,twitchBusyTimer=0;
  function renderTwitch(){
    if(!twitchPill)return;
    if(!twitchState){twitchPill.hidden=true;return;}
    twitchPill.hidden=false;
    const offline=health.music===false;
    twitchPill.dataset.state=offline?'offline':twitchState.connected&&!twitchState.error?'connected':twitchState.error?'error':twitchState.pending?'pending':'off';
    const label=twitchState.connected?(twitchState.error?'Twitch: нужна проверка':'Twitch · '+(twitchState.login||'подключён')):twitchState.pending?'Twitch: подтверди вход':'Twitch не подключён';
    const text=offline?label+' · нет связи':label;
    if(twitchStatus.textContent!==text)twitchStatus.textContent=text;
    const action=twitchState.connected||twitchState.error||twitchState.pending?'Переподключить':'Подключить';
    if(twitchButton.textContent!==action)twitchButton.textContent=action;
    twitchButton.disabled=offline||twitchBusy;
    twitchButton.setAttribute('aria-busy',twitchBusy?'true':'false');
    twitchButton.title=offline?'Музыкальный пульт недоступен':action+' Twitch';
    twitchButton.setAttribute('aria-label',action+' Twitch');
  }
  twitchButton.addEventListener('click',()=>{
    const item=frames.music;
    if(!item?.loaded||health.music===false||twitchBusy)return;
    twitchBusy=true;clearTimeout(twitchBusyTimer);
    twitchBusyTimer=setTimeout(()=>{twitchBusy=false;renderTwitch();},8000);
    renderTwitch();
    try{item.frame.contentWindow?.postMessage({type:'ankuzo:music-twitch-action',action:'connect'},location.origin);}catch{}
  });
  addEventListener('message',event=>{
    if(event.origin!==location.origin||!event.data||event.data.type!=='ankuzo:music-twitch')return;
    if(event.source!==frames.music?.frame.contentWindow)return;
    const next=event.data.state;
    if(!next||typeof next!=='object')return;
    twitchState={connected:next.connected===true,error:next.error===true,pending:next.pending===true,login:typeof next.login==='string'?next.login.slice(0,60):''};
    if(twitchBusy){twitchBusy=false;clearTimeout(twitchBusyTimer);}
    renderTwitch();
  });
  const LOG_KEY='ankuzo-studio-log-v1';
  const logSources={scenes:'Сцена',music:'Музыка',alerts:'Оповещения',studio:'Студия'};
  const logLevels=new Set(['info','ok','warn','error']);
  const logClock=new Intl.DateTimeFormat('ru-RU',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
  const logStamp=new Intl.DateTimeFormat('ru-RU',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'});
  let logEntries=[];
  try{
    const saved=JSON.parse(localStorage.getItem(LOG_KEY)||'[]');
    if(Array.isArray(saved))logEntries=saved.filter(entry=>entry&&typeof entry.text==='string'&&Number.isFinite(entry.time)&&Object.hasOwn(logSources,entry.source)).slice(-80).map(entry=>({time:entry.time,source:entry.source,level:logLevels.has(entry.level)?entry.level:'info',text:entry.text.slice(0,240)}));
  }catch{}
  let logUnread=false,logDialog=null,logList=null,logSummary=null,logEmpty=null,logFeedback=null,logOpener=null;
  const logOpenButtons=[];
  const healthLogged={};
  function saveLog(){try{localStorage.setItem(LOG_KEY,JSON.stringify(logEntries.slice(-80)));}catch{}}
  function renderLog(){
    if(!logList)return;
    if(logSummary){
      const parts=Object.keys(health).filter(key=>health[key]!==undefined).map(key=>`${healthNames[key]}: ${health[key]===true?'связь есть':health[key]===false?'нет связи':'проверяем…'}`);
      logSummary.textContent=parts.join(' · ')||'Состояние сервисов уточняется…';
    }
    const rows=[...logEntries].reverse().map(entry=>{
      const li=document.createElement('li');li.dataset.level=entry.level;
      const date=new Date(entry.time),time=document.createElement('time');
      time.dateTime=date.toISOString();time.textContent=logClock.format(date);time.title=logStamp.format(date);
      const source=document.createElement('span');source.className='studio-log-source';source.textContent=logSources[entry.source];
      const text=document.createElement('span');text.className='studio-log-text';text.textContent=entry.text;
      li.append(time,source,text);return li;
    });
    logList.replaceChildren(...rows);
    if(logEmpty)logEmpty.hidden=rows.length>0;
  }
  function appendLog(entry){
    if(!entry||typeof entry.text!=='string')return;
    const item={time:Number.isFinite(entry.time)?entry.time:Date.now(),source:Object.hasOwn(logSources,entry.source)?entry.source:'studio',level:logLevels.has(entry.level)?entry.level:'info',text:entry.text.slice(0,240)};
    logEntries.push(item);if(logEntries.length>80)logEntries=logEntries.slice(-80);
    saveLog();
    if(logDialog?.open)renderLog();
    else if(item.level==='error'||item.level==='warn'){logUnread=true;for(const button of logOpenButtons)button.classList.add('has-alert');}
  }
  window.AnkuzoStudioLog=appendLog;
  if(Array.isArray(window.__ankuzoLogPending)){const pending=window.__ankuzoLogPending;window.__ankuzoLogPending=[];for(const entry of pending)appendLog(entry);}
  function noteHealth(key,value){
    if(value===undefined||value===null)return;
    const previous=healthLogged[key];if(previous===value)return;healthLogged[key]=value;
    if(value===false)appendLog({source:key,level:'error',text:`Нет связи: ${healthNames[key]}`});
    else if(previous===false)appendLog({source:key,level:'ok',text:`Связь восстановлена: ${healthNames[key]}`});
    else if(previous===undefined)appendLog({source:key,level:'info',text:`${healthNames[key]}: связь есть`});
  }
  function renderHealth(){
    for(const key of Object.keys(health)){
      const value=health[key],item=healthItems[key];if(!item)continue;
      item.hidden=value===undefined;
      if(value!==undefined){item.dataset.online=value===true?'true':value===false?'false':'unknown';const label=healthNames[key]+': '+(value===true?'связь есть':value===false?'нет связи':'проверяем…');item.title=label;item.setAttribute('aria-label',label);}
      noteHealth(key,value);
    }
    const down=Object.keys(health).filter(key=>health[key]===false).map(key=>healthNames[key]);
    const text=down.length?`Нет связи: ${down.join(', ')}. Переподключаемся…`:'';
    const offlineText=document.getElementById('studio-offline-text');
    if(offlineText&&offlineText.textContent!==text)offlineText.textContent=text;
    offline.hidden=!down.length;
    renderTwitch();
    if(logDialog?.open)renderLog();
  }
  renderHealth();
  addEventListener('message',event=>{
    if(event.origin!==location.origin||!event.data||event.data.type!=='ankuzo:panel-status')return;
    const kind=event.data.panel;
    if((kind!=='music'&&kind!=='alerts')||typeof event.data.online!=='boolean')return;
    if(event.source!==frames[kind]?.frame.contentWindow)return;
    health[kind]=event.data.online;renderHealth();
  });
  addEventListener('message',event=>{
    if(event.origin!==location.origin||!event.data||event.data.type!=='ankuzo:panel-log')return;
    const kind=event.data.panel;
    if((kind!=='music'&&kind!=='alerts')||typeof event.data.text!=='string')return;
    if(event.source!==frames[kind]?.frame.contentWindow)return;
    appendLog({source:kind,level:event.data.level,text:event.data.text});
  });
  oldHeader.remove();oldMain.remove();document.querySelector('.page-footer')?.remove();document.body.prepend(skip,rail,top,main);
  const utilities=document.createElement('div');utilities.className='studio-utilities';utilities.append(more);rail.append(utilities);
  logDialog=document.createElement('dialog');
  logDialog.id='studio-log-dialog';logDialog.className='studio-log-dialog';logDialog.setAttribute('aria-labelledby','studio-log-title');
  logDialog.innerHTML=`<div class="studio-log-head"><div><span class="studio-log-kicker">СТУДИЯ</span><h2 id="studio-log-title">Журнал событий</h2></div><button type="button" id="studio-log-close" class="studio-log-close" aria-label="Закрыть журнал">×</button></div><p id="studio-log-summary" class="studio-log-summary"></p><ol id="studio-log-list" class="studio-log-list"></ol><p id="studio-log-empty" class="studio-log-empty" hidden>Событий пока нет. Здесь появятся подключения, ошибки и действия пульта.</p><div class="studio-log-actions"><button type="button" id="studio-log-copy">Скопировать журнал</button><button type="button" id="studio-log-clear">Очистить</button><span id="studio-log-feedback" class="studio-log-feedback" role="status"></span></div>`;
  document.body.append(logDialog);
  logList=$('studio-log-list');logSummary=$('studio-log-summary');logEmpty=$('studio-log-empty');logFeedback=$('studio-log-feedback');
  function copyLogText(text){try{const area=document.createElement('textarea');area.value=text;area.setAttribute('readonly','');area.style.position='fixed';area.style.opacity='0';document.body.append(area);area.select();const ok=document.execCommand('copy');area.remove();return ok;}catch{return false;}}
  function openLog(opener){
    logOpener=opener||null;logUnread=false;for(const button of logOpenButtons)button.classList.remove('has-alert');
    renderLog();if(!logDialog.open)logDialog.showModal();$('studio-log-close')?.focus();
  }
  $('studio-log-close').addEventListener('click',()=>logDialog.close());
  logDialog.addEventListener('click',event=>{if(event.target===logDialog)logDialog.close();});
  logDialog.addEventListener('close',()=>{if(logFeedback)logFeedback.textContent='';if(logOpener?.isConnected)logOpener.focus();});
  $('studio-log-clear').addEventListener('click',()=>{logEntries=[];saveLog();logUnread=false;for(const button of logOpenButtons)button.classList.remove('has-alert');renderLog();if(logFeedback)logFeedback.textContent='Журнал очищен';});
  $('studio-log-copy').addEventListener('click',async()=>{
    const lines=logEntries.map(entry=>`${logStamp.format(new Date(entry.time))} · ${logSources[entry.source]} · ${entry.text}`);
    const text=['Ankuzo — журнал студии',...(lines.length?lines:['Событий пока нет'])].join('\n');
    let ok=false;try{await navigator.clipboard.writeText(text);ok=true;}catch{ok=copyLogText(text);}
    if(!ok)ok=copyLogText(text);
    if(logFeedback)logFeedback.textContent=ok?'Журнал скопирован':'Не удалось скопировать';
  });
  for(const id of ['studio-log-open','studio-mobile-log']){const button=$(id);if(!button)continue;logOpenButtons.push(button);if(logUnread)button.classList.add('has-alert');button.addEventListener('click',()=>{more.open=false;openLog(button);});}
  appendLog({source:'studio',level:'info',text:'Пульт студии открыт'});
  const musicLinks=document.createElement('nav');musicLinks.className='studio-music-links';musicLinks.hidden=true;musicLinks.setAttribute('aria-label','Разделы музыки');
  for(const [target,label] of [['player-surface','Плеер'],['queue-heading','Очередь'],['background-panel','Мой фон'],['settings','Настройки и сервисы']]){
    const link=document.createElement('button');link.type='button';link.textContent=label;link.dataset.musicAnchor=target;link.addEventListener('click',()=>{show(target==='background-panel'?'background':target==='settings'?'playback':'music');if(target==='queue-heading')requestAnimationFrame(()=>frames.music.frame.contentDocument?.getElementById(target)?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));});musicLinks.append(link);
  }
  rail.querySelector('.studio-nav').after(musicLinks);

  if(sceneLink)preview.querySelector('.preview-caption').append(sceneLink);
  const sceneSelect=$('scene-selector'),sceneTabs=document.createElement('div');sceneTabs.className='studio-scene-tabs';sceneTabs.setAttribute('role','group');sceneTabs.setAttribute('aria-label','Настраиваемая сцена');
  const sceneNames={starting:'Начало',break:'Перерыв',overlay:'Оверлей',mapcover:'Миникарта'};
  for(const [value,label] of Object.entries(sceneNames)){
    const button=document.createElement('button');button.type='button';button.textContent=label;button.dataset.sceneView=value;
    button.addEventListener('click',()=>{sceneSelect.value=value;sceneSelect.dispatchEvent(new Event('change',{bubbles:true}));});sceneTabs.append(button);
  }
  function syncSceneTabs(){for(const button of sceneTabs.children)button.setAttribute('aria-pressed',String(button.dataset.sceneView===sceneSelect.value));}
  sceneSelect.addEventListener('change',syncSceneTabs);picker.append(sceneTabs);syncSceneTabs();

  const previewFrame=preview.querySelector('.preview-frame'), previewIframe=$('preview');
  function fitPreview(){
    const numbers=($('source-dimensions')?.textContent||'1920 × 1080').match(/\d+/g)||['1920','1080'];
    const width=Number(numbers[0])||1920,height=Number(numbers[1])||1080;
    const available=previewFrame.clientWidth;if(!available)return;
    previewIframe.style.setProperty('width',width+'px','important');previewIframe.style.setProperty('height',height+'px','important');
    previewIframe.style.transformOrigin='top left';previewIframe.style.transform='scale('+(available/width)+')';
  }
  new ResizeObserver(fitPreview).observe(previewFrame);
  if($('source-dimensions'))new MutationObserver(fitPreview).observe($('source-dimensions'),{childList:true,subtree:true,characterData:true});
  fitPreview();
  function show(kind,writeHash=true){
    if(!Object.hasOwn(labels,kind))kind='scenes';active=kind;musicLinks.hidden=!['music','background','playback'].includes(kind);
    for(const link of musicLinks.children){const pane=link.dataset.musicAnchor==='background-panel'?'background':link.dataset.musicAnchor==='settings'?'playback':link.dataset.musicAnchor==='player-surface'?'music':'';if(pane===kind)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');}
    const tool=musicViews.has(kind)?'music':kind;
    for(const view of main.querySelectorAll(':scope > .studio-view'))view.hidden=view.id!=='studio-'+tool;
    for(const button of rail.querySelectorAll('[data-studio-view]')){
      if(button.dataset.studioView===kind||(button.dataset.studioView==='music'&&['background','playback'].includes(kind)))button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');
    }
    $('studio-title').textContent=titles[kind];$('studio-description').textContent=descriptions[kind];$('studio-current').textContent=labels[kind];
    if(sceneLink)sceneLink.hidden=kind!=='scenes';
    if(frames[tool]){
      if(!frames[tool].loaded)loadFrame(tool);
      else if(frames[tool].fit)requestAnimationFrame(frames[tool].fit);
    }
    applyMusicPane();
    dock.hidden=kind==='music'||!frames.music.frame.contentDocument?.getElementById('track-title')?.textContent;
    if(writeHash&&location.hash!=='#'+kind)history.pushState(null,'','#'+kind);
    if(writeHash)window.scrollTo({top:0,behavior:'instant'});
  }
  rail.addEventListener('click',event=>{const b=event.target.closest('[data-studio-view]');if(b)show(b.dataset.studioView);});
  function showSources(){more.open=false;show('scenes');sourceDetails.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});sourceSummary.focus({preventScroll:true});}
  $('studio-sources').addEventListener('click',showSources);
  $('studio-mobile-sources').addEventListener('click',showSources);
  $('studio-dock-track').addEventListener('click',()=>show('music'));
  $('studio-dock-play').addEventListener('click',()=>frames.music.frame.contentDocument?.getElementById('play')?.click());
  $('studio-dock-skip').addEventListener('click',()=>frames.music.frame.contentDocument?.getElementById('skip')?.click());
  addEventListener('popstate',()=>show(location.hash.slice(1),false));
  addEventListener('hashchange',()=>show(location.hash.slice(1),false));

  function applyMusicPane(){
    const doc=frames.music.frame.contentDocument;if(!doc?.body)return;const pane=musicViews.has(active)?active:'music';doc.body.dataset.workspacePane=pane;frames.music.frame.title=titles[pane];
    const quick=doc.getElementById('bg-quick'),background=doc.getElementById('background-panel'),player=doc.querySelector('.player-column');if(quick&&background&&player){if(pane==='background')background.querySelector('.workspace-section-title').after(quick);else player.append(quick);}frames.music.view.setAttribute('aria-label',frames.music.frame.title);
  }
  function frameFailure(kind){
    health[kind]=false;
    if(kind==='music'){twitchState=null;twitchBusy=false;clearTimeout(twitchBusyTimer);}
    renderHealth();
    const item=frames[kind];item.failed=true;clearTimeout(item.timer);item.frame.hidden=true;item.loading.hidden=false;
    item.loading.replaceChildren();
    const text=document.createElement('p');text.textContent='Не удалось загрузить '+(kind==='music'?'музыку':'оповещения')+'. Проверь соединение и повтори.';
    const retry=document.createElement('button');retry.type='button';retry.id='studio-'+kind+'-retry';retry.textContent='Повторить загрузку';retry.addEventListener('click',()=>loadFrame(kind));
    const link=document.createElement('a');link.href=kind==='music'?'/obs/music/?workspace=1':'follow-control.html';link.textContent='Открыть отдельно';link.className='studio-fallback-link';
    item.loading.append(text,retry,link);
  }
  function loadFrame(kind){
    health[kind]=null;
    if(kind==='music'){twitchState=null;twitchBusy=false;clearTimeout(twitchBusyTimer);}
    renderHealth();
    const item=frames[kind];item.failed=false;clearTimeout(item.timer);for(const observer of item.observers)observer.disconnect();item.observers=[];
    item.loaded=true;item.frame.hidden=true;item.loading.hidden=false;item.loading.textContent='Загружаем '+(kind==='music'?'музыкальный пульт':'оповещения')+'…';
    item.timer=setTimeout(()=>frameFailure(kind),12000);
    item.frame.src=kind==='music'?'/obs/music/?workspace=1':new URL('follow-control.html?workspace=1',location.href).href;
  }
  function prepareFrame(kind){
    const item=frames[kind];let doc;
    try{doc=item.frame.contentDocument;if(!doc?.body)return;}catch{frameFailure(kind);return;}
    if(!doc.getElementById(kind==='music'?'play':'alert-kind')){frameFailure(kind);return;}
    item.failed=false;clearTimeout(item.timer);
    if(doc.querySelector('input[type="password"]')&&doc.title.toLowerCase().includes('вход')){
      item.loading.textContent='Нужно войти в аккаунт. Открой раздел по ссылке.';
      const link=document.createElement('a');link.href=item.frame.src;link.textContent='Открыть '+titles[kind].toLowerCase();link.className='studio-fallback-link';item.loading.append(link);return;
    }
    doc.body.classList.add('workspace-embedded');if(kind==='music')applyMusicPane();
    if(health[kind]!==false)health[kind]=true;renderHealth();
    item.frame.hidden=false;item.loading.hidden=true;
    item.fit=()=>{
      if(item.view.hidden)return;
      const size=Math.ceil(doc.body.getBoundingClientRect().height);
      if(size>0&&Math.abs(item.frame.getBoundingClientRect().height-size)>3)item.frame.style.height=Math.max(480,size)+'px';
    };
    const sizeObserver=new ResizeObserver(item.fit);sizeObserver.observe(doc.body);item.observers.push(sizeObserver);requestAnimationFrame(item.fit);
    if(kind==='music'){
      function syncMusic(){
        const title=doc.getElementById('track-title')?.textContent||'';
        $('studio-dock-title').textContent=title||'Очередь пуста';
        const queued=Number(doc.getElementById('queue-count')?.textContent)||0;
        $('studio-dock-label').textContent=queued>0?'МУЗЫКА · ОЧЕРЕДЬ '+queued:'МУЗЫКА';
        const art=doc.getElementById('compact-cover'),cover=$('studio-dock-cover');
        const image=art&&!art.hidden&&art.getAttribute('src')?new URL(art.getAttribute('src'),doc.baseURI).href:'';
        cover.hidden=!image;if(image&&cover.getAttribute('src')!==image)cover.src=image;
        $('studio-dock-time').textContent=title?(doc.getElementById('elapsed')?.textContent||'0:00')+' / '+(doc.getElementById('duration')?.textContent||'0:00'):'';

        dock.hidden=active==='music'||!title;
        const play=doc.getElementById('play');$('studio-dock-play').disabled=!play||play.disabled;
        $('studio-dock-play').textContent=play?.getAttribute('aria-label')||'Пауза / пуск';
        $('studio-dock-skip').disabled=doc.getElementById('skip')?.disabled??true;
      }
      const musicObserver=new MutationObserver(syncMusic);musicObserver.observe(doc.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['disabled','aria-label']});item.observers.push(musicObserver);syncMusic();
    }
  }
  function retryNow(){
    appendLog({source:'studio',level:'info',text:'Ручная проверка связи'});
    dispatchEvent(new CustomEvent('ankuzo:retry'));
    for(const kind of ['music','alerts']){
      const item=frames[kind];if(!item?.loaded)continue;
      if(item.failed)loadFrame(kind);
      else{try{item.frame.contentWindow?.postMessage({type:'ankuzo:refresh'},location.origin);}catch{}}
    }
  }
  $('studio-offline-retry').addEventListener('click',retryNow);
  function syncStatus(){
    const status=$('connection'),text=status?.textContent||'';
    health.scenes=status?.classList.contains('error')?false:text.startsWith('Пульт подключён')?true:null;
    renderHealth();
    $('studio-mic-dot').hidden=$('speech-stop')?.disabled??true;
  }
  if($('connection'))new MutationObserver(syncStatus).observe($('connection'),{subtree:true,childList:true,characterData:true,attributes:true});
  if($('speech-stop'))new MutationObserver(syncStatus).observe($('speech-stop'),{attributes:true,attributeFilter:['disabled']});
  syncStatus();show(location.hash.slice(1),false);
})();

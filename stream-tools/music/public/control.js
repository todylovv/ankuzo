import {PersonalAudio} from './local-audio.js';
import {morphHeight} from './motion.js';

if(window.top===window&&!new URLSearchParams(location.search).has('workspace')){location.replace('/obs/#music');}else{
const $=id=>document.getElementById(id);
document.querySelector('.music-section-nav').addEventListener('click',event=>{
 const link=event.target.closest('a');if(!link)return;const target=document.querySelector(link.getAttribute('href'));if(target){event.preventDefault();target.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
});
const preview=$('preview-video'),previewPlayer=crypto.randomUUID();let scrubbing=false;let previewOwner=false,previewBusy=false,previewEvent=null,previewSync=true,lastPreviewEpoch=null,pendingPreviewSeek=null;
let progressAnchor=null,pendingSeek=null,seekToken=0;
let adjustingVolume=false;
let state=null,lastRows='',lastSettings='',overlayUrl='',rewardsLoaded=false,pollBusy=false,vkQRStamp='';
let lastParentStatus=null;
function notifyParent(online){
 if(window.parent===window||lastParentStatus===online)return;
 lastParentStatus=online;
 try{window.parent.postMessage({type:'ankuzo:panel-status',panel:'music',online},location.origin);}catch{}
}
function notifyLog(text,level='info'){
 if(window.parent===window)return;
 try{window.parent.postMessage({type:'ankuzo:panel-log',panel:'music',level,text:String(text).slice(0,240)},location.origin);}catch{}
}
let lastParentTwitch='';
function notifyTwitch(twitch,force=false){
 if(window.parent===window)return;
 const state={connected:Boolean(twitch?.connected),error:Boolean(twitch?.error),pending:Boolean(twitch?.pending),login:String(twitch?.login||'')};
 const key=JSON.stringify(state);if(!force&&key===lastParentTwitch)return;lastParentTwitch=key;
 try{window.parent.postMessage({type:'ankuzo:music-twitch',state},location.origin);}catch{}
}
const personalAudio=new PersonalAudio(()=>{if(state)render(state);});
let dragging=null,libraryLoaded=false,lastMode=null,rewardRetryAt=0,libraryRetryAt=0,searchSerial=0;
const searchScopes={track:{label:'Поиск треков',placeholder:'Исполнитель или название',empty:'Треки не найдены',hint:'Выберите трек для фона. Один трек будет повторяться.'},playlist:{label:'Поиск плейлистов',placeholder:'Название или тема плейлиста',empty:'Плейлисты не найдены',hint:'Выберите плейлист для фона. Он будет повторяться по кругу.'}};
const names={youtube:'YouTube',vk:'VK Видео',vkAudio:'VK Музыка',spotify:'Spotify',yandex:'Яндекс Музыка',unknown:'Twitch'};
const statuses={resolving:'Подготовка',ready:'Готов',playing:'Играет',played:'Прослушан',error:'Не принят',rejected:'Отклонён'};
function paintRange(field){
 const min=Number(field.min)||0,max=Number(field.max)||100;
 const percent=max>min?Math.max(0,Math.min(100,(Number(field.value)-min)/(max-min)*100)):0;
 field.style.setProperty('--range-fill',percent+'%');
}
const time=seconds=>Math.floor(Math.max(0,seconds||0)/60)+':'+String(Math.floor(Math.max(0,seconds||0))%60).padStart(2,'0');
function message(id,text,error=false){$(id).textContent=text;$(id).classList.toggle('error',error);}
async function api(path,values){
 let response;
 try{
  response=await fetch('api/'+path,{credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(path==='preview-player'?4000:path==='control'?8000:15000),...(values?{method:'POST',headers:{'Content-Type':'application/json','X-Ankuzo-Music':'1'},body:JSON.stringify(values)}:{})});
 }catch(error){
  throw Error(error.name==='TimeoutError'||error.name==='AbortError'?'Сервер не ответил. Повторите действие.':'Нет связи с сервером. Проверьте соединение.');
 }
 let data;try{data=await response.json();}catch{throw Error('Нет ответа сервера. Обновите страницу');}
 if(!response.ok)throw Error(data.error||'Действие не выполнено');return data;
}
async function busy(button,fn,feedback='feedback'){
 if(button.disabled)return;button.disabled=true;button.setAttribute('aria-busy','true');message(feedback,'');
 try{await fn();}catch(error){message(feedback,error.message,true);}finally{button.disabled=false;button.removeAttribute('aria-busy');}
}
const commandLabels={play:'Воспроизведение запущено',pause:'Музыка на паузе',skip:'Трек пропущен',move:'Очередь изменена',remove:'Трек убран из очереди',refund:'Возврат баллов выполнен',complete:'Заказ отмечен выполненным',settings:'Настройки музыки сохранены',seek:'Позиция воспроизведения изменена',add:'Трек добавлен в очередь'};
async function command(action,values={}){
 try{
  const result=await api('control',{action,...values});if(result.items)render(result);
  notifyLog(commandLabels[action]||'Действие музыки выполнено','ok');return result;
 }catch(error){
  notifyLog((commandLabels[action]||'Действие музыки')+' — ошибка: '+error.message,'error');throw error;
 }
}
function button(text,action,id,extra=''){const b=document.createElement('button');b.type='button';b.textContent=text;b.dataset.action=action;b.dataset.id=id;b.className=extra;return b;}
function trackRow(item,history=false){
 const li=document.createElement('li');li.dataset.id=item.id;const copy=document.createElement('div');const title=document.createElement('strong');title.textContent=item.title;copy.append(title);
 const meta=document.createElement('span');meta.className='meta';meta.textContent=[item.user,names[item.provider],item.substituted?'версия YouTube':null,item.duration?time(item.duration):null,statuses[item.status],item.refund==='returned'?'Баллы возвращены':item.settled?'Закрыта':null].filter(Boolean).join(' · ');copy.append(meta);
 if(item.error||item.refundError){const reason=document.createElement('span');reason.className='reason';reason.textContent=item.refundError||item.error;copy.append(reason);}
 const actions=document.createElement('div');actions.className='row-actions';
 if(!history){const order=state.items.filter(x=>['ready','resolving'].includes(x.status));const index=order.findIndex(x=>x.id===item.id);li.draggable=true;li.title='Перетащите трек или используйте стрелки';const up=button('↑','move-up',item.id,'move-button');up.setAttribute('aria-label','Выше: '+item.title);up.disabled=index===0;const down=button('↓','move-down',item.id,'move-button');down.setAttribute('aria-label','Ниже: '+item.title);down.disabled=index===order.length-1;actions.append(up,down);}
 if(item.redemptionId&&!item.settled){const refund=button(item.refund==='pending'?'Возвращаем…':item.refund==='retry'?'Повторить возврат':'Вернуть баллы','refund',item.id,'refund');refund.disabled=item.refund==='pending';actions.append(refund);if(history&&item.status==='played')actions.append(button('Выполнено','complete',item.id));}
 else if(!history)actions.append(button('Убрать','remove',item.id));
 if(item.coverFilename){const image=document.createElement('img');image.src='cover/'+item.id;image.alt='';image.width=36;image.height=36;image.loading='lazy';image.className='queue-cover';copy.classList.add('with-cover');copy.prepend(image);image.addEventListener('error',()=>{image.remove();copy.classList.remove('with-cover');},{once:true});}
 li.append(copy,actions);return li;
}
const historyDate=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'});
function historyRow(item){
 const row=document.createElement('tr');row.dataset.id=item.id;
 const cell=(text)=>{const td=document.createElement('td');td.textContent=text;row.append(td);return td;};
 const date=new Date(item.createdAt);const when=cell('');if(Number.isFinite(date.getTime())){const stamp=document.createElement('time');stamp.dateTime=date.toISOString();stamp.textContent=historyDate.format(date);when.append(stamp);}else when.textContent='—';
 const track=cell('');const title=document.createElement('strong');title.textContent=item.title;track.append(title);const provider=document.createElement('span');provider.className='history-meta';provider.textContent=[names[item.provider],item.duration?time(item.duration):null,item.substituted?'версия YouTube':null].filter(Boolean).join(' · ');track.append(provider);
 if(item.error||item.refundError){const reason=document.createElement('span');reason.className='history-reason';reason.textContent=item.refundError||item.error;track.append(reason);}
 cell(item.user||'—');const status=cell('');const flag=document.createElement('span');flag.className='history-status '+(['error','rejected'].includes(item.status)?'is-error':'');flag.textContent=statuses[item.status]||'—';status.append(flag);
 cell(!item.redemptionId?'Не списывались':item.refund==='returned'?'Возвращены':item.refund==='pending'?'Возвращаем…':item.settled?'Закрыты в Twitch':'Возврат доступен');
 const actions=cell('');const group=document.createElement('div');group.className='history-actions';
 if(item.redemptionId&&!item.settled){const refund=button(item.refund==='pending'?'Возвращаем…':item.refund==='retry'?'Повторить возврат':'Вернуть баллы','refund',item.id,'refund');refund.disabled=item.refund==='pending';refund.setAttribute('aria-label',refund.textContent+': '+item.title);group.append(refund);if(item.status==='played')group.append(button('Выполнено','complete',item.id));}
 if(group.children.length)actions.append(group);else actions.textContent='—';return row;
}
const uiNow=()=>performance.now();
function clearPendingSeek(){if(pendingSeek){clearTimeout(pendingSeek.timer);pendingSeek=null;}}
function progressValue(){
 const duration=Number(state?.current?.duration)||0;
 if(pendingSeek)return Math.max(0,Math.min(duration||pendingSeek.position,pendingSeek.position));
 if(scrubbing)return Math.max(0,Number($('seek').value)||0);
 const local=previewOwner&&state?.playing&&state?.current&&preview.dataset.id===state.current.id&&!preview.seeking&&Number.isFinite(preview.currentTime)&&preview.readyState>=1;
 if(local)return Math.max(0,Math.min(duration||preview.currentTime,preview.currentTime));
 const anchor=progressAnchor;
 if(!anchor||anchor.trackId!==(state?.current?.id||null))return Math.max(0,Math.min(duration,Number(state?.position)||0));
 let position=anchor.position;
 if(anchor.playing&&state?.playing&&anchor.epoch===state.epoch&&state.playerConnected!==false){
  const budget=Math.max(0,3000-anchor.serverAge);
  position+=Math.min(budget,Math.max(0,uiNow()-anchor.at))/1000;
 }
 return Math.max(0,Math.min(duration,position));
}
function updateProgress(force=false){
 if(scrubbing&&!force)return;
 const current=state?.current,seek=$('seek');
 if(!current){
  if(!seek.disabled)seek.disabled=true;
  if(seek.max!=='1')seek.max='1';
  if(seek.value!=='0'){seek.value='0';paintRange(seek);}
  if($('elapsed').textContent!=='0:00')$('elapsed').textContent='0:00';
  if($('duration').textContent!=='0:00')$('duration').textContent='0:00';
  const emptyAria='0:00 из 0:00';if(seek.getAttribute('aria-valuetext')!==emptyAria)seek.setAttribute('aria-valuetext',emptyAria);
  return;
 }
 const duration=Number(current.duration)||0,max=String(duration||1);
 const raw=progressValue(),position=Math.max(0,Math.min(duration||raw,raw));
 const value=Math.round(position*10)/10,nextValue=String(value);
 if(seek.disabled)seek.disabled=false;
 if(force||seek.max!==max)seek.max=max;
 if(force||Math.abs(Number(seek.value)-value)>.05){seek.value=nextValue;paintRange(seek);}
 const elapsed=time(position),durationText=time(duration),aria=elapsed+' из '+durationText;
 if($('elapsed').textContent!==elapsed)$('elapsed').textContent=elapsed;
 if($('duration').textContent!==durationText)$('duration').textContent=durationText;
 if(force||seek.getAttribute('aria-valuetext')!==aria)seek.setAttribute('aria-valuetext',aria);
}
function startSeek(target){
 if(!state?.current)return;
 const duration=Number(state.current.duration)||0,position=Math.max(0,Math.min(duration||target,target)),trackId=state.current.id;
 if(pendingSeek)clearTimeout(pendingSeek.timer);
 const token=++seekToken;
 pendingSeek={position,trackId,token,timer:setTimeout(()=>{
  if(pendingSeek?.token!==token)return;
  pendingSeek=null;message('feedback','Перемотка не подтверждена. Проверяем состояние…',true);kickPoll();updateProgress(true);
 },5000)};
 if(previewOwner&&preview.dataset.id===trackId&&Number.isFinite(preview.duration)&&Math.abs(preview.currentTime-position)>.2){
  try{preview.currentTime=Math.max(0,Math.min(position,preview.duration));}catch{}
 }
 updateProgress(true);
 command('seek',{position}).then(()=>{
  if(pendingSeek?.token!==token)return;
  clearTimeout(pendingSeek.timer);pendingSeek=null;updateProgress(true);
 }).catch(error=>{
  if(pendingSeek?.token===token){clearTimeout(pendingSeek.timer);pendingSeek=null;}
  message('feedback',error.message,true);updateProgress(true);poll();
 });
}
function render(next){
 const stale=state&&(next.epoch<state.epoch||next.revision<state.revision||(next.epoch===state.epoch&&next.revision===state.revision&&Number.isFinite(next.serverNow)&&Number.isFinite(state.serverNow)&&(next.serverNow<state.serverNow||(next.serverNow===state.serverNow&&Number.isFinite(next.changedAt)&&Number.isFinite(state.changedAt)&&next.changedAt<state.changedAt))));
 if(stale)return;
 state=next;const current=state.current;const showVideo=state.settings.showVideo&&!['yandex','vkAudio'].includes(current?.provider);const twitch=state.twitch;notifyTwitch(twitch);const queued=state.items.filter(x=>['ready','resolving'].includes(x.status));const history=state.items.filter(x=>['played','error','rejected'].includes(x.status)).slice(-30).reverse();
 $('twitch-status').textContent=twitch.connected?twitch.error?'Twitch: нужна проверка':'Twitch · '+twitch.login:'Twitch не подключён';document.querySelector('.connection').classList.toggle('connected',twitch.connected&&!twitch.error);$('connect').textContent=twitch.connected?'Переподключить':'Подключить';$('create-reward').disabled=!twitch.connected;
 $('device').hidden=!twitch.pending;if(twitch.pending){$('device-code').textContent=twitch.pending.userCode;$('device-link').href=twitch.pending.verificationUri;}
 $('reward-hint').textContent=twitch.rewardId?'Награда выбрана. Новые заказы проверяются автоматически.':twitch.connected?'Создайте награду с вводом ссылки или выберите существующую.':'Подключите канал кнопкой вверху страницы.';
 const yandex=state.yandex||{};$('yandex-status').textContent=yandex.connected?(yandex.login||'Аккаунт подключён')+(yandex.hasPlus?' · Плюс':''):yandex.error||'Не подключена';$('connect-yandex').textContent=yandex.connected?'Переподключить':'Подключить Яндекс';$('yandex-device').hidden=!yandex.pending;if(yandex.pending){$('yandex-code').textContent=yandex.pending.userCode;$('yandex-link').href=yandex.pending.verificationUri;}
 const vk=state.vk||{};$('vk-status').textContent=vk.connected?'Аккаунт подключён':vk.pending?'Ожидаем подтверждение в VK':'Для полных треков подключите аккаунт';$('connect-vk').textContent=vk.connected?'Проверить подключение':'Подключить VK';$('vk-device').hidden=!vk.pending;if(vk.pending){const stamp=String(Math.floor(Date.now()/10000));if(vkQRStamp!==stamp){$('vk-qr').src='api/vk/qr?t='+stamp;vkQRStamp=stamp;}}
 personalAudio.render();if(!adjustingVolume)$('obs-volume-value').textContent=Math.round(state.settings.volume*100)+'%';renderBackground();
 $('show-video').checked=state.settings.showVideo;$('auto-play').checked=state.settings.autoPlay;
 if(!adjustingVolume&&document.activeElement!==$('volume'))$('volume').value=Math.round(state.settings.volume*100);
 $('queue-count').textContent=queued.length;$('empty-queue').hidden=queued.length>0;
 const rowKey=JSON.stringify(state.items);
 if(rowKey!==lastRows&&!dragging){
  const focused=document.activeElement;const focusScope=$('queue').contains(focused)?'queue':$('history').contains(focused)?'history':null;const focus=focusScope?{...focused.dataset}:null;
  $('queue').replaceChildren(...queued.map(x=>trackRow(x)));
  const rows=history.map(historyRow);if(!rows.length){const row=document.createElement('tr'),cell=document.createElement('td');cell.colSpan=6;cell.textContent='Заказов пока нет. Здесь появятся прослушанные и отклонённые треки.';row.append(cell);rows.push(row);}
  $('history').replaceChildren(...rows);$('history-count').textContent=history.length;$('history-details').hidden=false;lastRows=rowKey;
  if(focus?.id){const candidates=[...$(focusScope).querySelectorAll('button')].filter(x=>x.dataset.id===focus.id&&!x.disabled);const target=candidates.find(x=>x.dataset.action===focus.action)||candidates[0];if(target)target.focus({preventScroll:true});else if(focusScope==='history')$('history').closest('.history-table-wrap').focus({preventScroll:true});}
 }
 $('play').disabled=!current&&!queued.length&&!state.background?.total;$('skip').disabled=!current;$('play').setAttribute('aria-label',state.playing?'Пауза':'Воспроизвести');$('play-shape').setAttribute('d',state.playing?'M6 5h4v14H6zM14 5h4v14h-4z':'m8 5 11 7-11 7z');
 const duration=Number(current?.duration)||0;
 progressAnchor={position:Math.max(0,Math.min(duration||Number(state.position)||0,Number(state.position)||0)),at:uiNow(),playing:Boolean(state.playing),epoch:state.epoch,trackId:current?.id||null,playerConnected:Boolean(state.playerConnected),serverAge:Math.max(0,Math.min(3000,(Number(state.serverNow)||0)-(Number(state.changedAt)||Number(state.serverNow)||0)))};
 if(pendingSeek&&pendingSeek.trackId!==(current?.id||null))clearPendingSeek();
 updateProgress();
 for(const id of ['volume','local-volume'])paintRange($(id));
 const video=$('preview-video');const mode=Boolean(current)&&!showVideo;const layout=()=>{$('empty-preview').hidden=Boolean(current);$('now-playing').hidden=!current;$('compact-preview').hidden=!current||showVideo;video.hidden=!current||!showVideo;video.closest('.preview').classList.toggle('audio-only',mode);};
 if(lastMode!==null&&lastMode!==mode)morphHeight($('player-surface'),layout);else layout();lastMode=mode;
 if(current){
  const art=current.coverFilename?'cover/'+current.id:'';if($('compact-cover').dataset.art!==art){$('compact-cover').dataset.art=art;$('compact-cover').hidden=!art;$('compact-mark').hidden=Boolean(art);if(art)$('compact-cover').src=art;else $('compact-cover').removeAttribute('src');}
  $('track-title').textContent=current.title;$('compact-title').textContent=current.title;$('compact-user').textContent=[current.lane==='background'?'Фоновая музыка':'Заказал '+current.user,names[current.provider],current.substituted?'версия YouTube':null].filter(Boolean).join(' · ');
  $('track-byline').textContent=[current.user,names[current.provider],current.substituted?'версия YouTube':null].filter(Boolean).join(' · ');
  $('current-refund').hidden=!current.redemptionId||current.settled;$('current-refund').dataset.id=current.id;
  const changed=video.dataset.id!==current.id;
  if(changed){video.dataset.id=current.id;video.src='media/'+current.id;video.load();}
  if(changed||lastPreviewEpoch!==state.epoch||previewSync){pendingPreviewSeek=state.position;previewSync=false;}
  else if(!previewOwner&&Number.isFinite(video.duration)&&Math.abs(video.currentTime-state.position)>2)pendingPreviewSeek=state.position;
  lastPreviewEpoch=state.epoch;seekPreview();const canHear=personalAudio.apply(video,previewOwner,state.playerKind);
  if(state.playing&&(previewOwner||showVideo||canHear)){if(video.paused)video.play().then(()=>{$('enable-preview').hidden=true;}).catch(()=>{$('enable-preview').hidden=!canHear;});}
  else{video.pause();$('enable-preview').hidden=true;}
  if(!canHear)$('enable-preview').hidden=true;
 }else if(video.dataset.id){video.pause();video.removeAttribute('src');delete video.dataset.id;video.load();}
 if(!current)$('enable-preview').hidden=true;
 $('player-status').textContent=personalAudio.audible(previewOwner,state.playerKind)?(state.playerKind==='obs'?'OBS воспроизводит · личное прослушивание включено':'Личное прослушивание включено'):(personalAudio.enabled?'Звук открыт в другой вкладке пульта':'Личное прослушивание выключено · звук OBS не меняется');
 overlayUrl=state.overlayUrl;$('overlay-url').value=new URL(overlayUrl,location.href).origin+'/obs/view/music/…';$('copy').disabled=false;$('open-overlay').href=overlayUrl;$('open-overlay').removeAttribute('aria-disabled');
 const settingsKey=JSON.stringify(state.settings);if(settingsKey!==lastSettings&&!$('settings-form').contains(document.activeElement)&&!$('reward-form').contains(document.activeElement)&&!$('refund-policy-form').contains(document.activeElement)){
  $('max-duration').value=state.settings.maxDuration/60;$('max-queue').value=state.settings.maxQueue;$('auto-refund').checked=state.settings.autoRefund;$('allow-search').checked=state.settings.allowSearch;$('reward-title').value=state.settings.rewardTitle;$('reward-cost').value=state.settings.rewardCost;lastSettings=settingsKey;
 }
 if(twitch.connected&&!rewardsLoaded&&Date.now()>=rewardRetryAt)loadRewards();
}
async function poll(){
 if(pollBusy)return true;
 if(document.hidden)return true;
 pollBusy=true;
 try{
  render(await api('state'));
  if($('feedback').dataset.network==='1'){message('feedback','');delete $('feedback').dataset.network;}
  notifyParent(true);return true;
 }catch{
  message('feedback','Нет связи с сервером. Переподключаемся…',true);
  $('feedback').dataset.network='1';notifyParent(false);return false;
 }finally{pollBusy=false;}
}
$('add-form').addEventListener('submit',event=>{event.preventDefault();busy($('add'),async()=>{await command('add',{url:$('url').value.trim()});$('url').value='';message('add-feedback','Добавлено. Готовим трек на сервере');await poll();},'add-feedback');});
$('play').addEventListener('click',()=>busy($('play'),()=>command(state.playing?'pause':'play')));
$('skip').addEventListener('click',()=>busy($('skip'),()=>command('skip')));
$('seek').addEventListener('input',()=>{
 if(!state?.current)return;scrubbing=true;const duration=Number(state.current.duration)||0,value=Math.max(0,Math.min(duration,Number($('seek').value)||0));
 $('elapsed').textContent=time(value);$('seek').setAttribute('aria-valuetext',time(value)+' из '+time(duration));paintRange($('seek'));
});
$('seek').addEventListener('change',()=>{
 if(!state?.current){scrubbing=false;updateProgress(true);return;}
 const duration=Number(state.current.duration)||0,target=Math.max(0,Math.min(duration,Number($('seek').value)||0));
 scrubbing=false;startSeek(target);
});
$('seek').addEventListener('pointercancel',()=>{if(scrubbing){scrubbing=false;updateProgress(true);}});
$('seek').addEventListener('blur',()=>{if(scrubbing){scrubbing=false;updateProgress(true);}});
$('seek').addEventListener('keydown',event=>{
 if(!state?.current)return;
 const step={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1,PageDown:-10,PageUp:10}[event.key];
 if(step===undefined)return;
 event.preventDefault();
 const duration=Number(state.current.duration)||0,target=Math.max(0,Math.min(duration,(Number($('seek').value)||0)+step));
 startSeek(target);
});
$('volume').addEventListener('input',()=>{adjustingVolume=true;$('obs-volume-value').textContent=$('volume').value+'%';paintRange($('volume'));});
$('local-volume').addEventListener('input',()=>paintRange($('local-volume')));
$('volume').addEventListener('change',()=>{adjustingVolume=false;command('settings',{settings:{volume:Number($('volume').value)/100}}).catch(e=>{message('feedback',e.message,true);poll();});});
$('volume').addEventListener('blur',()=>{adjustingVolume=false;});
$('auto-play').addEventListener('change',()=>command('settings',{settings:{autoPlay:$('auto-play').checked}}).catch(e=>{message('feedback',e.message,true);poll();}));
$('show-video').addEventListener('change',()=>command('settings',{settings:{showVideo:$('show-video').checked}}).catch(e=>{message('feedback',e.message,true);poll();}));
document.addEventListener('click',event=>{const target=event.target.closest('button[data-action]');if(target)busy(target,async()=>{if(target.dataset.action.startsWith('move-')){await moveTrack(target.dataset.id,target.dataset.action==='move-up'?-1:1);return;}await command(target.dataset.action,{id:target.dataset.id});message('feedback',target.dataset.action==='refund'?'Баллы возвращены':'Готово');});});
$('current-refund').addEventListener('click',()=>busy($('current-refund'),async()=>{await command('refund',{id:$('current-refund').dataset.id});message('feedback','Баллы возвращены');}));
$('copy').addEventListener('click',()=>busy($('copy'),async()=>{try{await navigator.clipboard.writeText(new URL(overlayUrl,location.href).href);message('copy-feedback','Ссылка скопирована. Вставьте её в источник «Браузер» OBS');}catch{$('overlay-url').value=new URL(overlayUrl,location.href).href;$('overlay-url').select();message('copy-feedback','Ссылка выделена — нажмите Ctrl+C');}},'copy-feedback'));
$('connect').addEventListener('click',()=>busy($('connect'),async()=>{
 try{await api('twitch/connect',{});notifyLog('Twitch: запрос подключения выполнен','info');}
 catch(error){notifyLog('Twitch: ошибка подключения — '+error.message,'error');throw error;}
 await poll();if(state)notifyTwitch(state.twitch,true);
}));
$('settings-form').addEventListener('submit',event=>{event.preventDefault();busy($('save-settings'),async()=>{await command('settings',{settings:{maxDuration:Number($('max-duration').value)*60,maxQueue:Number($('max-queue').value),allowSearch:$('allow-search').checked}});message('settings-feedback','Настройки сохранены');},'settings-feedback');});
$('refund-policy-form').addEventListener('submit',event=>{event.preventDefault();busy($('save-refund-policy'),async()=>{await command('settings',{settings:{autoRefund:$('auto-refund').checked}});message('refund-policy-feedback','Правило возврата сохранено');},'refund-policy-feedback');});
$('reward-form').addEventListener('submit',event=>{event.preventDefault();busy($('create-reward'),async()=>{await command('settings',{settings:{rewardTitle:$('reward-title').value.trim(),rewardCost:Number($('reward-cost').value)}});await api('twitch/reward',{});notifyLog('Награда Twitch создана','ok');message('reward-feedback','Награда создана. Зрители могут заказывать треки');rewardsLoaded=false;await poll();},'reward-feedback');});
async function loadRewards(){rewardsLoaded=true;try{const {rewards}=await api('twitch/rewards');const options=rewards.map(x=>{const option=document.createElement('option');option.value=x.id;option.textContent=x.title+' · '+x.cost+' баллов';return option;});const blank=document.createElement('option');blank.value='';blank.textContent='Выберите награду';$('reward-select').replaceChildren(blank,...options);$('reward-select').value=state.twitch.rewardId||'';$('reward-select-wrap').hidden=!rewards.length;}catch(error){message('reward-feedback',error.message,true);rewardsLoaded=false;rewardRetryAt=Date.now()+30000;}}
$('select-reward').addEventListener('click',()=>busy($('select-reward'),async()=>{if(!$('reward-select').value)throw Error('Выберите награду');await api('twitch/reward',{id:$('reward-select').value});notifyLog('Награда Twitch выбрана','ok');message('reward-feedback','Награда подключена');await poll();},'reward-feedback'));
$('connect-yandex').addEventListener('click',()=>busy($('connect-yandex'),async()=>{await api('yandex/connect',{});notifyLog('Яндекс Музыка: запрос подключения выполнен','info');await poll();},'yandex-feedback'));
for(const id of ['connect-vk','refresh-vk'])$(id).addEventListener('click',()=>busy($(id),async()=>{await api('vk/connect',{});notifyLog('VK: запрос подключения выполнен','info');vkQRStamp='';await poll();},'vk-feedback'));

function seekPreview(){if(pendingPreviewSeek!==null&&Number.isFinite(preview.duration)){const position=pendingPreviewSeek;pendingPreviewSeek=null;if(Math.abs(preview.currentTime-position)>.4)preview.currentTime=Math.max(0,Math.min(position,preview.duration));}}
async function previewTick(){
 if(previewBusy)return;previewBusy=true;
 const event=previewEvent||(previewOwner&&state?.current&&!preview.paused&&!preview.seeking&&preview.readyState>=3?{type:'progress',id:state.current.id,position:preview.currentTime,epoch:state.epoch}:null);
 try{const next=await api('preview-player',{player:previewPlayer,event});if(previewEvent===event)previewEvent=null;if(previewOwner!==next.owner)previewSync=true;previewOwner=next.owner;render(next);}
 catch{previewOwner=false;preview.muted=true;preview.pause();$('player-status').textContent='Нет связи с плеером. Переподключаемся…';}
 finally{previewBusy=false;}
}
preview.addEventListener('loadedmetadata',seekPreview);
preview.addEventListener('timeupdate',()=>{if(previewOwner&&state?.current?.id===preview.dataset.id)updateProgress();});
for(const type of ['ended','error'])preview.addEventListener(type,()=>{if(previewOwner&&state?.current?.id===preview.dataset.id&&preview.getAttribute('src')){previewEvent={type,id:state.current.id,epoch:state.epoch};previewTick();}});
$('enable-preview').addEventListener('click',()=>preview.play().then(()=>{$('enable-preview').hidden=true;}).catch(()=>message('feedback','Браузер не смог включить звук. Повторите запуск',true)));
addEventListener('pagehide',()=>{preview.pause();fetch('api/preview-player',{method:'POST',keepalive:true,credentials:'same-origin',headers:{'Content-Type':'application/json','X-Ankuzo-Music':'1'},body:JSON.stringify({player:previewPlayer,type:'release'})}).catch(()=>{});});

$('compact-cover').addEventListener('error',()=>{$('compact-cover').hidden=true;$('compact-mark').hidden=false;});
applySearchScope();
let pollTimer=0,previewTimer=0,progressTimer=0,pollFailures=0,pollEpoch=0;
async function pollLoop(){
 pollTimer=0;const epoch=pollEpoch;if(document.hidden)return;
 const ok=await poll();
 if(epoch!==pollEpoch)return;
 pollFailures=ok?0:Math.min(6,pollFailures+1);
 if(!document.hidden)pollTimer=setTimeout(pollLoop,Math.min(12000,1500*Math.pow(1.65,pollFailures)));
}
function kickPoll(){
 pollEpoch++;clearTimeout(pollTimer);pollTimer=0;
 if(!document.hidden)void pollLoop();
}
function previewLoop(){
 previewTimer=0;if(document.hidden)return;
 previewTick();previewTimer=setTimeout(previewLoop,750);
}
function progressLoop(){
 progressTimer=0;if(document.hidden)return;
 updateProgress();progressTimer=setTimeout(progressLoop,200);
}
document.addEventListener('visibilitychange',()=>{
 clearTimeout(pollTimer);clearTimeout(previewTimer);clearTimeout(progressTimer);pollTimer=previewTimer=progressTimer=0;pollEpoch++;
 if(document.hidden)return;
 pollFailures=0;void pollLoop();previewLoop();progressLoop();
});
addEventListener('online',()=>{if(document.hidden)return;pollFailures=0;kickPoll();});
addEventListener('message',event=>{
 if(event.origin!==location.origin||event.source!==window.parent)return;
 if(event.data?.type==='ankuzo:refresh'){pollFailures=0;kickPoll();}
 else if(event.data?.type==='ankuzo:music-twitch-action'&&event.data.action==='connect'){const button=$('connect');if(button&&!button.disabled)button.click();}
});
void pollLoop();previewLoop();progressLoop();

async function moveTrack(id,direction){const items=state.items.filter(x=>['ready','resolving'].includes(x.status));const index=items.findIndex(x=>x.id===id);if(index<0)return;const beforeId=direction<0?items[index-1]?.id:items[index+2]?.id||null;if(direction<0&&!beforeId)return;await command('move',{id,beforeId});message('feedback','Порядок очереди сохранён');}
$('queue').addEventListener('dragstart',event=>{const row=event.target.closest('li');if(!row||event.target.closest('button')){event.preventDefault();return;}dragging=row.dataset.id;event.dataTransfer.effectAllowed='move';event.dataTransfer.setData('text/plain',dragging);row.classList.add('dragging');});
$('queue').addEventListener('dragover',event=>{if(!dragging)return;event.preventDefault();event.dataTransfer.dropEffect='move';const row=event.target.closest('li');for(const li of $('queue').children)li.classList.toggle('drop-before',li===row&&li.dataset.id!==dragging);});
$('queue').addEventListener('drop',event=>{if(!dragging)return;event.preventDefault();const id=dragging;const beforeId=event.target.closest('li')?.dataset.id||null;dragging=null;lastRows='';if(beforeId!==id)command('move',{id,beforeId}).then(()=>message('feedback','Порядок очереди сохранён')).catch(e=>{message('feedback',e.message,true);poll();});});
$('queue').addEventListener('dragend',()=>{dragging=null;lastRows='';for(const li of $('queue').children)li.classList.remove('dragging','drop-before');if(state)render(state);});
function renderBackground(){const bg=state.background||{};$('bg-state').textContent=bg.enabled?(bg.title||'Подготовка…'):bg.total?'Выключена':'Не включена';$('bg-quick').hidden=!bg.total;$('bg-current-source').textContent=bg.title||'Яндекс Музыка';$('bg-toggle').textContent=bg.enabled?'Выключить фон':'Включить фон';$('bg-previous').disabled=!bg.enabled;$('bg-next').disabled=!bg.enabled;$('bg-wave').disabled=!state.yandex?.connected;$('bg-library-play').disabled=!state.yandex?.connected;$('bg-search').disabled=!state.yandex?.connected||$('bg-search').getAttribute('aria-busy')==='true';if(bg.error)message('bg-feedback',bg.error,true);if(!$('background-panel').hidden&&state.yandex?.connected&&!libraryLoaded&&Date.now()>=libraryRetryAt)loadLibrary();}
async function background(action,extra={}){render(await api('background',{action,...extra}));message('bg-feedback',action==='source'?'Готовим музыку. Заказы дождутся конца фонового трека.':'Готово');}
async function loadLibrary(){libraryLoaded=true;try{const data=await api('yandex/library');const likes=document.createElement('option');likes.value='likes';likes.textContent='Любимые треки'+(Number.isFinite(data.likesCount)?' · '+data.likesCount:'');const groups=[];for(const [group,label] of [['own','Мои плейлисты'],['saved','Сохранённые плейлисты']]){const el=document.createElement('optgroup');el.label=label;for(const item of data.playlists.filter(x=>x.group===group)){const option=document.createElement('option');option.value=item.key;option.textContent=item.title+' · '+item.count;el.append(option);}if(el.children.length)groups.push(el);}$('bg-library').replaceChildren(likes,...groups);}catch(e){libraryLoaded=false;libraryRetryAt=Date.now()+30000;message('bg-feedback',e.message,true);}}
$('bg-wave').addEventListener('click',()=>busy($('bg-wave'),()=>background('source',{kind:'wave'}),'bg-feedback'));
$('bg-library-play').addEventListener('click',()=>busy($('bg-library-play'),()=>background('source',$('bg-library').value==='likes'?{kind:'likes'}:{kind:'playlist',key:$('bg-library').value}),'bg-feedback'));
for(const [id,action] of [['bg-previous','previous'],['bg-next','next']])$(id).addEventListener('click',()=>busy($(id),()=>background(action),'bg-feedback'));
$('bg-toggle').addEventListener('click',()=>busy($('bg-toggle'),()=>background(state.background.enabled?'stop':'resume'),'bg-feedback'));
function searchScope(){return document.querySelector('input[name="bg-search-scope"]:checked')?.value==='playlist'?'playlist':'track';}
function trackCountLabel(value){if(!Number.isFinite(value))return 'Плейлист';const n=Math.max(0,Math.round(value)),mod10=n%10,mod100=n%100;return n+' '+(mod10===1&&mod100!==11?'трек':mod10>=2&&mod10<=4&&(mod100<12||mod100>14)?'трека':'треков');}
function renderSearchResults(data,scope){const items=scope==='playlist'?(data.playlists||[]):(data.tracks||[]);$('bg-results').replaceChildren(...items.map(item=>{const li=document.createElement('li'),copy=document.createElement('div'),title=document.createElement('strong'),meta=document.createElement('span'),play=document.createElement('button');title.textContent=item.title;meta.className='meta';copy.append(title,meta);play.type='button';play.textContent='Слушать';if(scope==='playlist'){meta.textContent=[trackCountLabel(item.count),item.owner].filter(Boolean).join(' · ');play.setAttribute('aria-label','Фоном плейлист: '+item.title);play.addEventListener('click',()=>busy(play,()=>background('source',{kind:'playlist',key:item.key}),'bg-feedback'));}else{meta.textContent=time(item.duration);play.setAttribute('aria-label','Фоном: '+item.title);play.addEventListener('click',()=>busy(play,()=>background('source',{kind:'track',key:item.trackId+':'+item.albumId}),'bg-feedback'));}li.append(copy,play);return li;}));return items.length;}
async function runSearch(){const query=$('bg-query').value.trim(),scope=searchScope();if(!query){message('bg-search-feedback','Введите запрос',true);$('bg-query').focus();return;}const serial=++searchSerial,button=$('bg-search');button.disabled=true;button.setAttribute('aria-busy','true');message('bg-search-feedback',scope==='playlist'?'Ищем плейлисты…':'Ищем треки…');try{const data=await api('yandex/search?q='+encodeURIComponent(query)+'&type='+scope);if(serial!==searchSerial)return;const count=renderSearchResults(data,scope);message('bg-search-feedback',count?searchScopes[scope].hint:searchScopes[scope].empty);}catch(error){if(serial===searchSerial){$('bg-results').replaceChildren();message('bg-search-feedback',error.message,true);}}finally{if(serial===searchSerial){button.removeAttribute('aria-busy');button.disabled=!state?.yandex?.connected;}}}
function applySearchScope(){const scope=searchScope(),ui=searchScopes[scope];$('bg-search-label').textContent=ui.label;$('bg-query').placeholder=ui.placeholder;$('bg-query').setAttribute('aria-label',ui.label);}
for(const input of document.querySelectorAll('input[name="bg-search-scope"]'))input.addEventListener('change',()=>{searchSerial++;const button=$('bg-search');button.removeAttribute('aria-busy');button.disabled=!state?.yandex?.connected;applySearchScope();$('bg-results').replaceChildren();message('bg-search-feedback','');if($('bg-query').value.trim())void runSearch();else $('bg-query').focus();});
$('bg-search-form').addEventListener('submit',event=>{event.preventDefault();void runSearch();});

}

// Mutates isolated fixtures only. Never point at production.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const qaHost=process.env.STUDIO_QA_HOST,qaKey=process.env.STUDIO_QA_KEY;
if(!qaHost||!qaKey)throw Error('Set STUDIO_QA_HOST and STUDIO_QA_KEY for an isolated fixture');
const http=require('http'),fs=require('fs'),assert=require('node:assert/strict');
const results=[];
(async()=>{
 const proxy=http.createServer((req,res)=>{
 const music=req.url.startsWith('/obs/music/')||req.url.startsWith('/obs/view/music/');
 const path=music?req.url:req.url.replace(/^\/obs(?=\/)/,'');
 const up=http.request({hostname:qaHost,port:music?17223:17222,path,method:req.method,headers:{...req.headers,host:'ankuzo.online',origin:'https://ankuzo.online',authorization:'Bearer '+qaKey}},r=>{if(path.startsWith('/api/obs-link')){let data='';r.on('data',x=>data+=x);r.on('end',()=>{const value=JSON.parse(data);if(value.url)value.url='http://127.0.0.1:18792'+new URL(value.url).pathname;delete r.headers['content-length'];res.writeHead(r.statusCode,r.headers);res.end(JSON.stringify(value));});}else{res.writeHead(r.statusCode,r.headers);r.pipe(res)}});
 up.on('error',()=>{res.writeHead(502);res.end('QA upstream unavailable')});req.pipe(up);res.on('close',()=>up.destroy());
 });await new Promise(r=>proxy.listen(18792,'127.0.0.1',r));
 const browser=await chromium.launch({headless:true,args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
 const ctx=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
 const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const base='http://127.0.0.1:18792/obs/';
 async function check(name,fn){try{await fn();results.push({name,passed:true})}catch(e){results.push({name,passed:false,error:e.message.slice(0,300)})}}
 await ctx.request.post(base+'api/control',{headers:{'X-Ankuzo-Control':'1'},data:{action:'settings',settings:{title:'Скоро запущу',timerLabel:'До начала эфира',finishedText:'Начинаем',minutes:5}}});await ctx.request.post(base+'api/control',{headers:{'X-Ankuzo-Control':'1'},data:{action:'reset'}});await page.goto(base+'#music');const frame=page.frameLocator('#studio-music-frame');await frame.locator('#play').waitFor();
 await check('music landing page keeps background setup and playback settings out of the work area',async()=>{assert.equal(await frame.locator('#background-panel').isVisible(),false);assert.equal(await frame.locator('#settings').isVisible(),false);assert.ok(await frame.locator('#bg-quick').isVisible());});
 await check('background and settings have direct sidebar destinations and retain the player',async()=>{
  const f=page.frames().find(f=>f.url().includes('music/?workspace=1'));await f.evaluate(()=>window.__musicRoutesRetained=91);
  await page.locator('[data-music-anchor="background-panel"]').click();assert.equal(await page.locator('#studio-title').innerText(),'Фоновая музыка');assert.ok(await frame.locator('#bg-search-form').isVisible());assert.equal(await frame.locator('#player-surface').isVisible(),false);assert.ok(await frame.locator('#bg-quick').isVisible());await page.screenshot({path:'/tmp/background-desktop.png',fullPage:true});
  await page.setViewportSize({width:390,height:844});await page.waitForTimeout(150);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await page.screenshot({path:'/tmp/background-mobile.png',fullPage:true});await page.setViewportSize({width:1440,height:1000});
  await page.locator('[data-music-anchor="settings"]').click();assert.equal(await page.locator('#studio-title').innerText(),'Настройки музыки');assert.ok(await frame.locator('#settings-form').isVisible());assert.ok(await frame.locator('#sources-heading').isVisible());assert.equal(await frame.locator('#background-panel').isVisible(),false);assert.equal(await f.evaluate(()=>window.__musicRoutesRetained),91);await page.screenshot({path:'/tmp/playback-desktop.png',fullPage:true});
  await page.setViewportSize({width:390,height:844});await page.waitForTimeout(150);await page.screenshot({path:'/tmp/playback-mobile.png',fullPage:true});await page.setViewportSize({width:1440,height:1000});
  await page.locator('[data-music-anchor="player-surface"]').click();assert.ok(await frame.locator('#player-surface').isVisible());assert.ok(await frame.locator('#bg-quick').isVisible());assert.equal(await f.evaluate(()=>window.__musicRoutesRetained),91);
 });
 await page.locator('[data-studio-view="music"]').click();
 await check('history is a real accessible table' ,async()=>{assert.equal(await frame.locator('#history').evaluate(e=>e.tagName),'TBODY');assert.equal(await frame.locator('table caption').count(),1);assert.ok(await frame.locator('#history tr').count()>0);});
 await check('rounded controls use the softened shape system',async()=>assert.ok(await frame.locator('#url').evaluate(e=>parseFloat(getComputedStyle(e).borderRadius)>=12)));
 await check('points have a separate workspace without recreating the player',async()=>{
  assert.equal(await page.locator('[data-studio-view="rewards"]').count(),1);const f=page.frames().find(f=>f.url().includes('music/?workspace=1'));await f.evaluate(()=>window.__pointsPlayerRetained=73);
  await page.locator('[data-studio-view="rewards"]').click();assert.equal(await page.locator('#studio-title').innerText(),'Баллы и награды');assert.ok(await frame.locator('#reward-form').isVisible());assert.equal(await frame.locator('#player-surface').isVisible(),false);assert.equal(await f.evaluate(()=>window.__pointsPlayerRetained),73);await page.screenshot({path:'/tmp/points-desktop.png',fullPage:true});await page.setViewportSize({width:390,height:844});await page.waitForTimeout(200);assert.ok(await frame.locator('body').evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await page.screenshot({path:'/tmp/points-mobile.png',fullPage:true});await page.setViewportSize({width:1440,height:1000});
  const axe=fs.readFileSync('/tmp/studio-axe.js','utf8');await f.evaluate(axe);const violations=await f.evaluate(async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}});return r.violations.filter(v=>['serious','critical'].includes(v.impact)).map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))});assert.deepEqual(violations,[]);
  await frame.locator('#auto-refund').uncheck();await frame.locator('#save-refund-policy').click();await frame.locator('#refund-policy-feedback').filter({hasText:'сохранено'}).waitFor();assert.equal(await frame.locator('body').evaluate(async()=>{const r=await fetch('api/state');return (await r.json()).settings.autoRefund}),false);
  await page.locator('[data-studio-view="music"]').click();assert.equal(await frame.locator('#reward-form').isVisible(),false);assert.ok(await frame.locator('#player-surface').isVisible());assert.equal(await f.evaluate(()=>window.__pointsPlayerRetained),73);
 });
 await page.locator('[data-studio-view="music"]').click();
 await check('history buttons remain associated with the actual order',async()=>{assert.equal(await frame.locator('#history tr').count(),4);assert.equal(await frame.locator('#history button[data-action=refund]').count(),0);});
 await check('music audio can play and pause' ,async()=>{await frame.locator('#play').click();await frame.locator('#preview-video').evaluate(v=>new Promise((resolve,reject)=>{const t=setTimeout(()=>reject(Error('audio did not start')),12000);const tick=()=>{if(!v.paused&&v.readyState>=3){clearTimeout(t);resolve()}else setTimeout(tick,100)};tick()}));await frame.locator('#play[aria-label="Пауза"]').click();});
 await check('OBS volume percentage changes while dragging',async()=>{await frame.locator('#volume').evaluate(el=>{el.value='37';el.dispatchEvent(new Event('input',{bubbles:true}))});await page.waitForTimeout(1700);assert.equal(await frame.locator('#obs-volume-value').innerText(),'37%');await frame.locator('#volume').dispatchEvent('change');});
 await check('seek reports the dragged time accessibly',async()=>{await frame.locator('#seek').evaluate(el=>{el.value='60';el.dispatchEvent(new Event('input',{bubbles:true}))});await page.waitForTimeout(1700);assert.match(await frame.locator('#seek').getAttribute('aria-valuetext')||'',/1:00/);assert.equal(await frame.locator('#elapsed').innerText(),'1:00');await frame.locator('#seek').dispatchEvent('change');});
 await check('music keeps the same frame when changing sections',async()=>{const f=page.frames().find(f=>f.url().includes('workspace=1'));await f.evaluate(()=>window.__qaRetained=42);await page.locator('[data-studio-view="scenes"]').click();await page.locator('[data-studio-view="music"]').click();assert.equal(await f.evaluate(()=>window.__qaRetained),42);});
 await check('long track titles stay above the transport',async()=>{
 const fit=await frame.locator('body').evaluate(()=>{const t=document.querySelector('#compact-title');const old=t.textContent;t.textContent='Очень длинное название композиции с участием нескольких исполнителей '.repeat(3);const okay=t.getBoundingClientRect().bottom<document.querySelector('.transport').getBoundingClientRect().top;t.textContent=old;return okay});assert.ok(fit);
 });
 await page.setViewportSize({width:390,height:844});await page.waitForTimeout(250);
 await check('account and sources are accessible on mobile',async()=>{const menu=page.locator('#studio-more');assert.ok(await menu.isVisible());await menu.locator('summary').click();assert.ok(await menu.locator('a[href="/obs/auth/account"]').isVisible());await page.keyboard.press('Escape');assert.equal(await menu.getAttribute('open'),null);});
 await check('phone and embedded music do not overflow',async()=>{assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.ok(await frame.locator('body').evaluate(()=>document.documentElement.scrollWidth<=innerWidth));});
 await check('phone transport does not overlap album artwork',async()=>assert.ok(await frame.locator('body').evaluate(()=>document.querySelector('.transport').getBoundingClientRect().top>=document.querySelector('#compact-cover').getBoundingClientRect().bottom+8)));
 await check('expanded music settings fit phone',async()=>{assert.ok(await frame.locator('body').evaluate(()=>document.documentElement.scrollWidth<=innerWidth));});
 await page.setViewportSize({width:1440,height:1000});await page.evaluate(()=>{document.activeElement?.blur();scrollTo(0,0)});await page.waitForTimeout(200);await page.screenshot({path:'/tmp/studio-music-desktop.png',fullPage:true});await frame.locator('#history-details').scrollIntoViewIfNeeded();await page.screenshot({path:'/tmp/history-desktop.png'});await page.evaluate(()=>scrollTo(0,0));await page.setViewportSize({width:390,height:844});await page.evaluate(()=>{document.activeElement?.blur();scrollTo(0,0)});await page.waitForTimeout(200);await page.screenshot({path:'/tmp/studio-music-mobile.png',fullPage:true});
 await page.locator('[data-studio-view="scenes"]').click();await page.locator('#copy-url:enabled').waitFor();await page.evaluate(()=>{document.activeElement?.blur();scrollTo(0,0)});await page.waitForTimeout(200);await page.screenshot({path:'/tmp/studio-scenes-mobile.png',fullPage:true});await page.setViewportSize({width:1440,height:1000});await page.evaluate(()=>{document.activeElement?.blur();scrollTo(0,0)});await page.waitForTimeout(200);await page.screenshot({path:'/tmp/studio-scenes-desktop.png',fullPage:true});

 await check('no serious or critical accessibility violations',async()=>{
  const axe=fs.readFileSync('/tmp/studio-axe.js','utf8');
  for(const f of [page.mainFrame(),page.frames().find(f=>f.url().includes('music/?workspace=1'))]){
   await f.evaluate(axe);const scan=await f.evaluate(async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}});return r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary})).slice(0,4)}))});
   if(scan.length)console.log('A11Y',JSON.stringify(scan));assert.deepEqual(scan.filter(v=>['serious','critical'].includes(v.impact)),[]);
  }
 });
 await check('tablet and narrow phone layouts fit without horizontal scrolling',async()=>{
  for(const width of [320,768,1024,1920]){await page.setViewportSize({width,height:1000});await page.waitForTimeout(150);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'outer '+width);await page.locator('[data-studio-view="music"]').click();assert.ok(await frame.locator('body').evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'music '+width);}
  await page.setViewportSize({width:1440,height:1000});await page.locator('[data-studio-view="scenes"]').click();
 });
 await check('scene settings, timer and preview remain synchronized',async()=>{
  await page.locator('#title').fill('Проверка студии');await page.locator('#minutes').fill('1.5');await page.locator('#settings-form button[type="submit"]').click();await page.locator('#reset-timer').click();
  await page.waitForFunction(()=>document.querySelector('#control-time').textContent==='01:30');
  await page.locator('#toggle-timer').click();await page.waitForTimeout(1300);assert.notEqual(await page.locator('#control-time').innerText(),'01:30');await page.locator('#toggle-timer').click();
  await page.locator('[data-scene-view="break"]').click();await page.waitForTimeout(700);await page.locator('[data-scene-view="starting"]').click();await page.waitForTimeout(700);assert.equal(await page.locator('#title').inputValue(),'Проверка студии');
 });
 await check('alerts and speech tools open without script errors',async()=>{
  await page.locator('[data-studio-view="alerts"]').click();const alerts=page.frameLocator('#studio-alerts-frame');await alerts.locator('#alert-kind').waitFor();
  for(const kind of ['follow','subscription','donation']){await alerts.locator('#alert-kind').selectOption(kind);await page.waitForTimeout(250)}await page.screenshot({path:'/tmp/studio-alerts-desktop.png',fullPage:true});await page.setViewportSize({width:390,height:844});await page.waitForTimeout(200);await page.screenshot({path:'/tmp/studio-alerts-mobile.png',fullPage:true});await page.setViewportSize({width:1440,height:1000});
  await page.locator('[data-studio-view="speech"]').click();assert.ok(await page.locator('#speech-start').isVisible());await page.screenshot({path:'/tmp/studio-speech-desktop.png',fullPage:true});await page.setViewportSize({width:390,height:844});await page.waitForTimeout(200);await page.screenshot({path:'/tmp/studio-speech-mobile.png',fullPage:true});await page.setViewportSize({width:1440,height:1000});
 });
 await check('OBS playback takes priority and a second OBS source stays silent',async()=>{
  await page.locator('[data-studio-view="music"]').click();const state=await page.evaluate(async()=>{const r=await fetch('/obs/music/api/state');return r.json()});
  const overlay=await ctx.newPage();await overlay.goto('http://127.0.0.1:18792'+new URL(state.overlayUrl).pathname);await overlay.locator('#video').waitFor({state:'attached'});
  if(await frame.locator('#play').getAttribute('aria-label')!=='Пауза')await frame.locator('#play').click();
  await overlay.waitForFunction(()=>{const v=document.querySelector('#video');return !v.paused&&v.readyState>=3&&v.currentTime>0},null,{timeout:12000});
  const second=await ctx.newPage();await second.goto('http://127.0.0.1:18792'+new URL(state.overlayUrl).pathname);await second.waitForTimeout(1400);assert.equal(await second.locator('#dock').isHidden(),true);await second.close();await overlay.close();await frame.locator('#play[aria-label="Пауза"]').click();
 });
 const broken=await ctx.newPage();await broken.route('**/obs/music/?workspace=1',r=>r.fulfill({status:503,contentType:'text/html',body:'Service unavailable'}));await broken.goto(base+'#music');await broken.waitForTimeout(1800);
 await check('failed embedded tool offers a working retry',async()=>{const retry=broken.locator('#studio-music-retry');assert.ok(await retry.isVisible());await broken.unroute('**/obs/music/?workspace=1');await retry.click();await broken.frameLocator('#studio-music-frame').locator('#play').waitFor({timeout:8000});});await broken.close();
 await check('no uncaught browser errors',async()=>assert.deepEqual(errors,[]));
 console.log(JSON.stringify({checks:results,errors},null,2));fs.writeFileSync('/tmp/studio-check.json',JSON.stringify(results,null,2));await browser.close();proxy.close();
 process.exitCode=results.some(x=>!x.passed)?1:0;
})().catch(e=>{console.error(e);process.exit(1)});

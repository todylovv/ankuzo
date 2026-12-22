import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {basename,join} from 'node:path';
import {Yandex} from '../lib/yandex.mjs';
import {createApp} from '../server.mjs';

test('Yandex search passes the selected scope and rejects unknown scopes',async()=>{
 const directory=mkdtempSync(join(tmpdir(),'ankuzo-yandex-'));
 const calls=[];
 const yandex=new Yandex({directory,run:async(python,args,options)=>{calls.push({python,args,options});return {stdout:JSON.stringify({ok:true,scope:args[4],tracks:[],playlists:[]})};}});
 try{
  await yandex.search('mix','playlist');
  assert.equal(calls.length,1);
  assert.equal(calls[0].options.env.PYTHONIOENCODING,'utf-8');
  assert.equal(basename(calls[0].args[0]),'yandex_library.py');
  assert.equal(calls[0].args[1],'search');
  assert.equal(calls[0].args[2],directory);
  assert.equal(calls[0].args[3],'mix');
  assert.equal(calls[0].args[4],'playlist');
  await yandex.search('track');
  assert.equal(calls[1].args[4],'track');
  await assert.rejects(()=>yandex.search('mix','album'),/тип поиска/);
  assert.equal(calls.length,2);
 }finally{rmSync(directory,{recursive:true,force:true});}
});

test('admin search endpoint returns tracks or playlists and validates the scope',async()=>{
 const directory=mkdtempSync(join(tmpdir(),'ankuzo-search-http-'));
 const calls=[];
 const yandex=new Yandex({directory,run:async(python,args)=>{
  calls.push(args);
  const payload=args[4]==='playlist'
   ?{ok:true,scope:'playlist',playlists:[{key:'42:7',title:'Night mix',count:12,owner:'ankuzo'}]}
   :{ok:true,scope:'track',tracks:[{trackId:'1',albumId:'2',url:'https://music.yandex.ru/album/2/track/1',title:'Artist — Track',duration:120}]};
  return {stdout:JSON.stringify(payload)};
 }});
 const app=createApp({directory,adminKey:'test-admin-key',origin:'http://localhost',startWorkers:false,yandex});
 await new Promise(resolve=>app.server.listen(0,'127.0.0.1',resolve));
 const base='http://127.0.0.1:'+app.server.address().port;
 const admin={Authorization:'Bearer test-admin-key'};
 try{
  const tracks=await fetch(base+'/api/yandex/search?q=track',{headers:admin});
  assert.equal(tracks.status,200);
  assert.deepEqual(await tracks.json(),{ok:true,scope:'track',tracks:[{trackId:'1',albumId:'2',url:'https://music.yandex.ru/album/2/track/1',title:'Artist — Track',duration:120}]});
  assert.equal(calls.at(-1)[4],'track');

  const playlists=await fetch(base+'/api/yandex/search?q=night&type=playlist',{headers:admin});
  assert.equal(playlists.status,200);
  assert.deepEqual(await playlists.json(),{ok:true,scope:'playlist',playlists:[{key:'42:7',title:'Night mix',count:12,owner:'ankuzo'}]});
  assert.equal(calls.at(-1)[4],'playlist');

  const countBeforeInvalid=calls.length;
  for(const query of ['?q=night&type=album','?q=','?q='+'x'.repeat(121)]){
   const bad=await fetch(base+'/api/yandex/search'+query,{headers:admin});
   assert.equal(bad.status,400);
  }
  assert.equal(calls.length,countBeforeInvalid);

  const viewer=await fetch(base+'/view/'+app.viewerToken+'/api/yandex/search?q=night&type=playlist');
  assert.equal(viewer.status,403);
 }finally{app.close();await new Promise(resolve=>app.server.close(resolve));rmSync(directory,{recursive:true,force:true});}
});

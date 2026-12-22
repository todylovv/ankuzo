import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdirSync,mkdtempSync,rmSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

function pythonCommand(){
 for(const candidate of [process.env.PYTHON,process.platform==='win32'?'python':'python3','python','python3'].filter(Boolean)){
  const probe=spawnSync(candidate,['--version'],{encoding:'utf8'});
  if(probe.status===0)return candidate;
 }
 return null;
}
const python=pythonCommand();
const script=resolve(fileURLToPath(new URL('../lib/yandex_library.py',import.meta.url)));

const stub=`
class Result:
    def __init__(self, results): self.results=results
class Search:
    def __init__(self, playlists=None, tracks=None):
        self.playlists=Result(playlists) if playlists is not None else None
        self.tracks=Result(tracks) if tracks is not None else None
class Obj:
    def __init__(self, **values): self.__dict__.update(values)
class Client:
    def __init__(self, token=None): self.token=token
    def init(self): return self
    def search(self, query, type_='all', **kwargs):
        if query=='broken': raise RuntimeError('provider secret https://private.example/url')
        assert query=='night'
        if type_=='playlist':
            return Search(playlists=[
                Obj(owner=Obj(uid=42, display_name='ankuzo'), kind=7, title='Night mix', track_count=12, visibility='public'),
                Obj(owner=Obj(uid=42, display_name='ankuzo'), kind=7, title='Duplicate', track_count=1, visibility='public'),
                Obj(owner=Obj(uid=42, display_name='ankuzo'), kind=8, title='Private', track_count=2, visibility='private'),
                Obj(owner=None, uid=77, kind=3, title='Archive', track_count=None, visibility='public'),
                Obj(owner=Obj(uid=None, name='Fallback Owner'), uid=88, kind=4, title='Owner fallback', track_count=1, visibility='public'),
            ])
        assert type_=='track'
        assert kwargs.get('timeout')==20
        return Search(tracks=[Obj(id='123:456', title='Track title', duration_ms=120000, artists=[Obj(name='Artist')], albums=[Obj(id=456)])])
`;

test('Yandex Python bridge searches playlists safely and keeps track scope compatible',{skip:!python},()=>{
 const directory=mkdtempSync(join(tmpdir(),'ankuzo-yandex-bridge-'));
 const stubs=mkdtempSync(join(tmpdir(),'ankuzo-yandex-stub-'));
 try{
  writeFileSync(join(directory,'yandex-auth.json'),JSON.stringify({access_token:'stub-token'}));
  mkdirSync(join(stubs,'yandex_music'));
  writeFileSync(join(stubs,'yandex_music','__init__.py'),stub);
  const run=(...args)=>spawnSync(python,[script,...args],{encoding:'utf8',env:{...process.env,PYTHONPATH:stubs,PYTHONIOENCODING:'utf-8'}});

  const playlists=run('search',directory,'night','playlist');
  assert.equal(playlists.status,0,playlists.stderr);
  assert.deepEqual(JSON.parse(playlists.stdout),{
   ok:true,scope:'playlist',playlists:[
    {key:'42:7',title:'Night mix',count:12,owner:'ankuzo'},
    {key:'77:3',title:'Archive',count:null,owner:''},
    {key:'88:4',title:'Owner fallback',count:1,owner:'Fallback Owner'},
   ]
  });

  const tracks=run('search',directory,'night');
  assert.equal(tracks.status,0,tracks.stderr);
  assert.deepEqual(JSON.parse(tracks.stdout),{
   ok:true,scope:'track',tracks:[
    {trackId:'123',albumId:'456',url:'https://music.yandex.ru/album/456/track/123',title:'Artist — Track title',duration:120}
   ]
  });

  const invalid=run('search',directory,'night','album');
  assert.equal(invalid.status,1);
  assert.equal(JSON.parse(invalid.stdout).ok,false);

  const broken=run('search',directory,'broken','playlist');
  assert.equal(broken.status,1);
  const failure=JSON.parse(broken.stdout);
  assert.equal(failure.ok,false);
  assert.ok(!broken.stdout.includes('private.example'));
  assert.ok(!broken.stdout.includes('provider secret'));
 }finally{
  rmSync(directory,{recursive:true,force:true});
  rmSync(stubs,{recursive:true,force:true});
 }
});

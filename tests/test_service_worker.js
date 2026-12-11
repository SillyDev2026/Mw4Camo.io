'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'..','service-worker.js'),'utf8');
const handlers={};const writes=[];
const scope='https://example.test/project/';
let failCache=false,failNetwork=false;const cache={addAll:async()=>{},put:async(req)=>{writes.push(req.url);},match:async()=>{if(failCache)throw Error("cache unavailable");return fallback;}};
const self={location:{origin:'https://example.test'},registration:{scope},addEventListener:(key,fn)=>handlers[key]=fn,skipWaiting:async()=>{},clients:{claim:async()=>{}}};
let fallback=null;const caches={open:async()=>cache,keys:async()=>[],delete:async()=>true,match:async()=>fallback};
const result={ok:true,type:'basic',clone(){return this;}};
let network=0,networkResult=result;const fetchOptions=[];
vm.runInNewContext(source,{self,caches,URL,Set,fetch:async(req,opts)=>{network++;fetchOptions.push(opts);if(failNetwork)throw Error("network unavailable");return networkResult;},Response:{error:()=>({offline:true})}});
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const version=html.match(/No login required · v(\d+\.\d+\.\d+)/)[1];
assert.ok(source.includes('mw4camo-v'+version+'-offline'));
assert.ok(source.includes("{cache:'reload'}"));
assert.match(source,/ui-v10\.css/);
function request(url,{mode='same-origin',method='GET'}={}){
  let response;const tasks=[];
  const event={request:{url,mode,method},respondWith:p=>response=p,waitUntil:p=>tasks.push(Promise.resolve(p))};
  handlers.fetch(event);return {response,tasks};
}
(async()=>{
  let x=request('https://unrelated.test/file.js');assert.equal(x.response,undefined);
  x=request(scope+'unknown.json');assert.equal(x.response,undefined);
  x=request(scope+'app.js',{method:'POST'});assert.equal(x.response,undefined);
  x=request(scope+'data/patches.json?_fresh=999');assert.ok(x.response);await x.response;assert.equal(writes.length,0,'live snapshot is never cached');
  x=request(scope+'app.js');await x.response;await Promise.all(x.tasks);assert.equal(writes.length,1,'known shell script may be cached');
  x=request(scope+'app.js?cachebust=1');assert.equal(x.response,undefined,'arbitrary query URLs do not expand cache');
  x=request(scope+'?share=MW4C2-EXAMPLE',{mode:'navigate'});assert.ok(x.response,'offline share link navigation remains intercepted');await x.response;await Promise.all(x.tasks);
  assert.equal(writes.length,1,'share URL never creates a new cache entry');
  assert.equal(network,3);
  assert.equal(fetchOptions[1].cache,'no-cache');
  const cached={cached:true};fallback=cached;networkResult={ok:false,status:503};x=request(scope+'app.js');assert.equal(await x.response,cached);networkResult={ok:false,status:404};x=request(scope+'app.js');assert.equal(await x.response,networkResult);x=request(scope+'app.js?_fresh=1');networkResult={ok:false,status:503};assert.notEqual(await x.response,cached,'fresh source never falls back');
  failNetwork=true;x=request(scope+'app.js');assert.equal(await x.response,cached);failCache=true;x=request(scope+'app.js');assert.equal((await x.response).offline,true);failNetwork=false;networkResult={ok:false,status:503};x=request(scope+'app.js');assert.equal(await x.response,networkResult);
  console.log('Service worker verified: bounded caching, same-origin guard, fresh publisher bypass and offline share navigation.');
})().catch(e=>{console.error(e);process.exitCode=1;});

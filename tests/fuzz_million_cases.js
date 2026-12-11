'use strict';
{
let rng=(seed^Math.imul(phase,0x9e3779b9))>>>0;if(!rng)rng=1;
function rand(){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return rng>>>0;}
const pick=a=>a[rand()%a.length],num=n=>rand()%n,word=()=>rand().toString(36);
const weird=()=>pick([null,false,42,[],{},["Multiplayer"],"\u0000","__proto__","constructor","<img src=x onerror=alert(1)>","😀"+word()," "+word()+" "]);
const rejects=f=>{try{f();return false;}catch{return true;}};
const check=(ok,m)=>{if(!ok)throw Error(m);};
const share=window.MW4_SHARE,guard=window.MW4_FEED_GUARD;
const base={game:"bo6",mode:"Multiplayer",name:"XM4",done:[],custom:[]};
const roster=[];for(const g of GAMES){if(g[0]==="mw4")continue;for(const mode of Object.keys(g[2]))for(const name of (SEEDS[g[0]]?.[mode]||"").split("|").filter(Boolean)){const groups=camoGroups(g[0],mode,name,g[2][mode]);roster.push({game:g[0],mode,name,groups,ids:trackIds(groups)});}}
const guns=WEAPONS.filter(w=>gunSpec(w).types.length);
const fixtures=guns.map(w=>({w,slots:gunSpec(w).types.map(type=>[type,namedOptions(w,type)]).filter(([,a])=>a.length),apex:apexOptions(w)}));
const patch={id:"base",date:"2024-02-29",game:"MW4",title:"QA",source:"https://www.callofduty.com/patchnotes/qa",sections:[{title:"Weapons",points:["QA"]}]};
const goals=["Balanced","Fast TTK","Low Recoil","Long Range","Aggressive","Quickscope","Max Speed","Speed + Control"];
function checksum(s){let h=2166136261;for(let j=0;j<s.length;j++){h^=s.charCodeAt(j);h=Math.imul(h,16777619);}return (h>>>0).toString(16).padStart(8,"0").toUpperCase();}
function rawCode(fields,legacy=false){const payload=JSON.stringify(fields),bytes=new TextEncoder().encode(payload);return (legacy?"MW4C1":"MW4C2")+"-"+checksum(payload)+"-"+btoa(String.fromCharCode(...bytes)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");}
const stats=Object.create(null);let sample=null;const start=Date.now();
function count(k){stats[k]=(stats[k]??0)+1;}
for(let i=0;i<N;i++){
 const replay=rng;sample=null;
 try{
 if(phase===1){
  const r=pick(roster),a={game:r.game,mode:r.mode,name:"QA "+word(),done:[word(),"Gold","Gold"],custom:[" "+word()+" "]},b={...a,name:a.name.toUpperCase(),done:["Diamond"],favorite:true},caseId=num(9);
  sample={caseId,a,b};count(caseId);
  if(caseId<3){const n=normalize({version:1,records:[a,b]}),m=normalize(JSON.parse(JSON.stringify(n)));check(n.records.length===1&&m.records.length===1&&JSON.stringify(n)===JSON.stringify(m),"backup canonical round trip");check(n.records[0].done.length===3&&n.records[0].favorite===true,"merge loses progress");}
  else if(caseId===3){check(rejects(()=>normalize({version:1,records:[{...a,mode:[a.mode]}]})),"array mode accepted");}
  else if(caseId===4){check(rejects(()=>normalize({version:1,records:[{...a,game:[a.game]}]})),"array game accepted");}
  else if(caseId===5){check(rejects(()=>normalize({version:1,records:[{...a,lab:{level:100,maxLevel:num(99)+1}}]})),"invalid levels accepted");}
  else if(caseId===6){const x=weird();sample.x=x;const valid=typeof x==="string"&&x.trim().length>0&&x.length<=100;check(rejects(()=>normalize({version:1,records:[{...a,name:x}]}))!==valid,"invalid name classification");}
  else if(caseId===7){const n=normalize({version:1,records:[{...a,done:[null,1,"", " Gold ","Gold",{},[]]}]});check(n.records[0].done.length===1&&n.records[0].done[0]==="Gold","dirty camo normalization");}
  else{const n=normalize({version:1,records:[{...a,lab:{builds:[{name:"QA",attachments:["X","X"]},{name:"qa",attachments:["Y"]}]}}]});check(n.records[0].lab.builds.length===1&&n.records[0].lab.builds[0].attachments.length===1,"lab dedupe");}
 }
 if(phase===2){
  const {w,slots,apex}=pick(fixtures),mode=pick(["MW4","Warzone","DMZ"]),goal=pick(goals),chosen=apex.length&&num(3)===0?pick(apex):null,entries=[];
  for(const [slot,options] of slots)if(entries.length<5&&num(3)===0&&!chosen?.blocked?.includes(slot))entries.push([slot,pick(options).name]);
  const input={weapon:w.id,mode,goal,apex:!!chosen,apexName:chosen?.name??"",slots:Object.fromEntries(entries)},caseId=num(8);
  sample={caseId,input};count(caseId);
  if(caseId<3){const code=share.encode(input),decoded=share.decode(code);check(share.encode(decoded)===code&&decoded.weapon===w.id&&decoded.mode===mode&&decoded.goal===goal&&decoded.apexName===input.apexName,"share round trip");check(share.encode({...input,slots:Object.fromEntries(entries.slice().reverse())})===code,"canonical ordering");}
  else if(caseId===3){const key=pick(["weapon","mode","goal"]);check(rejects(()=>share.normalize({...input,[key]:[input[key]]})),"coerced field "+key);}
  else if(caseId===4){const fields=[w.id,mode,goal,input.apexName,entries];const k=num(3);fields[k]=[fields[k]];check(rejects(()=>share.decode(rawCode(fields))),"checksummed malformed identity accepted");}
  else if(caseId===5){const code=share.encode(input);const j=6+num(8);const mutated=code.slice(0,j)+(code[j]==="0"?"1":"0")+code.slice(j+1);check(rejects(()=>share.decode(mutated)),"checksum corruption accepted");}
  else if(caseId===6){const fields=[w.id,mode,goal,input.apexName,[[pick(["__proto__","constructor","Unknown"]),"QA "+word()]]];check(rejects(()=>share.decode(rawCode(fields))),"unknown slot accepted");}
  else{const old=rawCode([w.id,mode,goal,0,entries.filter(([slot])=>gunSpec(w).types.includes(slot))],true);check(share.decode(old).weapon===w.id,"legacy code broken");}
 }
 if(phase===3){
  const r=pick(roster);if(!r.ids.length){check(effectiveCamos([],r.groups).length===0,"empty progression");count("empty");continue;}
  const ids=r.ids,g=r.groups,steps=2+num(5);let done=[],custom="QA custom "+word();const actions=[];sample={game:r.game,mode:r.mode,name:r.name,actions};
  for(let j=0;j<steps;j++){const id=num(7)===0?custom:pick(ids),checked=num(2)===1;actions.push({id,checked});const before=new Set(effectiveCamos(done,g));done=toggleCamo(done,g,id,checked);const after=new Set(effectiveCamos(done,g));check(after.has(id)===checked,"toggle did not match requested state");check(done.length===new Set(done).size,"duplicate progression");check([...after].every(x=>ids.includes(x)||x===custom),"unknown camo introduced");check(checked?[...before].every(x=>after.has(x)):[...after].every(x=>before.has(x)),"non-monotonic toggle");const stable=effectiveCamos([...after],g);check(stable.length===after.size&&stable.every(x=>after.has(x)),"progression closure not idempotent");}
  count("sequence");
 }
 if(phase===4){
  const {w,slots,apex}=pick(fixtures),caseId=num(6);sample={caseId,weapon:w.id};count(caseId);
  if(caseId===0&&slots.length){const [slot,opts]=pick(slots),item=pick(opts),b=share.normalize({weapon:w.id,apex:false,slots:{[slot]:item.name.toUpperCase()}});check(b.slots[slot]===item.name,"attachment canonicalization");}
  else if(caseId===1){const slot=pick(gunSpec(w).types);check(rejects(()=>share.normalize({weapon:w.id,apex:false,slots:{[slot]:"QA unknown "+word()}})),"invented attachment accepted");}
  else if(caseId===2&&apex.length){const a=pick(apex),blocked=slots.filter(([slot])=>a.blocked?.includes(slot));if(blocked.length){const [slot,opts]=pick(blocked);check(rejects(()=>share.normalize({weapon:w.id,apex:true,apexName:a.name,slots:{[slot]:pick(opts).name}})),"blocked Apex slot accepted");}else check(share.normalize({weapon:w.id,apex:true,apexName:a.name,slots:{}}).apexName===a.name,"valid Apex rejected");}
  else if(caseId===3){const mode=pick(["Multiplayer","Zombies","Warzone"]),config=pick(["Standard","Gunfighter"]),n=num(12),lines=Array.from({length:n},(_,j)=>"Slot "+j+": QA "+word()+" "+j);const limit=mode==="Multiplayer"?(config==="Gunfighter"?8:5):null,ok=config!=="Gunfighter"||mode==="Multiplayer";check(rejects(()=>validateBuildDraft("bo6",mode,lines,config))!== (ok&&(limit===null||n<=limit)),"configuration boundary");}
  else if(caseId===4){const r=pick(roster),catalog=sourceCatalog(r.game,r.mode,r.name),slot=pick(["Optic","Muzzle","Stock"]),name="QA "+word(),p=attachmentCatalog(r.game,r.mode,r.name,[{slot,name}]);check(p.some(x=>x.slot===slot&&x.options.some(y=>y.name===name))&&!catalog.some(x=>x.options.some(y=>y.name===name)),"personal option polluted source");}
  else{const value=word();check(rejects(()=>validateBuildDraft("bo6","Multiplayer",["Optic: "+value," OPTIC : "+word()],"Standard")),"duplicate slot accepted");}
 }
 if(phase===5){
  const caseId=num(5),value=word();sample={caseId,value};count(caseId);
  state.mode="MW4";state.completed={};state.favorites=[];failStorage=false;locked=false;dirty=false;lastRaw="old";stored="old";
  if(caseId===0){state.completed={["qa|gold"]:true};check(universalSave()&&stored===lastRaw&&!dirty&&!locked,"valid save");}
  else if(caseId===1){stored="other-"+value;check(!universalSave()&&locked&&dirty&&stored==="other-"+value,"stale writer overwritten");check(!universalSave()&&stored==="other-"+value,"locked writer overwritten");}
  else if(caseId===2){failStorage=true;check(!universalSave()&&dirty&&stored==="old","quota failure");failStorage=false;check(universalSave()&&!dirty,"retry failed");}
  else if(caseId===3){const table={value},next=word();failStorage=true;check(!commitValue(table,"value",next)&&table.value===value,"rollback lost original");failStorage=false;check(commitValue(table,"value",next)&&table.value===next,"commit retry");}
  else{const w=pick(WEAPONS),c=pick(CAMOS);undo=null;changeCamoProgress(w,c.id,true);check(!!undo&&has(w,c.id),"camo transaction");failStorage=true;check(undo()===false&&has(w,c.id),"undo failure lost progress");failStorage=false;check(undo()===true&&!has(w,c.id),"undo retry");}
 }
 if(phase===6){
  const caseId=num(10),r={...patch,id:"QA-"+word()};sample={caseId,r};count(caseId);
  if(caseId===0){check(guard.patchArchive([r]),"valid patch rejected");}
  else if(caseId===1){check(!guard.patchArchive([{...r,date:pick(["2026-02-29","2024-04-31","2026-01-00","2026-13-01"])}]),"invalid calendar date");}
  else if(caseId===2){check(!guard.patchArchive([{...r,source:pick(["http://www.callofduty.com/patchnotes/a","https://www.callofduty.com.evil.test/patchnotes","https://evil.test/patchnotes","javascript:alert(1)"])}]),"untrusted source");}
  else if(caseId===3){check(!guard.patchArchive([r,r]),"duplicate patch accepted");}
  else if(caseId===4){check(!guard.preservesArchive([patch],pick([[null],[{}],[{id:1}],[patch,patch]])),"malformed archive accepted");}
  else if(caseId===5){check(!guard.preservesArchive([patch,r],[r]),"archive truncation accepted");}
  else if(caseId===6){check(guard.preservesArchive([patch],[r,patch]),"archive extension rejected");}
  else if(caseId===7){const n=num(3),s={lastCheckedAt:"2024-02-29T08:00:00Z",lastSuccessfulAt:n===0?"2024-02-29T07:00:00Z":"2024-03-01T07:00:00Z",patchCount:n===2?2:1};check(guard.status(s,[r])===(n===0),"bad feed status");}
  else if(caseId===8){const point=weird();check(guard.patchArchive([{...r,sections:[{title:"QA",points:[point]}]}])===(typeof point==="string"),"malformed point");}
  else{check(!guard.patchArchive(pick([null,{},[],[null],[{...r,sections:null}]])),"invalid archive structure");}
 }
 }catch(e){throw Error(JSON.stringify({phase,seed,iteration:i,replayState:replay,sample,error:e.message}));}
}
console.log(JSON.stringify({phase,seed,passed:N,cases:stats,elapsedMs:Date.now()-start}));
}

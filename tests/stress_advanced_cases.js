'use strict';
{
let completed=0,suites=0;
function test(name,fn){const start=Date.now();for(let i=0;i<N;i++)if(!fn(i))throw Error(name+' at iteration '+i);completed+=N;suites++;console.log(JSON.stringify({suite:name,passed:N,elapsedMs:Date.now()-start}));}
function rejects(fn){try{fn();return false;}catch{return true;}}
const share=window.MW4_SHARE,guard=window.MW4_FEED_GUARD;
const all=[];const scopes=[];
for(const g of GAMES){if(g[0]==="mw4")continue;for(const mode of Object.keys(g[2])){const names=(SEEDS[g[0]]?.[mode]||"").split("|").filter(Boolean);scopes.push({game:g[0],mode,names,set:new Set(names.map(weaponKey))});for(const name of names)all.push({game:g[0],mode,name,tiers:g[2][mode]});}}
const guns=WEAPONS.filter(w=>gunSpec(w).types.length),goals=["Balanced","Fast TTK","Long Range","Low Recoil","Aggressive","Max Speed","Speed + Control","Hipfire","Stealth","Quickscope","Squad Support"];
const rows=all.map(x=>({x,groups:camoGroups(x.game,x.mode,x.name,x.tiers),className:weaponClass(x.game,x.mode,x.name)}));
const builds=guns.flatMap(w=>goals.map(goal=>({w,goal,slots:generateSlots(w,goal)})));
const compatible=new Map(guns.map(w=>[w.id,new Map(gunSpec(w).types.map(slot=>[slot,new Set(namedOptions(w,slot).map(a=>a.name))]))]));
const validBuild=b=>Object.entries(b.slots).every(([slot,name])=>compatible.get(b.w.id)?.get(slot)?.has(name))&&Object.keys(b.slots).length<=5;
for(const b of builds)if(!validBuild(b))throw Error("Generated build fixture incompatible");
const base={game:"bo6",mode:"Multiplayer",name:"XM4",done:[],custom:[]};
const patch={id:"qa",date:"2024-02-29",game:"MW4",title:"QA",source:"https://www.callofduty.com/patchnotes/qa",sections:[{title:"Weapons",points:["QA"]}]};
if(phase===1){
test("Deterministic camo action sequence",i=>{const g=rows[i%rows.length].groups,ids=trackIds(g);if(!ids.length)return effectiveCamos([],g).length===0;const id=ids[(i>>>5)%ids.length],on=toggleCamo([],g,id,true),off=toggleCamo(on,g,id,false);return effectiveCamos(on,g).includes(id)&&!effectiveCamos(off,g).includes(id);});
test("Weapon switching isolation",i=>{const a=WEAPONS[i%WEAPONS.length],b=WEAPONS[(i+1)%WEAPONS.length];state.completed={[a.id+"|gold"]:true};return has(a,"gold")&&!has(b,"gold")&&countWeapon(a)===1&&countWeapon(b)===0;});
test("Game and mode switching",i=>{const s=scopes[i%scopes.length],t=scopes[(i+1)%scopes.length];return scopeKey(s.game,s.mode)!==scopeKey(t.game,t.mode);});
test("Attachment combinations",i=>{const b=builds[i%builds.length],s=share.normalize({weapon:b.w.id,mode:["MW4","Warzone","DMZ"][i%3],goal:b.goal,apex:false,slots:b.slots});return Object.keys(s.slots).length===Object.keys(b.slots).length;});
test("Mastery prerequisite groups",i=>{const g=rows[i%rows.length].groups,m=g.find(x=>x.kind==="mastery");if(!m?.items.length)return true;const e=new Set(effectiveCamos([m.items.at(-1).id],g));return m.items.every(x=>e.has(x.id))&&g.filter(x=>["base","military","special","category"].includes(x.kind)).every(x=>x.items.every(y=>e.has(y.id)));});
test("Loadout generation fixtures",i=>{const b=builds[i%builds.length];if(i<builds.length&&JSON.stringify(generateSlots(b.w,b.goal))!==JSON.stringify(b.slots))return false;return validBuild(b);});
test("Search and filter combinations",i=>{const w=WEAPONS[i%WEAPONS.length];filter.search=w.name;filter.category=w.category;filter.fav=i%2===0;filter.status="All";state.favorites=[w.id];return filteredWeapons().some(x=>x===w);});
test("Rapid route parsing",i=>{const route=["weapons","build/m4","settings","my-builds"][i%4];location.hash="#/"+encodeURIComponent(route);return currentPath()===route;});
test("Pagination boundaries model",i=>{const count=i%300,size=i%2?24:48,pages=Math.max(1,Math.ceil(count/size)),p=Math.min(Math.max(0,(i>>>7)%30-4),pages-1),start=p*size,end=Math.min(count,start+size);return p>=0&&p<pages&&end>=start&&end-start<=size;});
test("Favorites and pin priority",i=>{const a={name:"Z",favorite:true,pinned:i%2===0},b={name:"A",favorite:false,pinned:false};return workspaceCompare(a,b,"name")<0&&workspaceCompare(b,a,"name")>0;});
}
if(phase===2){
const seasonal=WEAPONS.filter(x=>x.season!=="Launch");if(seasonal.length!==4)throw Error("Unexpected seasonal count");
test("Duplicate weapon detection",i=>{const s=scopes[i%scopes.length];return s.names.length===s.set.size;});
test("Unlisted attachment rejection",i=>{const w=guns[i%guns.length],slot=gunSpec(w).types[0];return rejects(()=>share.normalize({weapon:w.id,mode:"MW4",goal:"Balanced",apex:false,slots:{[slot]:"QA unknown "+i}}));});
test("Cross-game data isolation",i=>{const a={...base,name:"QA "+i,done:["Gold"]},b={...a,game:"bo7",done:["Shattered Gold"]},n=normalize({version:1,records:[a,b]});return n.records.length===2&&n.records[0].done[0]==="Gold"&&n.records[1].done[0]==="Shattered Gold";});
test("Missing weapon properties",i=>{const w=WEAPONS[i%WEAPONS.length];return typeof w.id==="string"&&typeof w.name==="string"&&typeof w.category==="string"&&w.military.length===8&&w.specials.length===3&&Object.hasOwn(GUNSMITH.specs,w.id);});
test("Camo requirement structure",i=>{const g=rows[i%rows.length].groups;return g.every(x=>x.items.every(c=>typeof c.id==="string"&&typeof c.label==="string"&&typeof c.detail==="string"&&c.detail.trim()));});
test("Mastery track separation",i=>{const c=CAMOS[i%CAMOS.length],p=camoPrefix(c.id);return p.at(-1)===c&&p.every(x=>(x.type==="Prestige")===(c.type==="Prestige"));});
test("Invalid statistic rejection",i=>{const max=PERFORMANCE_FIELDS[i%PERFORMANCE_FIELDS.length],x=cleanPerformance({signature:"qa",values:{[max.id]:max.max+1}});return !Object.hasOwn(x.values,max.id);});
test("Database version compatibility",i=>rejects(()=>normalize({version:2+i%100,records:[]})));
test("Seasonal roster integration",i=>{const w=seasonal[i%seasonal.length];return !!w&&GUNSMITH.specs[w.id]!==undefined&&w.maxLevel>0;});
test("Catalog synchronization structure",i=>{const x=all[i%all.length],r=sourceCatalog(x.game,x.mode,x.name),c=attachmentCoverage(x.game,x.mode,x.name);return r.reduce((sum,s)=>sum+s.options.length,0)===c.count;});
}
if(phase===3){
test("Malformed JSON imports",i=>rejects(()=>JSON.parse('{"version":1,"records":['+i+',')));
test("Corrupted save rejection",i=>rejects(()=>normalize({version:1,records:[{...base,name:i%2?"":null}]})));
test("HTML escaping",i=>esc('<b data-x="'+i+'">&\'</b>')==='&lt;b data-x=&quot;'+i+'&quot;&gt;&amp;&#39;&lt;/b&gt;');
test("Prototype-key input",i=>{const n=normalize({version:1,records:[{...base,name:i%2?"__proto__":"constructor",done:["Gold"]}]});return n.records.length===1&&!Object.hasOwn(Object.prototype,"done")&&n.records[0].done[0]==="Gold";});
test("Malformed share codes",i=>rejects(()=>share.decode("MW4C2-INVALID-"+i)));
test("Oversized input handling",i=>rejects(()=>labText("x".repeat(121+i%16),120))&&rejects(()=>normalize({version:1,records:[{...base,name:"x".repeat(101+i%8)}]})));
test("Storage failure rollback mock",i=>{const table={value:i};failStorage=true;const result=commitValue(table,"value",i+1);failStorage=false;return result===false&&table.value===i&&warning.hidden===false;});
test("Conflicting progress undo",i=>!workspaceUndoMatches({after:["Gold","C"+i]},["Gold","Other"+i]));
test("Invalid URL schemes",i=>rejects(()=>share.extract("javascript:alert("+i+")")));
test("Backup migration round trip",i=>{const r={...base,name:"QA "+i,done:["Gold","Gold"],custom:[" X "]},a=normalize({version:1,records:[r]}),b=normalize(JSON.parse(JSON.stringify(a)));return b.records.length===1&&b.records[0].done.length===1&&b.records[0].custom[0]==="X";});
}
if(phase===4){
test("Catalog cache identity",i=>{const x=all[i%all.length],a=sourceCatalog(x.game,x.mode,x.name);return sourceCatalog(x.game,x.mode,x.name)===a;});
test("Cache data retention integrity",i=>{const x=all[i%all.length],a=sourceCatalog(x.game,x.mode,x.name);return a.every(r=>Array.isArray(r.options)&&typeof r.slot==="string");});
test("Sidebar lifecycle mock",i=>{mobileNavigation.matches=i%3!==0;setSidebarOpen(i%2===0,true);const visible=i%2===0&&mobileNavigation.matches;return sidebar.open===visible&&menuToggle["aria-expanded"]===String(visible)&&sidebar.inert===(mobileNavigation.matches&&!visible);});
test("Search metadata indexing",i=>{const g=rows[i%rows.length].groups,m=workspaceGroupMetadata(g);return m.ids.length===trackIds(g).length&&m.ids.every(x=>m.used.has(weaponKey(x)));});
test("Sorting consistency",i=>{const a={name:"A",pinned:false,favorite:false,percent:i%100},b={...a,name:"B",percent:(i+1)%100};return Math.sign(workspaceCompare(a,b,"progress"))===-Math.sign(workspaceCompare(b,a,"progress"));});
test("Large catalog indexing",i=>{const s=scopes[i%scopes.length];return s.names.length===s.set.size&&(s.names.length===0||s.set.has(weaponKey(s.names[i%s.names.length])));});
test("Network failure archive safeguard",i=>!guard.patchArchive(i%2?null:[{...patch,source:"https://invalid.test/"+i}]));
test("Offline preference fallback mock",i=>{failStorage=i%2===0;stored="60";const v=readInterval();failStorage=false;return v===60;});
test("Interrupted publisher update",i=>!guard.preservesArchive([patch,{...patch,id:"qa"+i}],[patch]));
test("Concurrent save state rollback mock",i=>{const old=state.mode;failStorage=true;setMode(old==="MW4"?"DMZ":"MW4");failStorage=false;return state.mode===old;});
}
if(phase===5){
const legacy=SEEDS["mw2-2022"].Multiplayer.split("|");
const goalBuilds=goal=>builds.filter(b=>b.goal===goal);
const fast=goalBuilds("Fast TTK"),long=goalBuilds("Long Range"),low=goalBuilds("Low Recoil"),movement=goalBuilds("Max Speed");
test("Fast TTK numerical bounds",i=>{const hp=1+i%300,dmg=1+(i>>>4)%100,rpm=1+i%2000;return Math.abs(ttkEstimate(hp,dmg,rpm)*rpm-(Math.ceil(hp/dmg)-1)*60000)<1e-7;});
test("Fast TTK build constraints",i=>validBuild(fast[i%fast.length]));
test("Long-range build constraints",i=>validBuild(long[i%long.length]));
test("Low-recoil build constraints",i=>validBuild(low[i%low.length]));
test("Movement build constraints",i=>validBuild(movement[i%movement.length]));
test("Attachment slot restrictions",i=>{const w=guns[i%guns.length];return !Object.hasOwn(validRows(w,{Unknown:"QA"}),"Unknown")&&availableTypes(w).every(t=>gunSpec(w).types.includes(t));});
const apex=guns.flatMap(w=>apexOptions(w).map(a=>({w,a})));
test("Apex attachment conflicts",i=>{const {w,a}=apex[i%apex.length],types=availableTypes(w,true,a.name);return !(a.blocked||[]).some(t=>types.includes(t));});
test("Gunfighter restrictions",i=>{const n=i%9,lines=Array.from({length:n},(_,j)=>"Slot "+j+": Attachment "+j);return validateBuildDraft("bo6","Multiplayer",lines,"Gunfighter").length===n&&rejects(()=>validateBuildDraft("bo6","Zombies",[],"Gunfighter"));});
test("Legacy weapon compatibility",i=>{const name=legacy[i%legacy.length];return weaponClass("mw2-2022","Multiplayer",name)===weaponClass("mw3-2023","MWII Multiplayer (carry-forward)",name);});
test("Loadout ranking and unsupported option rejection",i=>{const b=builds[i%builds.length],entries=Object.entries(b.slots);if(!entries.length)return true;const [slot,name]=entries[i%entries.length],options=namedOptions(b.w,slot),selected=options.find(a=>a.name===name);return !!selected&&options.every(x=>goalAffinity(selected,b.goal)>=goalAffinity(x,b.goal));});
}
if(suites!==10)throw Error("Expected ten suites, got "+suites);
console.log(JSON.stringify({phase,passed:completed,suites,iterationsPerSuite:N}));
}

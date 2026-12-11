"use strict";
const $=id=>document.getElementById(id);
const PAGE_SIZE=24,MAX_BACKUP=5000000;
let state={version:1,records:[]},locked=false,lastRaw=null,dirty=false,importing=false,page=0,recordIndex=new Map(),cachedScope="",cachedNames=new Map(),cachedSorted=[];
function status(message){$("status").textContent=message;}
function scopeRecords(){return recordIndex.get(scopeKey(game()[0],mode()))??new Map();}
function rebuildIndex(){recordIndex=new Map();for(const r of state.records){const key=scopeKey(r.game,r.mode);if(!recordIndex.has(key))recordIndex.set(key,new Map());recordIndex.get(key).set(weaponKey(r.name),r);}cachedScope="";}
function getWeaponRecord(name){return scopeRecords().get(weaponKey(name));}
function records(){return [...scopeRecords().values()];}
function getRecord(name){let r=getWeaponRecord(name);if(!r){r={game:game()[0],mode:mode(),name,done:[],custom:[]};const key=scopeKey(r.game,r.mode);if(!recordIndex.has(key))recordIndex.set(key,new Map());recordIndex.get(key).set(weaponKey(name),r);state.records.push(r);if(!cachedNames.has(weaponKey(name)))cachedScope="";}return r;}
try{lastRaw=localStorage.getItem(KEY);if(lastRaw!==null)state=normalize(JSON.parse(lastRaw));}catch(e){locked=true;status("Saved progress could not be read. Existing data will not be overwritten. Export this session before closing.");}
rebuildIndex();
function save(){dirty=true;if(locked){status("Storage locked. Export a backup to preserve this session.");return false;}try{if(localStorage.getItem(KEY)!==lastRaw){locked=true;status("Another tab changed your save. This session will not overwrite it. Export a backup, reload, then merge.");return false;}const next=JSON.stringify(state);localStorage.setItem(KEY,next);lastRaw=next;dirty=false;status("Saved on this device.");return true;}catch(e){status("Save failed. Export a backup before closing.");return false;}}
window.addEventListener("storage",e=>{if(e.storageArea!==localStorage||(e.key!==KEY&&e.key!==null)||locked)return;try{const current=localStorage.getItem(KEY);if(current!==lastRaw){locked=true;status("Another tab changed your save. Export this session if needed, then reload and merge.");}}catch{locked=true;status("Storage unavailable. Export a backup.");}});
window.addEventListener("beforeunload",e=>{if(dirty){e.preventDefault();e.returnValue="";}});
function el(tag,txt){const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;return n;}
function option(select,value,label){const n=el("option",label);n.value=value;select.append(n);}
for(const g of GAMES)option($("game"),g[0],g[1]);
$("game").value="mw3-2023";
function game(){return GAMES.find(g=>g[0]===$("game").value);}
function mode(){return $("mode").value;}
function roster(){const g=game(),scope=scopeKey(g[0],mode());if(cachedScope!==scope){cachedNames=new Map();for(const name of (SEEDS[g[0]]?.[mode()]||"").split("|").filter(Boolean))cachedNames.set(weaponKey(name),name);for(const r of scopeRecords().values())if(!cachedNames.has(weaponKey(r.name)))cachedNames.set(weaponKey(r.name),r.name);cachedSorted=[...cachedNames.values()].sort((a,b)=>a.localeCompare(b));cachedScope=scope;}return cachedNames;}
function modes(){const g=game();$("mode").replaceChildren();if(g[0]==="mw4")option($("mode"),"existing","Existing tracker");else for(const m of Object.keys(g[2]))option($("mode"),m,m);switchMode();}
function switchMode(){$("search").value="";page=0;render(true);}
function checkNames(r,tiers){return [...new Set([...tiers,...(r?.custom||[])])];}
function updateSummary(names,tiers){let completed=0,total=0;for(const name of names.values()){const r=getWeaponRecord(name),checks=checkNames(r,tiers),done=new Set(r?.done??[]);total+=checks.length;for(const c of checks)if(done.has(c))completed++;}$("summary").textContent=names.size+" tracked weapons · "+completed+" / "+total+" camo checkmarks (tracked items only)";$("progress").max=Math.max(1,total);$("progress").value=completed;}
function render(refreshLab=false){const g=game(),box=$("cards");box.replaceChildren();$("source").replaceChildren();const original=g[0]==="mw4";$("workspace").hidden=original;$("mode").disabled=original;$("search").disabled=original;$("pager").hidden=original;$("weapon-lab").hidden=original;
 if(original){for(const [label,route] of [["Original MW4 camo tracker","weapons"],["Original MW4 Loadout Lab","loadouts"],["Original MW4 Weapon Compare","compare"]]){const a=el("a",label);a.href="index.html#/"+route;box.append(a);}return;}
 if(g[3]){const link=el("a","Camo reference / source ↗");link.href=g[3];link.target="_blank";link.rel="noopener noreferrer";$("source").append(link);}
 $("source").append(document.createTextNode(" · Mastery presets only; custom camos are independent. No automatic in-game synchronization."));
 const tiers=g[2][mode()]||[],names=roster();if(refreshLab)labPanel(names);updateSummary(names,tiers);
 const query=weaponKey($("search").value),matches=query?cachedSorted.filter(n=>weaponKey(n).includes(query)):cachedSorted;
 const pages=Math.max(1,Math.ceil(matches.length/PAGE_SIZE));page=Math.min(Math.max(0,page),pages-1);$("page-label").textContent=matches.length?((page*PAGE_SIZE+1)+"–"+Math.min(matches.length,(page+1)*PAGE_SIZE)+" of "+matches.length+" weapons"):"0 weapons";$("prev-page").disabled=page===0;$("next-page").disabled=page>=pages-1;$("pager").hidden=pages===1;
 const fragment=document.createDocumentFragment();
 for(const name of matches.slice(page*PAGE_SIZE,(page+1)*PAGE_SIZE)){const r=getWeaponRecord(name),checks=checkNames(r,tiers);const card=el("section");card.className="card";card.append(el("h3",name));
 const openLab=el("button","Open in Weapon Lab");openLab.type="button";openLab.onclick=()=>{if(labChoice!==name){labChoice=name;labPanel(names);}$("weapon-lab").scrollIntoView({block:"start"});};card.append(openLab);
 const group=el("div");group.className="checks";const inputs=new Map();for(const tier of checks){const label=el("label"),input=el("input");input.type="checkbox";input.checked=!!r?.done.includes(tier);inputs.set(tier,input);input.addEventListener("change",()=>{const row=getRecord(name);row.done=toggleTier(row.done,tiers,tier,input.checked);const done=new Set(row.done);for(const [key,node] of inputs)node.checked=done.has(key);save();updateSummary(names,tiers);});label.append(input,document.createTextNode(tier));group.append(label);}card.append(group);
 const form=el("form");form.className="row";const field=el("input");field.placeholder="Add custom camo";field.setAttribute("aria-label","Custom camo for "+name);field.maxLength=100;field.required=true;const button=el("button","Add");form.append(field,button);form.addEventListener("submit",e=>{e.preventDefault();const camo=field.value.trim();if(!camo||checks.some(c=>weaponKey(c)===weaponKey(camo))){status("Enter a new camo name.");return;}getRecord(name).custom.push(camo);save();render();});card.append(form);fragment.append(card);}
 if(!matches.length)fragment.append(el("p",query?"No matching weapons.":"Add a weapon to start tracking this game and mode."));box.append(fragment);}
$("game").addEventListener("change",modes);$("mode").addEventListener("change",switchMode);$("search").addEventListener("input",()=>{page=0;render();});
$("prev-page").onclick=()=>{page--;render();};$("next-page").onclick=()=>{page++;render();};
$("add").addEventListener("submit",e=>{e.preventDefault();const name=$("name").value.trim();if(!name)return;if(roster().has(weaponKey(name))){status("Weapon already exists in this mode.");return;}getRecord(name);$("name").value="";$("search").value=name;page=0;save();render(true);});
$("export").addEventListener("click",()=>{const a=el("a");const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:"application/json"}));a.href=url;a.download="codcamo-universal-backup.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
$("file").addEventListener("change",async()=>{const file=$("file").files[0];if(!file||importing)return;importing=true;$("file").disabled=true;try{if(file.size>MAX_BACKUP)throw Error("Backup exceeds 5 MB");const next=normalize(JSON.parse(await file.text()));const merged=merge(state,next);state=merged;rebuildIndex();save();render(true);}catch(e){status("Backup not imported: "+e.message);}finally{importing=false;$("file").disabled=false;$("file").value="";}});
modes();
if("serviceWorker" in navigator)navigator.serviceWorker.register("service-worker.js").catch(()=>{});

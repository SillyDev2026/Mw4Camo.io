(() => {
'use strict';
const WEAPONS = Array.isArray(window.MW4_WEAPONS) ? window.MW4_WEAPONS : [];
let PATCHES = Array.isArray(window.MW4_PATCHES) ? window.MW4_PATCHES : [];
let UPDATE = window.MW4_UPDATE_STATUS || {};
const SEEDS = Array.isArray(window.MW4_SEED_BUILDS) ? window.MW4_SEED_BUILDS : [];
const GUNSMITH = window.MW4_ATTACHMENTS || {specs:{},items:[],maxStandard:5};
const INTEL = window.MW4_INTEL_V15 || {verifiedWeaponStats:{},globalFacts:[],options:{}};
const STORE_KEY = 'mw4camo-io-v1';
const PERFORMANCE_FIELDS = [
 {id:'walkMps',label:'Movement speed',unit:'m/s',max:20,step:'0.01'},
 {id:'sprintMps',label:'Sprint speed',unit:'m/s',max:20,step:'0.01'},
 {id:'tacSprintMps',label:'Tactical sprint',unit:'m/s',max:20,step:'0.01'},
 {id:'adsMoveMps',label:'ADS movement',unit:'m/s',max:20,step:'0.01'},
 {id:'adsMs',label:'ADS time',unit:'ms',max:10000,step:'1'},
 {id:'sprintFireMs',label:'Sprint-to-fire',unit:'ms',max:10000,step:'1'},
 {id:'reloadMs',label:'Reload time',unit:'ms',max:30000,step:'1'},
 {id:'recoil',label:'Recoil difficulty',unit:'/10',max:10,step:'0.1'}
];
const app = document.getElementById('app');
const nav = document.getElementById('nav');
const toastBox = document.getElementById('toast');
const categories = [...new Set(WEAPONS.map(w => w.category))];
const baseWeapons = WEAPONS.filter(w => w.season === 'Launch');
const CAMOS = [
  ...Array.from({length: 8}, (_, i) => ({ id: 'military-'+(i+1), name: 'Military '+(i+1), type: 'Military' })),
  ...Array.from({length: 3}, (_, i) => ({ id: 'special-'+(i+1), name: 'Special '+(i+1), type: 'Special' })),
  { id: 'gold', name: 'Gold', type: 'Completionist' },
  { id: 'platinum', name: 'Platinum', type: 'Completionist' },
  { id: 'harmonic-break', name: 'Harmonic Break', type: 'Completionist' },
  { id: 'pyroclast', name: 'Pyroclast', type: 'Prestige' },
  { id: 'pyroclast-terminus', name: 'Pyroclast Terminus', type: 'Prestige' },
  { id: 'pyroclast-scatter', name: 'Pyroclast Scatter', type: 'Prestige' },
  { id: 'pyroclast-cascade', name: 'Pyroclast Cascade', type: 'Prestige' }
];
const ACCOUNT = [
  {id:'divergence',name:'Divergence',mode:'Universal',desc:'Complete 33 Harmonic Break challenges on launch weapons.'},
  {id:'mercurial-drift',name:'Mercurial Drift',mode:'MW4',desc:'After Divergence: earn 10 kills in a match 250 times.'},
  {id:'polyatomic-reforged',name:'Polyatomic Reforged',mode:'MW4',desc:'After Mercurial Drift: three kills without taking damage 300 times.'},
  {id:'orion-reforged',name:'Orion Reforged',mode:'MW4',desc:'After Polyatomic: five kills without dying 500 times.'},
  {id:'chiral',name:'Chiral',mode:'DMZ',desc:'After Divergence: defeat 2,500 Tier 3+ enemies.'},
  {id:'ripple-tide',name:'Ripple Tide',mode:'DMZ',desc:'After Chiral: exfil with two LT dog tags in one deployment 50 times.'},
  {id:'helio',name:'Helio',mode:'DMZ',desc:'After Ripple Tide: defeat 25,000 enemies with Legendary weapons on a max-level Operator.'},
  {id:'parallax',name:'Parallax',mode:'Warzone',desc:'Warzone mastery challenge — exact official requirement not verified in this v1 dataset.'},
  {id:'damascus-reforged',name:'Damascus Reforged',mode:'Warzone',desc:'Warzone mastery challenge — exact official requirement not verified in this v1 dataset.'},
  {id:'empyros',name:'Empyros',mode:'Warzone',desc:'Warzone mastery challenge — exact official requirement not verified in this v1 dataset.'}
];
const CLASS_GOALS = {
  'Assault Rifles': ['Headshots', 'Double kills'], 'Submachine Guns': ['Kills from behind', 'Hipfire kills'],
  'Shotguns':['Hipfire kills','Kills without reloading'], 'Light Machine Guns':['Kills without dying','Kills without releasing trigger'],
  'Marksman Rifles':['Prone kills','One-shot kills'], 'Sniper Rifles':['Prone kills','One-shot kills'],
  'Pistols':['Kills from behind','Hipfire kills'], 'Launchers':['Kills without taking damage','Player kills'],
  'Melee':['Kills without dying','Kills from behind']
};
const TEMPLATES = {
  'Balanced': 'Versatile control, handling and effective range with minimal tradeoffs.',
  'Fast TTK': 'Optimize hit consistency, effective damage range and aim response; actual TTK depends on weapon balance, armor, hit location and connection.',
  'Low Recoil': 'Prioritize recoil stabilization and firing stability. “Zero recoil” is a build goal, not a verified promise.',
  'Aggressive': 'Prioritize sprint-to-fire, ADS handling, movement and close-range consistency.',
  'Long Range': 'Aim for bullet velocity, recoil stabilization, optics and effective damage range.',
  'Hipfire': 'Prioritize hipfire spread, sprint-to-fire and mobility for close fights.',
  'Stealth': 'Favor a suppressed muzzle, quiet positioning, fast handling and mobility.',
  'Quickscope': 'Optimize ADS speed, aiming stability and quick follow-up shots for precision weapons.',
  'Squad Support': 'Prioritize ammunition capacity, sustained accuracy and reliable ranged cover.',
  'Max Speed': 'Prioritize sprint and tactical sprint mobility, sacrificing some recoil stability if necessary.',
  'Speed + Control': 'Balance movement speed, sprint-to-fire handling and recoil control in one loadout.'
};
const GOAL_METRICS = {
  'Balanced':[3,3,3,3,3], 'Fast TTK':[5,3,3,4,2], 'Low Recoil':[3,5,4,2,3],
  'Aggressive':[4,2,2,5,3], 'Long Range':[4,5,5,2,2], 'Hipfire':[3,2,1,5,4],
  'Stealth':[3,3,3,4,5], 'Quickscope':[4,2,4,5,2], 'Squad Support':[3,4,5,2,3], 'Max Speed':[2,1,1,5,2], 'Speed + Control':[3,4,2,5,2]
};
const GOAL_LABELS = ['Kill potential','Recoil priority','Effective range','Mobility priority','Utility / stealth'];
const GOAL_HINTS = {
  'Balanced':{Muzzle:'Balanced recoil management',Barrel:'Consistent effective range',Magazine:'Reliable ammo capacity',Optic:'Clear sight picture',Stock:'Stability without excessive weight','Rear Grip':'Handling and recoil balance',Underbarrel:'Vertical and horizontal recoil',Laser:'Handling / aiming speed',Ammunition:'Consistent ballistics'},
  'Fast TTK':{Muzzle:'Shot-to-shot control so more bullets connect',Barrel:'Damage range and bullet velocity',Magazine:'Capacity without severe ADS penalty',Optic:'Sight picture for rapid target acquisition',Stock:'ADS and firing stability','Rear Grip':'Sprint-to-fire and ADS speed',Underbarrel:'Manage first-shot recoil',Laser:'Fast target acquisition',Ammunition:'Velocity / range where supported'},
  'Low Recoil':{Muzzle:'Prioritize vertical + horizontal recoil',Barrel:'Recoil stabilization over handling',Magazine:'Maintain control with adequate capacity',Optic:'Low obstruction, manageable visual kick',Stock:'Firing stability and sway control','Rear Grip':'Recoil control / stabilization',Underbarrel:'Recoil mitigation, especially horizontal',Laser:'Firing stability if offered',Ammunition:'Avoid ammunition with added recoil'},
  'Aggressive':{Muzzle:'Preserve fast handling',Barrel:'Lightweight option to retain mobility',Magazine:'Enough rounds for multiple close targets',Optic:'Fast acquisition or clean iron sights',Stock:'Sprint / strafe speed','Rear Grip':'Sprint-to-fire and ADS speed',Underbarrel:'Lightweight control',Laser:'Hipfire to ADS transition',Ammunition:'Consistent close-range hit registration'},
  'Long Range':{Muzzle:'Steady tracking and controlled bursts',Barrel:'Bullet velocity and damage range',Magazine:'Stable magazine with adequate reserve',Optic:'Clean longer-range magnification',Stock:'Aim stability under sustained fire','Rear Grip':'Recoil stabilization',Underbarrel:'Horizontal + vertical stabilization',Laser:'Aiming steadiness',Ammunition:'Faster projectile when available'},
  'Hipfire':{Muzzle:'Close-range controllability',Barrel:'Hipfire spread where available',Magazine:'Capacity for back-to-back engagements',Optic:'Optional: prioritize hipfire slots instead',Stock:'Mobility and strafe speed','Rear Grip':'Sprint-to-fire speed',Underbarrel:'Hipfire spread / stability',Laser:'Hipfire accuracy + sprint-to-fire',Ammunition:'Consistency in very close quarters'},
  'Stealth':{Muzzle:'Suppressor with manageable range tradeoff',Barrel:'Range without excessive visibility',Magazine:'Reliable mag for disengaging',Optic:'Uncluttered low-profile sight',Stock:'Quiet repositioning mobility','Rear Grip':'Fast ADS / sprint-to-fire',Underbarrel:'Low-penalty control',Laser:'Prefer no visible beam when possible',Ammunition:'Preserve effective range'},
  'Quickscope':{Muzzle:'Handling without excessive sway',Barrel:'ADS speed vs one-shot range',Magazine:'Fast re-chamber / reload if relevant',Optic:'Quick sight acquisition',Stock:'ADS speed and steadiness','Rear Grip':'ADS transition speed',Underbarrel:'Aiming stability if supported',Laser:'Fast ADS speed',Ammunition:'Velocity for predictable shots'},
  'Squad Support':{Muzzle:'Sustained recoil control',Barrel:'Effective ranged suppression',Magazine:'Larger capacity for squad fights',Optic:'Readable sight at mid range',Stock:'Low sway under sustained fire','Rear Grip':'Firing stability',Underbarrel:'Horizontal recoil control',Laser:'Stability over sprint speed',Ammunition:'Bullet velocity / penetration where supported'},
  'Max Speed':{Stock:'Favor speed and light weight','Rear Grip':'Sprint-to-fire response',Barrel:'Lightweight barrel where available',Laser:'Handling with fewer speed penalties',Magazine:'Avoid excessive weight',Muzzle:'Preserve mobility',Underbarrel:'Lightweight options'},
  'Speed + Control':{Stock:'Balance stability and movement','Rear Grip':'Fast sprint-to-fire with manageable recoil',Muzzle:'Manage horizontal and vertical recoil',Underbarrel:'Reduce kick with minimal speed penalty',Barrel:'Keep range without excessive weight',Magazine:'Useful ammo capacity with minimal movement cost'}
};
const ROLE = {
  'Assault Rifles':'Flexible short-to-long range rifle. Build recoil control first, then range, velocity and mobility.',
  'Submachine Guns':'Close-range weapon. Focus on sprint-to-fire, ADS handling, recoil and magazine capacity.',
  'Shotguns':'Close-quarters power. Improve handling, pellet consistency and reload time where possible.',
  'Light Machine Guns':'Sustained fire support. Prioritize recoil stability and range while managing ADS speed.',
  'Marksman Rifles':'Precision mid-range fire. Aim for handling, aim stability and accurate follow-up shots.',
  'Sniper Rifles':'Precision long-range eliminations. Favor velocity, sway reduction, an appropriate optic and ADS speed.',
  'Pistols':'Fast backup weapon. Favor quick draw, accuracy, handling and magazine options.',
  'Launchers':'Equipment counter. Track camos here; most launchers have no traditional five-part Gunsmith build.',
  'Melee':'Close-range equipment. Track camos here; traditional Gunsmith attachment builds do not apply.'
};
const SLOT_DEFAULTS = {
  'Assault Rifles':['Muzzle','Barrel','Underbarrel','Stock','Rear Grip'],
  'Submachine Guns':['Muzzle','Barrel','Magazine','Stock','Rear Grip'],
  'Shotguns':['Muzzle','Barrel','Laser','Stock','Rear Grip'],
  'Light Machine Guns':['Muzzle','Barrel','Underbarrel','Optic','Stock'],
  'Marksman Rifles':['Muzzle','Barrel','Optic','Stock','Rear Grip'],
  'Sniper Rifles':['Muzzle','Barrel','Optic','Stock','Rear Grip'],
  'Pistols':['Barrel','Optic','Magazine','Rear Grip','Trigger Action'],
  'Launchers':[], 'Melee':[]
};
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug = value => String(value||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const pct = (done, total) => total ? Math.round(done*100/total) : 0;
const fmtDate = value => new Date(value+'T12:00:00Z').toLocaleDateString('en-US',{timeZone:'UTC',month:'short',day:'numeric',year:'numeric'});
const defaultState = () => ({classLibrary:{},activeClassIds:{},version:1,mode:'Warzone',completed:{},accounts:{},levels:{},favorites:[],builds:{},activeGoals:{},counters:{},focusWeapon:null,classConfigs:{},reviewedPatches:{},weaponMeasurements:{},buildTests:{},companion:{sessions:[],profiles:{},seen:[],goal:10}});
const isRecord = value => Boolean(value && typeof value === 'object' && !Array.isArray(value));
function cleanPerformance(record){if(!isRecord(record)||typeof record.signature!=='string'||record.signature.length>1600||!isRecord(record.values))return null;const values={};for(const f of PERFORMANCE_FIELDS){const raw=record.values[f.id];if(raw===null||raw===undefined||raw==='')continue;const num=Number(raw);if(Number.isFinite(num)&&num>=0&&num<=f.max)values[f.id]=num;}return {signature:record.signature,values,updatedAt:typeof record.updatedAt==='string'&&Number.isFinite(Date.parse(record.updatedAt))?record.updatedAt.slice(0,40):''};}
function performanceSignature(w,b,mode=state.mode){return JSON.stringify([w.id,mode,activeApex(w,b)?.name||'',Object.entries(b.slots||{}).filter(([,v])=>String(v||'').trim()).map(([k,v])=>[k,String(v).trim()]).sort((a,b)=>a[0].localeCompare(b[0]))]);}

function renderPerformanceComparisons(w,b,matching,values){
 if(!matching)return '';
 const prefix=w.id+'|'+state.mode+'|',current=buildKey(w);
 const peers=Object.entries(state.buildTests).filter(([key,record])=>key.startsWith(prefix)&&key!==current&&state.builds[key]&&record.signature===performanceSignature(w,state.builds[key]));
 const entries=peers.map(([key,record])=>{
   const name=key.slice(prefix.length);
   const rows=PERFORMANCE_FIELDS.filter(f=>values[f.id]!==undefined&&record.values[f.id]!==undefined).map(f=>{
     const ours=values[f.id],theirs=record.values[f.id],difference=Math.abs(ours-theirs),higher=['walkMps','sprintMps','tacSprintMps','adsMoveMps'].includes(f.id),best=ours===theirs?'Tie':((higher?ours>theirs:ours<theirs)?'Current build':name);
     return `<div class="perf-delta-row"><span>${esc(f.label)}</span><span>${ours} / ${theirs} ${esc(f.unit)}</span><strong>${esc(best)}${difference? ' · '+difference.toFixed(higher?2:1)+' '+esc(f.unit):''}</strong></div>`;
   }).join('');
   return rows?`<details class="perf-comparison"><summary>COMPARE WITH ${esc(name)}</summary><div class="perf-deltas"><p class="micro">Current build first; ${esc(name)} second. Comparisons use user-tested values only.</p>${rows}</div></details>`:'';
 }).filter(Boolean);
 return entries.length?`<div class="perf-compare-panel"><h4>MEASURED BUILD COMPARISONS</h4>${entries.join('')}</div>`:'';
}
function renderPerformanceLab(w,b){const key=buildKey(w),prior=state.buildTests[key],matching=prior?.signature===performanceSignature(w,b),values=matching?prior.values:{},siblings=Object.keys(state.buildTests).filter(k=>k.startsWith(w.id+'|'+state.mode+'|')&&k!==key).length;return `<section class="perf-lab" aria-label="Measured performance for this exact build"><div class="perf-header"><div><div class="eyebrow">04 / MOVEMENT + HANDLING</div><h3>PERFORMANCE LAB</h3></div>${tag(matching?'TEST MATCHED':prior?'RETEST REQUIRED':'NOT TESTED',matching?'lime':prior?'gold':'blue')}</div><p class="micro">Enter your own in-game measurements for this exact weapon, mode and set of attachments. We never invent numerical speed, recoil or ADS values.</p>${prior&&!matching?'<div class="note warn">Attachments have changed. Previous measurements are hidden until you return to that exact setup or retest.</div>':''}<div class="perf-grid">${PERFORMANCE_FIELDS.map(f=>`<label class="field-label">${esc(f.label.toUpperCase())} <span class="perf-unit">${esc(f.unit)}</span><input class="field" data-performance="${f.id}" type="number" min="0" max="${f.max}" step="${f.step}" inputmode="decimal" placeholder="Not tested" value="${values[f.id]??''}"></label>`).join('')}</div><div class="perf-actions"><button type="button" class="btn btn-primary" data-action="save-build-test" data-weapon="${esc(w.id)}">SAVE MEASUREMENTS</button><button type="button" class="btn btn-outline" data-action="clear-build-test" data-weapon="${esc(w.id)}" ${prior?'':'disabled'}>CLEAR TEST</button></div>${matching?`<div class="perf-results">${PERFORMANCE_FIELDS.filter(f=>values[f.id]!==undefined).map(f=>`<span>${esc(f.label)} <b>${values[f.id]} ${esc(f.unit)}</b></span>`).join('')}</div>`:''}${siblings?`<p class="micro">You have saved ${siblings} other measured build profile${siblings===1?'':'s'} for this weapon and mode. Switch goals to view their results.</p>`:''}${renderPerformanceComparisons(w,b,matching,values)}</section>`;}
function loadState(){
  try{
    const raw=JSON.parse(localStorage.getItem(STORE_KEY));
    if(!isRecord(raw)||raw.version!==1)return defaultState();
    const records=['completed','accounts','levels','builds','activeGoals','counters','classConfigs','reviewedPatches','weaponMeasurements','classLibrary','activeClassIds','buildTests'];
    const safe=Object.fromEntries(records.map(key=>[key,isRecord(raw[key])?raw[key]:{}]));
    safe.buildTests=Object.fromEntries(Object.entries(safe.buildTests).filter(([k,v])=>WEAPONS.some(w=>k.startsWith(w.id+'|'))&&['MW4','Warzone','DMZ'].includes(k.split('|')[1])&&Object.hasOwn(TEMPLATES,k.split('|')[2])&&cleanPerformance(v)).slice(0,1000).map(([k,v])=>[k,cleanPerformance(v)]));
    safe.builds=Object.fromEntries(Object.entries(safe.builds).filter(([key,build])=>{
      const parts=key.split('|');
      return (parts.length===2||(parts.length===3&&Object.hasOwn(TEMPLATES,parts[2])))&&
        WEAPONS.some(w=>w.id===parts[0])&&['Warzone','MW4','DMZ'].includes(parts[1])&&
        isRecord(build)&&isRecord(build.slots);
    }));
    for(const mode of ['Warzone','MW4','DMZ']){
      if(!Array.isArray(safe.classLibrary[mode]))safe.classLibrary[mode]=[];
      else safe.classLibrary[mode]=safe.classLibrary[mode].filter(entry=>isRecord(entry)&&typeof entry.id==='string'&&typeof entry.primary==='string').slice(0,40);
    }
    return {...defaultState(),...raw,...safe,companion:cleanCompanion(raw.companion),mode:['Warzone','MW4','DMZ'].includes(raw.mode)?raw.mode:'Warzone',
      favorites:Array.isArray(raw.favorites)?raw.favorites.filter(id=>WEAPONS.some(w=>w.id===id)):[],
      focusWeapon:WEAPONS.some(w=>w.id===raw.focusWeapon)?raw.focusWeapon:null};
  }catch{return defaultState();}
}
let state = loadState();
let filter={search:'',category:'All',status:'All',fav:false};
let patchFilter='All';
let patchQuery='';
let blueprintQuery='';
let blueprintMode='All';
let blueprintSort='recent';
let missionFilter='All';
let comparisonGoal='Low Recoil';
let compareIds=['han-86','rezi-12'];
let assistantSize=3;
let doctorModeFilter='All';
let doctorView='All';
const classDrafts=Object.create(null);
const measurementDrafts=Object.create(null);
const builderDrafts = Object.create(null);
let template='Balanced';
let toastTimer;
let lastRenderedPath = null;
function notifyUndo(message, callback){
  clearTimeout(toastTimer);
  toastBox.replaceChildren();
  const label=document.createElement('span');label.textContent=message;
  const button=document.createElement('button');button.type='button';button.className='toast-undo';button.textContent='UNDO';
  button.setAttribute('aria-label','Undo the last progress change');
  button.addEventListener('click',()=>{if(callback()!==false)notify('Last change undone');},{once:true});
  toastBox.append(label,button);toastBox.classList.add('show');
  toastTimer=setTimeout(()=>toastBox.classList.remove('show'),6500);
}
function persist(){const warning=document.getElementById('storageWarning');try{localStorage.setItem(STORE_KEY,JSON.stringify(state));if(warning)warning.hidden=true;return true;}catch{if(warning)warning.hidden=false;notify('Storage full or blocked. Export a backup to avoid losing your changes.');return false;}}
function commitValue(table,key,value){const had=Object.hasOwn(table,key),before=table[key];if(value===undefined)delete table[key];else table[key]=value;if(persist())return true;if(had)table[key]=before;else delete table[key];return false;}
function notify(msg){toastBox.textContent=msg;toastBox.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toastBox.classList.remove('show'),3500);}
function link(path){return '#/'+path;}
function currentPath(){try{return decodeURIComponent((location.hash||'#/dashboard').replace(/^#\/?/,''));}catch{return 'dashboard';}}
// Manual checklist shortcut: preserve separate mastery and weapon-prestige tracks.
function camoPrefix(id){
 const selected=CAMOS.find(c=>c.id===id);if(!selected)return [];
 const track=CAMOS.filter(c=>(c.type==='Prestige')===(selected.type==='Prestige'));
 return track.slice(0,track.findIndex(c=>c.id===id)+1);
}
function changeCamoProgress(w,id,complete){
 const prefix=camoPrefix(id);if(!prefix.length)return;
 const keys=(complete?prefix:[prefix[prefix.length-1]]).map(c=>w.id+'|'+c.id);
 const previous=state.completed, next={...previous};
 for(const key of keys){if(complete)next[key]=true;else delete next[key];}
 const changed=keys.filter(key=>Boolean(previous[key])!==Boolean(next[key]));
 if(!changed.length)return;
 state.completed=next;
 if(!persist()){state.completed=previous;return;}
 render();
 const selected=prefix[prefix.length-1];
 notifyUndo(complete?selected.name+' completed · '+changed.length+' camo'+(changed.length===1?'':'s')+' checked':selected.name+' unchecked',()=>{
  const now=state.completed,restored={...now};
  for(const key of changed){if(Boolean(now[key])!==Boolean(next[key]))continue;if(Object.hasOwn(previous,key))restored[key]=previous[key];else delete restored[key];}
  state.completed=restored;
  if(!persist()){state.completed=now;return false;}
  render();return true;
 });
}
function countWeapon(w){return CAMOS.filter(c=>!!state.completed[w.id+'|'+c.id]).length;}
function has(w,key){return !!state.completed[w.id+'|'+key];}
function allCount(){return WEAPONS.reduce((n,w)=>n+countWeapon(w),0)+ACCOUNT.reduce((n,c)=>n+Number(!!state.accounts[c.id]),0);}
function totalCount(){return WEAPONS.length*CAMOS.length+ACCOUNT.length;}
function countTier(id){return WEAPONS.filter(w=>has(w,id)).length;}
function categoryPct(cat){let ws=WEAPONS.filter(w=>w.category===cat);return pct(ws.reduce((n,w)=>n+countWeapon(w),0),ws.length*CAMOS.length);}
function favorite(w){return state.favorites.includes(w.id);}
function counter(w,c){const item=state.counters?.[w.id+'|'+c]||{};return {value:Math.max(0,Math.min(100000,Number(item.value)||0)),target:Math.max(0,Math.min(100000,Number(item.target)||0))};}
function baseDone(w){return CAMOS.filter(c=>(c.type==='Military'||c.type==='Special')&&has(w,c.id)).length;}
function nextObjective(w){let next=CAMOS.find(c=>(c.type==='Military'||c.type==='Special'||c.id==='gold')&&!has(w,c.id));if(!next)next=CAMOS.find(c=>!has(w,c.id));return next?{camo:next,label:camoDetails(w,next).name,detail:camoDetails(w,next).meta}:null;}
function rankedWeapons(){return WEAPONS.map(w=>({w,done:baseDone(w),objective:nextObjective(w)})).filter(x=>x.objective).sort((a,b)=>Number(b.w.id===state.focusWeapon)-Number(a.w.id===state.focusWeapon)||Number(favorite(b.w))-Number(favorite(a.w))||b.done-a.done||a.w.name.localeCompare(b.w.name));}
function progressBar(value){return `<div class="bar"><span style="width:${Math.min(Math.max(value,0),100)}%"></span></div>`;}
function tag(text,cls='subtle'){return `<span class="tag ${cls}">${esc(text)}</span>`;}
function intro(kicker,title,description){return `<div class="eyebrow">${kicker}</div><h1 class="page-title">${title}</h1><p class="lede">${description}</p>`;}
function lastNews(){return [...PATCHES].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,3);}
const CONTENT_CATEGORIES=['All','Weapons & balance','Maps','Seasons & events','Modes & playlists','Settings & interface','Gameplay & fixes','General'];
let contentCategory='All', contentSearch='', contentPage=0;
let contentIntel=window.MW4_CONTENT_INTEL||{entries:[],weapons:[],sources:[]};
function contentRows(){const q=contentSearch.trim().toLowerCase();return contentIntel.entries.filter(x=>(contentCategory==='All'||x.categories.includes(contentCategory))&&(!q||[x.title,x.detail,x.game,x.date,...x.categories].join(' ').toLowerCase().includes(q)));}
function contentCards(){
 const rows=contentRows(),pages=Math.max(1,Math.ceil(rows.length/24));contentPage=Math.max(0,Math.min(contentPage,pages-1));
 return '<div class="section-head"><span class="micro">'+rows.length+' MATCHES · PAGE '+(contentPage+1)+' / '+pages+'</span><div><button class="btn small" data-action="intel-prev" '+(contentPage===0?'disabled':'')+'>PREV</button> <button class="btn small" data-action="intel-next" '+(contentPage+1>=pages?'disabled':'')+'>NEXT</button></div></div><div class="item-list">'+(rows.slice(contentPage*24,contentPage*24+24).map(x=>'<article class="card"><div class="summary-mini">'+tag(x.kind,'blue')+tag(x.game)+x.categories.map(c=>tag(c)).join('')+'</div><h3>'+esc(x.title)+'</h3><p class="micro">'+esc(x.date)+' · '+esc(x.detail)+'</p>'+ (x.patchId?'<a class="source-link" href="#/patch/'+esc(x.patchId)+'">Patch details ↗</a> · ':'')+'<a class="source-link" target="_blank" rel="noopener noreferrer" href="'+esc(x.source)+'">Official source ↗</a></article>').join('')||'<div class="empty">No matching updates.</div>')+'</div>';
}
function renderContentIntel(){
 const pending=contentIntel.weapons.filter(w=>!WEAPONS.some(x=>x.id===w.id));
 return intro('OFFICIAL SOURCE MONITOR','CONTENT <em>INTELLIGENCE.</em>','Explore season announcements, map and mode additions, settings changes, weapon tuning and gameplay fixes. Announcements do not guarantee availability.')+
 '<div class="card"><h2 class="card-title">WEAPON DISCOVERY</h2><p class="lede">'+WEAPONS.length+' weapons in the camo grind · '+pending.length+' guide discoveries awaiting verified roster data.</p><p class="micro">Latest source check: '+esc(contentIntel.checkedAt?new Date(contentIntel.checkedAt).toLocaleString():'Not run yet')+' · '+contentIntel.sources.filter(s=>s.status==='ok').length+' successful / '+contentIntel.sources.length+' source checks</p>'+pending.map(w=>'<div class="news-item"><span><strong>'+esc(w.name)+'</strong><small>'+esc(w.category)+' · Availability and camo details not verified</small></span><a class="source-link" href="'+esc(w.source)+'" target="_blank" rel="noopener noreferrer">Guide ↗</a></div>').join('')+'<a class="btn small" href="#/weapons">OPEN CAMO GRIND ↗</a> <button id="patchRefreshNow" class="btn small btn-outline">CHECK FOR UPDATES</button> <button class="btn small" data-action="v3-read">MARK CURRENT INTEL READ</button></div>'+
 '<div class="section"><div class="filter-chips">'+CONTENT_CATEGORIES.map(c=>'<button class="chip '+(contentCategory===c?'active':'')+'" data-action="intel-category" data-filter="'+esc(c)+'" aria-pressed="'+(contentCategory===c)+'">'+esc(c)+'</button>').join('')+'</div><input id="contentSearch" class="search" aria-label="Search content updates" placeholder="Search weapons, maps, settings…" value="'+esc(contentSearch)+'"><div id="contentResults">'+contentCards()+'</div></div>';
}
function validIntel(value){
 if(!value||value.schema!==1||!Array.isArray(value.entries)||!Array.isArray(value.weapons)||!Array.isArray(value.sources)||value.entries.length>25000||value.weapons.length>1000)return false;
 const official=(url,kind)=>typeof url==='string'&&url.startsWith('https://www.callofduty.com/')&&new RegExp('^'+kind).test(url.slice('https://www.callofduty.com/'.length));
 const short=s=>typeof s==='string'&&s.length<=1000;
 return value.entries.every(x=>x&&short(x.id)&&short(x.title)&&short(x.date)&&short(x.game)&&short(x.detail)&&['Patch','Announcement'].includes(x.kind)&&Array.isArray(x.categories)&&x.categories.every(c=>CONTENT_CATEGORIES.includes(c))&&official(x.source,'(?:patchnotes|blog)/')&&(!x.patchId||short(x.patchId)))&&value.weapons.every(w=>w&&short(w.id)&&short(w.name)&&short(w.category)&&official(w.source,'guides/modernwarfare4/weapons/'))&&value.sources.every(s=>s&&['ok','error'].includes(s.status));
}
window.MW4ContentFeed={apply(value){if(!validIntel(value)||!Number.isFinite(Date.parse(value.checkedAt))||Date.parse(value.checkedAt)<(Date.parse(contentIntel.checkedAt)||0))return false;contentIntel=value;if(['intel','command','maps','events'].includes(currentPath()))render();return true;}};


const V3_ROUTES=['command','smart','competitive','maps','events','settings-lab'];
function cleanCompanion(raw){
 const x=raw&&typeof raw==='object'?raw:{};
 const num=(n,max)=>Number.isFinite(Number(n))?Math.max(0,Math.min(max,Number(n))):0;
 const sessions=(Array.isArray(x.sessions)?x.sessions:[]).filter(s=>s&&typeof s.id==='string'&&typeof s.weapon==='string'&&WEAPONS.some(w=>w.id===s.weapon)&&['MW4','Warzone','DMZ'].includes(s.mode)&&/^\d{4}-\d{2}-\d{2}$/.test(s.day)&&Number.isFinite(Date.parse(s.day))).slice(-1000).map(s=>({id:s.id.slice(0,100),weapon:s.weapon,mode:s.mode,day:s.day,minutes:num(s.minutes,1440),kills:num(s.kills,10000),camos:num(s.camos,18)}));
 const profiles={};for(const mode of ['MW4','Warzone','DMZ']){const p=x.profiles?.[mode];if(p&&typeof p==='object')profiles[mode]={name:String(p.name||'Custom').slice(0,80),horizontal:String(p.horizontal||'').slice(0,30),vertical:String(p.vertical||'').slice(0,30),ads:String(p.ads||'').slice(0,30),fov:String(p.fov||'').slice(0,30),notes:String(p.notes||'').slice(0,1000)};}
 return {sessions,profiles,seen:[...new Set((Array.isArray(x.seen)?x.seen:[]).filter(s=>typeof s==='string'&&s.length<=160))].slice(-25000),goal:Math.max(1,Math.round(num(x.goal||10,100)))};
}
function localDay(date=new Date()){return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');}
function sessionSummary(sessions){const minutes=sessions.reduce((n,s)=>n+s.minutes,0),kills=sessions.reduce((n,s)=>n+s.kills,0),camos=sessions.reduce((n,s)=>n+s.camos,0);return {minutes,kills,camos,rate:minutes>0?camos/minutes*60:0};}
function grindStreak(sessions){const days=new Set(sessions.filter(s=>s.camos>0).map(s=>s.day));let date=new Date();if(!days.has(localDay(date)))date.setDate(date.getDate()-1);let count=0;while(days.has(localDay(date))){count++;date.setDate(date.getDate()-1);}return count;}
function ttkEstimate(hp,damage,rpm){return hp>0&&damage>0&&rpm>0?(Math.ceil(hp/damage)-1)*60000/rpm:null;}
function v3Stat(label,value,foot=''){return '<div class="stat"><div class="stat-label">'+esc(label)+'</div><div class="stat-value">'+esc(String(value))+'</div><div class="stat-foot">'+esc(foot)+'</div></div>';}
function v3Input(id,label,value='',type='text',extra=''){return '<label class="field-label">'+esc(label)+'<input class="field" id="'+id+'" type="'+type+'" value="'+esc(String(value))+'" '+extra+'></label>';}
function v3WeaponSelect(id,selected=''){return '<select class="select" id="'+id+'" aria-label="Weapon">'+WEAPONS.map(w=>'<option value="'+esc(w.id)+'" '+(w.id===selected?'selected':'')+'>'+esc(w.name)+'</option>').join('')+'</select>';}
function v3Save(next,msg){const before=state.companion;state.companion=cleanCompanion(next);if(!persist()){state.companion=before;return false;}render();notify(msg);return true;}
function v3Link(route,title,body){return '<a class="card" href="#/'+route+'"><h3>'+esc(title)+'</h3><p class="micro">'+esc(body)+'</p><span class="text-link">OPEN ↗</span></a>';}
function renderCommandV3(){const c=state.companion,summary=sessionSummary(c.sessions),unread=contentIntel.entries.filter(x=>!c.seen.includes(x.id)).length;return intro('VERSION 3 / LOCAL-FIRST WORKSPACE','UNIFIED <em>COMMAND CENTER.</em>','Your camo progress, personal performance, maps, events and official changes in one workspace.')+'<div class="stats">'+v3Stat('CAMOS',allCount()+' / '+totalCount())+v3Stat('WEAPONS',WEAPONS.length)+v3Stat('GRIND STREAK',grindStreak(c.sessions)+' days')+v3Stat('UNREAD INTEL',unread,'In-app only')+'</div><div class="grid-2">'+[['smart','Smart Grind','Session log, estimates, daily goals and mastery'],['weapons','Camo Grind','All tracked weapons and prerequisite completion'],['competitive','Competitive Lab','Personal TTK rankings, calculator and balance history'],['maps','Map & Playlist Intel','Searchable official map and mode announcements'],['settings-lab','Settings Lab','Mode-specific personal presets'],['events','Season & Events','Confirmed-date countdowns and announcement archive'],['loadouts','Gunsmith','Attachment and measured movement lab'],['intel','Live Intelligence','Hourly publisher snapshots and discovery'],['mastery','Mastery Roadmap','Account and weapon mastery'],['settings','Backup & Transfer','Export or import progress between devices']].map(x=>v3Link(...x)).join('')+'</div>';}
function grindAdvice(detail){const q=detail.toLowerCase();if(/longshot|long shot|prone|mounted|one.shot/.test(q))return 'Try larger maps or long sightlines; verify the required distance and mode.';if(/behind|hipfire|jump|slide|double kill|without reloading|within 5 seconds|finisher|point.blank/.test(q))return 'Try available close-quarters or respawn playlists for repeated attempts.';return 'Choose a currently available respawn or objective playlist for consistent engagements.';}
function renderSmartV3(){const c=state.companion,sessions=c.sessions,summary=sessionSummary(sessions),today=sessionSummary(sessions.filter(s=>s.day===localDay())),remaining=WEAPONS.reduce((n,w)=>n+CAMOS.length-countWeapon(w),0),gold=WEAPONS.filter(w=>!has(w,'gold')).length,launchRemaining=baseWeapons.filter(w=>!has(w,'harmonic-break')).length;const ranked=rankedWeapons().slice(0,8);
 return intro('PERSONAL GRIND / SESSION LOG','SMART <em>GRIND.</em>','Estimates are based on manually logged sessions, not live game telemetry.')+'<div class="stats">'+v3Stat('WEAPON CAMOS LEFT',remaining)+v3Stat('ESTIMATED HOURS',summary.rate?(remaining/summary.rate).toFixed(1):'Log sessions','Assumes past camo rate continues')+v3Stat('DAILY GOAL',today.camos+' / '+c.goal)+v3Stat('STREAK',grindStreak(sessions)+' days')+'</div><div class="grid-2"><section class="card"><h2 class="card-title">LOG SESSION</h2><p class="micro">Record actual play time, kills and camos earned. Logging does not change checklist progress.</p>'+v3WeaponSelect('v3SessionWeapon',state.focusWeapon||WEAPONS[0]?.id)+v3Input('v3Minutes','Minutes played',30,'number','min="1" max="1440"')+v3Input('v3Kills','Kills',0,'number','min="0" max="10000"')+v3Input('v3Camos','Camos earned',0,'number','min="0" max="18"')+'<button class="btn btn-primary" data-action="v3-log">SAVE SESSION</button></section><section class="card"><h2 class="card-title">PERSONAL TARGET</h2>'+v3Input('v3Goal','Daily camo goal',c.goal,'number','min="1" max="100"')+'<button class="btn" data-action="v3-goal">SAVE GOAL</button><p>'+gold+' weapons need Gold · '+launchRemaining+' launch weapons need Harmonic Break.</p><p>'+summary.kills+' logged kills · '+summary.minutes+' minutes · '+summary.camos+' earned camos</p><a href="#/mastery" class="source-link">Mastery roadmap ↗</a></section></div><section class="section"><h2 class="section-title">RECOMMENDED NEXT OBJECTIVES</h2><div class="item-list">'+ranked.map(({w,objective})=>'<article class="card"><h3>'+esc(w.name)+' · '+esc(objective.label)+'</h3><p>'+esc(objective.detail)+'</p><p class="micro">'+esc(grindAdvice(objective.detail))+' Heuristic, not a verified live playlist recommendation.</p><a href="#/weapon/'+esc(w.id)+'" class="source-link">Track camo ↗</a></article>').join('')+'</div></section><section class="section"><h2 class="section-title">RECENT SESSIONS</h2><div class="item-list">'+(sessions.slice(-20).reverse().map(s=>'<article class="card"><strong>'+esc(WEAPONS.find(w=>w.id===s.weapon)?.name||s.weapon)+' · '+esc(s.mode)+'</strong><p class="micro">'+esc(s.day)+' · '+s.minutes+' min · '+s.kills+' kills · '+s.camos+' camos</p><button class="btn small" data-action="v3-delete-session" data-session="'+esc(s.id)+'">REMOVE</button></article>').join('')||'<p class="micro">No sessions logged.</p>')+'</div></section>';
}
let v3BalanceWeapon='',v3MapQuery='';
function renderCompetitiveV3(){const w=WEAPONS.find(x=>x.id===v3BalanceWeapon)||WEAPONS[0];const stats=WEAPONS.map(w=>({w,ttk:measurement(w).ttkMs})).filter(x=>x.ttk!==null&&x.ttk>0).sort((a,b)=>a.ttk-b.ttk);const history=patchesForWeapon(w,'',state.mode,{}).slice(0,20);return intro('MEASURED DATA / COMPETITIVE TOOLS','COMPETITIVE <em>LAB.</em>','Personal measurements are not global meta rankings. Compare only equivalent range, health, hit location and mode.')+'<div class="grid-2"><section class="card"><h2 class="card-title">TTK CALCULATOR</h2>'+v3Input('v3HP','Target health',100,'number','min="1" max="10000"')+v3Input('v3Damage','Damage per shot','','number','min="0.01" step="any"')+v3Input('v3RPM','Rounds per minute','','number','min="1" step="any"')+'<button class="btn btn-primary" data-action="v3-ttk">CALCULATE</button><p id="v3TTKResult" role="status" class="micro">Enter measured or verified damage and fire rate.</p><p class="micro">Ideal continuous fire; excludes ADS, projectile travel, burst delay and reloads.</p></section><section class="card"><h2 class="card-title">PERSONAL TTK LEADERBOARD · '+esc(state.mode)+'</h2>'+(stats.length?stats.map((x,i)=>'<p>'+ (i+1)+'. '+esc(x.w.name)+' · '+x.ttk+' ms</p>').join(''):'<p>No measured TTK values yet.</p>')+'<a class="btn small" href="#/compare">ENTER MEASUREMENTS</a> <a class="btn small" href="#/loadouts">BUILD / MOVEMENT LAB</a></section></div><section class="section card"><h2 class="card-title">WEAPON CHANGE HISTORY</h2>'+v3WeaponSelect('v3BalanceWeapon',w.id)+'<p class="micro">Patch mentions, not automatically inferred buffs or nerfs. Read the original notes.</p>'+ (history.map(p=>'<p><a class="source-link" href="#/patch/'+esc(p.id)+'">'+esc(p.title)+' ↗</a></p>').join('')||'<p>No matching notes in this mode.</p>')+'<a class="btn small" href="#/doctor">CHECK SAVED BUILDS</a></section>';
}
function v3IntelCards(rows){return '<div class="item-list">'+(rows.slice(0,60).map(x=>'<article class="card"><div class="summary-mini">'+tag(x.kind,'blue')+tag(x.game)+'</div><h3>'+esc(x.title)+'</h3><p class="micro">'+esc(x.date)+' · '+esc(x.detail)+'</p><a class="source-link" href="'+esc(x.source)+'" target="_blank" rel="noopener noreferrer">Official source ↗</a></article>').join('')||'<p class="micro">No matching published entries.</p>')+'</div>';}
function mapRows(){const q=v3MapQuery.trim().toLowerCase();return contentIntel.entries.filter(x=>x.categories.some(c=>c==='Maps'||c==='Modes & playlists')&&(!q||[x.title,x.detail,x.game].join(' ').toLowerCase().includes(q)));}
function renderMapsV3(){return intro('MAPS / PLAYLISTS','MAP & <em>PLAYLIST INTEL.</em>','Official map and playlist changes. No unverified map layouts or live rotation claims.')+'<input id="v3MapSearch" class="search" aria-label="Search maps and playlists" placeholder="Map, mode or playlist…" value="'+esc(v3MapQuery)+'"><div id="v3MapRows">'+v3IntelCards(mapRows())+'</div><a href="#/intel" class="source-link">All content intelligence ↗</a>';}
const V3_EVENTS=[{name:'Season 1 Reloaded',start:'2026-12-02',end:null},{name:'Free Trial',start:'2026-12-18',end:'2026-12-21'}];
function eventLabel(e){const now=localDay();return now<e.start?Math.ceil((Date.parse(e.start)-Date.parse(now))/86400000)+' calendar days until start':e.end&&now>e.end?'Ended':e.end?Math.ceil((Date.parse(e.end)-Date.parse(now))/86400000)+' calendar days until listed end':'Start date passed; end not confirmed';}
function renderEventsV3(){const rows=contentIntel.entries.filter(x=>x.categories.includes('Seasons & events'));return intro('SEASON / EVENT MONITOR','SEASONS & <em>EVENTS.</em>','Date-only countdowns follow published dates, not an assumed release hour. Future end dates remain unknown unless confirmed.')+'<div class="grid-2">'+V3_EVENTS.map(e=>'<article class="card"><h3>'+esc(e.name)+'</h3><p>'+esc(e.start)+(e.end?' – '+esc(e.end):'')+'</p><strong>'+esc(eventLabel(e))+'</strong><p><a class="source-link" href="https://www.callofduty.com/blog/2026/12/call-of-duty-modern-warfare-4-warzone-season-1-reloaded-announcement" target="_blank" rel="noopener">Official announcement ↗</a></p></article>').join('')+'</div><section class="section"><h2 class="section-title">ANNOUNCEMENTS & REWARDS</h2>'+v3IntelCards(rows)+'</section>';}
function renderSettingsV3(){const p=state.companion.profiles[state.mode]||{};return intro('PERSONAL PROFILES / '+state.mode,'SETTINGS <em>LAB.</em>','Save settings from your own game. Presets below are starting-point recommendations; menus and supported values can change.')+'<div class="grid-2"><section class="card"><h2 class="card-title">YOUR '+esc(state.mode)+' PROFILE</h2>'+v3Input('v3ProfileName','Profile name',p.name||'Custom')+v3Input('v3Horizontal','Horizontal sensitivity (game value)',p.horizontal||'')+v3Input('v3Vertical','Vertical sensitivity (game value)',p.vertical||'')+v3Input('v3ADS','ADS multiplier (game value)',p.ads||'')+v3Input('v3FOV','Field of view (game value)',p.fov||'')+'<label class="field-label">NOTES<textarea class="field" id="v3SettingsNotes">'+esc(p.notes||'')+'</textarea></label><button class="btn btn-primary" data-action="v3-profile">SAVE PROFILE</button></section><section class="card"><h2 class="card-title">STARTING POINTS</h2><p>Visibility: disable motion blur and film grain if available; tune brightness for your display.</p><p>Controller: use consistent horizontal and vertical sensitivity; adjust deadzones just above stick drift.</p><p>Performance: prefer stable frame pacing over extreme visual quality; test one change at a time.</p><a href="#/intel" class="source-link">Search official settings changes ↗</a><p class="micro">These are suggestions, not auto-applied game settings.</p></section></div>';}
function renderV3(route){return ({command:renderCommandV3,smart:renderSmartV3,competitive:renderCompetitiveV3,maps:renderMapsV3,events:renderEventsV3,'settings-lab':renderSettingsV3})[route]();}
function v3Action(action,btn){
 const c=state.companion;
 if(action==='v3-log'){const weapon=valueById('v3SessionWeapon'),minutes=Number(valueById('v3Minutes')),kills=Number(valueById('v3Kills')),camos=Number(valueById('v3Camos'));if(!WEAPONS.some(w=>w.id===weapon)||!Number.isInteger(minutes)||minutes<1||minutes>1440||!Number.isInteger(kills)||kills<0||kills>10000||!Number.isInteger(camos)||camos<0||camos>18){notify('Enter valid session values');return;}v3Save({...c,sessions:[...c.sessions,{id:Date.now()+'-'+Math.random().toString(36).slice(2),weapon,mode:state.mode,day:localDay(),minutes,kills,camos}]},'Session saved');return;}
 if(action==='v3-goal'){const goal=Number(valueById('v3Goal'));if(Number.isInteger(goal)&&goal>=1&&goal<=100)v3Save({...c,goal},'Daily goal saved');else notify('Goal must be 1–100');return;}
 if(action==='v3-delete-session'){v3Save({...c,sessions:c.sessions.filter(s=>s.id!==btn.dataset.session)},'Session removed');return;}
 if(action==='v3-ttk'){const hp=Number(valueById('v3HP')),damage=Number(valueById('v3Damage')),rpm=Number(valueById('v3RPM')),ttk=ttkEstimate(hp,damage,rpm);document.getElementById('v3TTKResult').textContent=Number.isFinite(ttk)?Math.ceil(hp/damage)+' shots · '+ttk.toFixed(1)+' ms ideal TTK':'Enter positive finite values';return;}
 if(action==='v3-profile'){const p={name:valueById('v3ProfileName'),horizontal:valueById('v3Horizontal'),vertical:valueById('v3Vertical'),ads:valueById('v3ADS'),fov:valueById('v3FOV'),notes:valueById('v3SettingsNotes')};v3Save({...c,profiles:{...c.profiles,[state.mode]:p}},'Settings profile saved');return;}
 if(action==='v3-read'){v3Save({...c,seen:contentIntel.entries.map(x=>x.id)},'Current intelligence marked read');return;}
}

function renderDashboard(){
const done=allCount(), gold=countTier('gold'),hb=baseWeapons.filter(w=>has(w,'harmonic-break')).length;
return `<section class="hero"><div class="eyebrow">YOUR CALL OF DUTY WORKSPACE</div><h1 class="page-title">Track camos. <em>Build loadouts.</em></h1><p class="lede">Choose your game, mark earned camos, and save your weapon builds. Your progress stays on this device.</p><div class="start-grid"><a class="start-card" href="#/weapons"><strong>Track MW4 camos</strong><span>Browse weapons and check off challenges.</span><b>Open tracker →</b></a><a class="start-card" href="#/loadouts"><strong>Build a loadout</strong><span>Choose a weapon and source-listed attachments.</span><b>Open Gunsmith →</b></a><a class="start-card" href="universal-camo.html"><strong>Other Call of Duty games</strong><span>Choose MWIII, MWII, Black Ops, Mobile and more.</span><b>Choose a game →</b></a></div></section>
${renderFocusBrief()}
<div class="stats"><div class="stat"><div class="stat-label">TOTAL CAMO PROGRESS</div><div class="stat-value">${pct(done,totalCount())}%</div><div class="stat-foot">${done} / ${totalCount()} tracked rewards</div></div><div class="stat"><div class="stat-label">GOLD WEAPONS</div><div class="stat-value">${gold}<span class="micro"> / ${WEAPONS.length}</span></div><div class="stat-foot">Finish all 11 base camos first</div></div><div class="stat"><div class="stat-label">HARMONIC BREAK</div><div class="stat-value">${hb}<span class="micro"> / 33</span></div><div class="stat-foot">Launch arsenal mastery gate</div></div><div class="stat"><div class="stat-label">WEAPONS AVAILABLE</div><div class="stat-value">${WEAPONS.length}</div><div class="stat-foot">${baseWeapons.length} launch + ${WEAPONS.length-baseWeapons.length} seasonal</div></div></div>
<div class="command-banner"><div><div class="eyebrow">INTELLIGENCE / LIVE FEED</div><h2>TACTICAL BRIEFING · ${PATCHES.length} PATCH RECORDS</h2><p>Official MW4 and Warzone updates, with a separate report for each patch. Your tracked camos remain private on this device.</p></div><a href="#/patches" class="btn btn-primary">OPEN PATCH INTEL ↗</a></div><div class="section grid-2"><div class="card"><div class="section-head"><div><h2 class="section-title">Arsenal completion</h2><span class="section-sub">Progress across all nine weapon classes</span></div><a class="text-link" href="#/weapons">View all ↗</a></div>${categories.map(cat=>`<div class="class-progress"><div class="progress-label"><b>${esc(cat)}</b><span>${categoryPct(cat)}% · ${WEAPONS.filter(w=>w.category===cat).length} weapons</span></div>${progressBar(categoryPct(cat))}</div>`).join('')}</div>
<div class="card"><div class="section-head"><div><h2 class="section-title">Latest Intel</h2><span class="section-sub">Official MW4 & Warzone patches</span></div><a class="text-link" href="#/patches">All patches ↗</a></div><div class="item-list">${lastNews().map(p=>`<a href="#/patch/${p.id}" class="news-item"><span>${tag(p.game,p.game==='Warzone'?'blue':'lime')}<strong>${esc(p.title)}</strong><small>${fmtDate(p.date)}</small></span><span style="color:var(--lime)">↗</span></a>`).join('')}</div><div class="tips" style="margin-top:18px"><span style="font-size:22px">◎</span><span><b>Daily patch monitoring:</b> ${UPDATE.lastSuccessfulAt?'Last completed check '+esc(new Date(UPDATE.lastSuccessfulAt).toLocaleString()):'Configured for GitHub Actions; activates after the workflow is enabled.'}</span></div></div></div>
<div class="section"><div class="section-head"><div><h2 class="section-title">Quick Access</h2><span class="section-sub">Your highest-impact actions</span></div></div><div class="milestone-grid"><a class="milestone" href="#/mastery"><div class="eyebrow">01 / OBJECTIVE</div><h3>DIVERGENCE ROADMAP</h3><p>See what you need for Gold, Platinum and Harmonic Break.</p><span class="text-link">Track mastery ↗</span></a><a class="milestone" href="#/loadouts"><div class="eyebrow">02 / GUNSMITH</div><h3>BUILD YOUR LOADOUT</h3><p>Verified category menus, 5-slot limit, Apex rules, and mode-specific saves.</p><span class="text-link">Open builder ↗</span></a><a class="milestone" href="#/settings"><div class="eyebrow">03 / BACKUP</div><h3>SAVE YOUR PROGRESS</h3><p>Export your local camo checklist, challenge counters, focus weapon and loadouts as a JSON file.</p><span class="text-link">Manage data ↗</span></a></div></div>`;
}
function renderFocusBrief(){let x=rankedWeapons()[0],w=WEAPONS.find(t=>t.id===state.focusWeapon)||(x&&x.w);if(!w)return '';let o=nextObjective(w);return `<section class="focus-brief" aria-label="Current grind objective"><div class="focus-beacon"><span class="focus-dot"></span> ACTIVE OBJECTIVE</div><div class="focus-copy"><div class="eyebrow">FOCUS WEAPON / YOUR NEXT OPERATION</div><h2>${esc(w.name)}</h2><p>${o?`NEXT: ${esc(o.label)} · ${esc(o.detail)}`:'All tracked rewards completed for this weapon.'}</p></div><div class="focus-actions"><a class="btn btn-primary" href="#/weapon/${w.id}">CONTINUE GRIND ↗</a><a class="btn btn-outline" href="#/planner">OPEN GRIND PLANNER</a></div></section>`;}
function renderPlanner(){let all=rankedWeapons();let picks=all.filter(x=>missionFilter==='Seasonal'?x.w.season!=='Launch':missionFilter==='Favorites'?favorite(x.w):missionFilter==='Near Gold'?x.done>=6&&x.done<11:missionFilter==='Not Started'?x.done===0:true);if(missionFilter==='Recommended')picks=picks.slice(0,9);else if(missionFilter==='All'||missionFilter==='Seasonal')picks.sort((a,b)=>Number(b.w.season!=='Launch'&&b.w.season!=='Season 1')-Number(a.w.season!=='Launch'&&a.w.season!=='Season 1'));let gold=WEAPONS.filter(w=>has(w,'gold')).length;return `${intro('OPERATIONS / PERSONAL GRIND ROUTE','GRIND <em>PLANNER.</em>','A practical next-action board calculated from your locally saved camo checkmarks. Pin a focus weapon, work toward Gold, and pick up right where you left off.')}<div class="stats planner-stats"><div class="stat"><div class="stat-label">BASE CAMOS COMPLETE</div><div class="stat-value">${WEAPONS.reduce((n,w)=>n+baseDone(w),0)}<span class="micro"> / ${WEAPONS.length*11}</span></div></div><div class="stat"><div class="stat-label">GOLD UNLOCKS</div><div class="stat-value">${gold}<span class="micro"> / ${WEAPONS.length}</span></div></div><div class="stat"><div class="stat-label">WEAPONS IN PROGRESS</div><div class="stat-value">${WEAPONS.filter(w=>baseDone(w)>0&&baseDone(w)<11).length}</div></div><div class="stat"><div class="stat-label">FOCUS TARGET</div><div class="stat-value small-number">${esc(WEAPONS.find(w=>w.id===state.focusWeapon)?.name||'NONE')}</div></div></div><div class="planner-toolbar"><div class="section-head"><div><h2 class="section-title">MISSION QUEUE</h2><p class="section-sub">New midseason weapons first in All and Seasonal; choose Recommended for pinned and near-Gold picks</p></div><span class="tag lime">${picks.length} MISSIONS ${missionFilter==='Recommended'?'/ TOP PICKS':''}</span></div><div class="filter-chips">${['All','Seasonal','Recommended','Favorites','Near Gold','Not Started'].map(f=>`<button type="button" class="chip ${missionFilter===f?'active':''}" data-action="mission-filter" data-filter="${f}" aria-pressed="${missionFilter===f}">${f}</button>`).join('')}</div></div><div class="mission-grid">${picks.length?picks.map(({w,done,objective})=>`<article class="mission-card ${state.focusWeapon===w.id?'focused':''}"><div class="mission-top">${tag(w.category,w.season!=='Launch'?'blue':'subtle')} ${w.season!=='Launch'?tag(w.season,'blue'):''} ${state.focusWeapon===w.id?tag('PINNED','lime'):''}</div><h3>${esc(w.name)}</h3><div class="progress-label"><b>BASE CAMOS</b><b>${done} / 11</b></div>${progressBar(pct(done,11))}<div class="mission-next"><span>UP NEXT</span><strong>${esc(objective.label)}</strong><p>${esc(objective.detail)}</p></div><div class="mission-actions"><button class="btn small ${state.focusWeapon===w.id?'btn-primary':'btn-outline'}" data-action="focus" data-weapon="${w.id}">${state.focusWeapon===w.id?'✓ FOCUSED':'⌖ FOCUS'}</button><a class="btn small" href="#/weapon/${w.id}">TRACK ↗</a><a class="btn small btn-quiet" href="#/build/${w.id}">BUILD ↗</a></div></article>`).join(''):'<div class="empty">Nothing matches this filter. Pick another mission category or mark more camo progress.</div>'}</div><div class="note">Recommendations use your own checklist, not real-time Activision account data. Military weapon levels indicate when challenges become available; only manually checked camos count as completed. Unverified challenge requirements are labelled on each weapon page.</div>`;}
function weaponCard(w){let n=countWeapon(w),value=pct(n,CAMOS.length);return `<article class="weapon-card"><div class="weapon-top">${tag(w.category==='Submachine Guns'?'SMG':w.category==='Assault Rifles'?'ASSAULT RIFLE':w.category.replace(/s$/,''),w.season!=='Launch'?'blue':'subtle')}<button class="favorite ${favorite(w)?'active':''}" data-action="favorite" data-weapon="${w.id}" aria-label="${favorite(w)?'Remove favorite':'Add favorite'}">${favorite(w)?'★':'☆'}</button><button class="favorite focus-toggle ${state.focusWeapon===w.id?'active':''}" data-action="focus" data-weapon="${w.id}" aria-label="${state.focusWeapon===w.id?'Unpin focus weapon':'Pin focus weapon'}" title="Focus weapon">⌖</button></div><h3 class="weapon-name">${esc(w.name)}</h3><div class="weapon-info"><span>${w.season!=='Launch'?esc(w.season.toUpperCase())+' · NEW':'LAUNCH WEAPON'}</span><span>${n} / ${CAMOS.length} CAMOS</span></div>${progressBar(value)}<div class="weapon-bottom"><a class="btn small" href="#/weapon/${w.id}">◫ CAMOS</a><a class="btn small btn-quiet" href="#/build/${w.id}">⚒ BUILD</a></div></article>`;}
function filteredWeapons(){let q=filter.search.trim().toLowerCase();return WEAPONS.filter(w=>(filter.category==='All'||w.category===filter.category)&&(!filter.fav||favorite(w))&&(filter.status==='All'||(filter.status==='Completed'?countWeapon(w)===CAMOS.length:filter.status==='In progress'?countWeapon(w)>0&&countWeapon(w)<CAMOS.length:countWeapon(w)===0))&&(!q||w.name.toLowerCase().includes(q)||w.category.toLowerCase().includes(q))).sort((a,b)=>Number(favorite(b))-Number(favorite(a))||a.name.localeCompare(b.name));}
function weaponFilters(){return `<div class="filters"><input id="weaponSearch" class="search" placeholder="Search all ${WEAPONS.length} weapons…" value="${esc(filter.search)}" aria-label="Search weapons"><select class="select" id="categoryFilter" aria-label="Weapon class"><option value="All">All weapon classes</option>${categories.map(c=>`<option value="${esc(c)}" ${filter.category===c?'selected':''}>${esc(c)}</option>`).join('')}</select><select class="select" id="statusFilter" aria-label="Camo completion">${['All','Not started','In progress','Completed'].map(c=>`<option value="${c}" ${filter.status===c?'selected':''}>${c}</option>`).join('')}</select><button class="btn ${filter.fav?'btn-primary':''}" data-action="favorites">★ ${filter.fav?'FAVORITES':'FAVORITES ONLY'}</button></div><div class="filter-chips">${['All',...categories].map(c=>`<button class="chip ${filter.category===c?'active':''}" data-action="category" data-category="${esc(c)}">${c==='All'?'All '+WEAPONS.length:esc(c)}</button>`).join('')}</div>`;}
function renderWeapons(){return `${intro('ARSENAL DATABASE / '+WEAPONS.length+' WEAPONS','Weapons &amp; <em>camos</em>','Browse the launch and seasonal arsenal. Mark earned camo milestones, follow challenge requirements, or create a build for any weapon.')}${weaponFilters()}<div class="section-head"><h2 class="section-title">Weapons <span id="weaponResultsCount" class="micro"></span></h2><span class="micro">★ Favorites are sorted first</span></div><div class="weapon-grid" id="weaponGrid">${filteredWeapons().map(weaponCard).join('')}</div><div class="note warn" style="margin-top:18px">Challenge labels distinguish official, community-reported and unpublished requirements. Confirm reported requirements in-game.</div>`;}
function camoDetails(w,c){
const modeKey=state.mode==='Warzone'?'warzone':state.mode==='DMZ'?'dmz':'mp';
const reported=w.completionist?.[c.id]?.[modeKey];
if(reported)return {name:c.name,meta:reported,hint:'Community-reported requirement; verify in-game. Existing mastery gates still apply.',confidence:'community'};
if(w.completionist&&c.type==='Prestige'){const requirement=c.id==='pyroclast'?'Prestige this weapon':c.id==='pyroclast-terminus'?'Prestige Master Level '+w.completionist.prestigeTerminus:c.id==='pyroclast-scatter'?'Prestige Master Level 150':'Prestige Master Level 250';return {name:c.name,meta:requirement,hint:'Community-reported prestige milestone',confidence:'community'};}

if(c.type==='Military'){let i=Number(c.id.split('-')[1])-1;let lev=w.military[i];return {name:c.name,meta:lev?`Weapon level ${lev}`:'Level not verified',hint:'Military progression · community-reported level',confidence:lev?'community':'not-published'};}
if(c.type==='Special'){let i=Number(c.id.split('-')[1])-1,s=w.specials[i];let r=state.mode==='Warzone'?s.warzone:state.mode==='DMZ'?s.dmz:s.mp;let fallback=state.mode==='Warzone'?'Warzone requirement not verified':'Requirement not published';return {name:s.name,meta:r||fallback,hint:s.note|| (s.level?'Challenge opens near weapon level '+s.level:'Challenge level unconfirmed'),confidence:r?(s.modeConfidence?.[modeKey]||s.confidence):'not-published'};}
if(c.id==='gold')return {name:'Gold',meta:state.mode==='DMZ'?'100 eliminations in one DMZ deployment':state.mode==='MW4'?'15 eliminations in one Multiplayer match':'Warzone requirement: consult in-game challenge',hint:'Unlock after all eight Military + three Special camos',confidence:'official'};
if(c.id==='platinum')return {name:'Platinum',meta:CLASS_GOALS[w.category][0]+' · check your mode for the required count',hint:'Requires Gold for all required weapons in this class',confidence:'official'};
if(c.id==='harmonic-break')return {name:'Harmonic Break',meta:CLASS_GOALS[w.category][1]+' · check your mode for the required count',hint:'Requires Platinum on all 33 launch weapons',confidence:'official'};
return {name:c.name,meta:'Weapon Prestige reward',hint:'Earned through weapon max-level and prestige progression',confidence:'official'};
}
function camoTile(w,c){const d=camoDetails(w,c),checked=has(w,c.id),trackable=c.type==='Special'||c.type==='Completionist',v=counter(w,c.id),amount=v.target?Math.min(100,Math.round(100*v.value/v.target)):0;return `<div class="camo-block"><button type="button" class="camo-tile ${checked?'done':''}" data-action="camo" data-weapon="${w.id}" data-camo="${c.id}" aria-pressed="${checked}" title="${esc(d.hint)}"><span class="check">${checked?'✓':''}</span><span class="camo-title">${esc(d.name)}</span><span class="camo-meta">${esc(d.meta)}</span><span class="camo-meta provenance">${d.confidence==='official'?'● OFFICIAL':d.confidence==='community'?'◐ COMMUNITY DATA':'○ UNPUBLISHED'}</span></button>${trackable?`<div class="camo-counter"><label>DONE<input type="number" min="0" max="100000" inputmode="numeric" value="${v.value}" data-counter="value" data-weapon="${w.id}" data-camo="${c.id}" aria-label="${esc(d.name)} progress"></label><span class="counter-separator">/</span><label>TARGET<input type="number" min="0" max="100000" inputmode="numeric" value="${v.target||''}" placeholder="—" data-counter="target" data-weapon="${w.id}" data-camo="${c.id}" aria-label="${esc(d.name)} target"></label><div class="counter-bar" role="progressbar" aria-valuenow="${amount}" aria-valuemin="0" aria-valuemax="100" aria-label="Challenge progress"><span style="width:${amount}%"></span></div></div>`:''}</div>`;}
function weaponTabs(w,active){return `<div class="panel-tabs"><a href="#/weapon/${w.id}" class="${active==='camo'?'active':''}">◫ CAMO TRACKER</a><a href="#/build/${w.id}" class="${active==='build'?'active':''}">⚒ LOADOUT BUILDER</a><a href="#/patches">▤ PATCH HISTORY</a></div>`;}
function weaponHeading(w,active){let count=countWeapon(w);return `<a class="back" href="#/weapons">← BACK TO ARSENAL</a><div class="detail-header"><div><div class="eyebrow">WEAPON INTEL / ${esc(w.category.toUpperCase())}</div><h1 class="page-title">${esc(w.name)}</h1><div class="summary-mini">${tag(w.season==='Launch'?'LAUNCH':w.season.toUpperCase(),w.season==='Launch'?'subtle':'blue')}${tag(w.maxLevel?'MAX LVL '+w.maxLevel:'MAX LVL UNVERIFIED')}${tag(count+' / '+CAMOS.length+' CAMOS',count===CAMOS.length?'lime':'subtle')}</div></div><div style="min-width:200px;width:min(100%,290px);align-self:center"><div class="progress-label"><b>COMPLETION</b><b>${pct(count,CAMOS.length)}%</b></div>${progressBar(pct(count,CAMOS.length))}</div></div>${weaponTabs(w,active)}`;}
function renderWeapon(w){if(!w)return renderNotFound();let n=Number(state.levels[w.id]||0);return `${weaponHeading(w,'camo')}<div class="grid-2 detail-grid" style="margin-bottom:15px"><div class="card"><h2 class="card-title">YOUR WEAPON PROGRESS</h2><p class="lede">Mark an earned camo to check all earlier camos on the same track for this weapon. Prestige is separate; unchecking affects only the selected camo. Use Undo to reverse the whole action. Manual challenge counters are unchanged.</p><div class="summary-mini">${tag(state.mode+' CHALLENGES','lime')}${tag('8 MILITARY · 3 SPECIAL · 3 COMPLETIONIST · 4 PRESTIGE')}</div></div><div class="card"><h2 class="card-title">WEAPON LEVEL</h2><div style="display:flex;gap:7px"><input class="field" id="weaponLevel" type="number" min="0" max="999" value="${n}" aria-label="Weapon level"><button class="btn small btn-primary" data-action="sync-level" data-weapon="${w.id}">SAVE LEVEL</button></div><div class="micro" style="margin-top:9px">Save your level for planning. Level thresholds never auto-complete camo challenges.</div></div></div>
<div class="note warn">The camo grind is shared across modes, but required kill counts can differ. ${state.mode==='Warzone'?'Warzone-specific Special challenge counts have not been verified in this starter dataset; check in-game before planning.':'Unverified rows come from community reports, not Activision.'} Platinum and Harmonic Break gates are indicative and may change for seasonal weapons.</div>
${[['Military','MILITARY CAMOS','Eight levels tied to weapon progression'],['Special','SPECIAL CAMOS','Unique challenge requirements per weapon'],['Completionist','COMPLETIONIST CAMOS','Gold, Platinum and Harmonic Break'],['Prestige','WEAPON PRESTIGE','Four Pyroclast rewards']].map(([type,title,subtitle])=>`<section class="camo-group"><div class="camo-group-head"><div><h3>${title}</h3><div class="micro">${subtitle}</div></div><span class="micro">${CAMOS.filter(c=>c.type===type&&has(w,c.id)).length} / ${CAMOS.filter(c=>c.type===type).length}</span></div><div class="camo-grid">${CAMOS.filter(c=>c.type===type).map(c=>camoTile(w,c)).join('')}</div></section>`).join('')}
<div class="card"><h3 class="card-title">Challenge data sources</h3><p class="lede">Official rules: <a class="source-link" target="_blank" rel="noopener" href="https://www.callofduty.com/blog/2026/10/call-of-duty-modern-warfare-4-ready-for-launch-progression-prestige">Call of Duty Progression & Prestige ↗</a>. Community-reported challenge names and levels: <a class="source-link" target="_blank" rel="noopener" href="https://mw4camotracker.com/guides/special-camo-challenges">MW4 Camo Tracker ↗</a>. Missing counts stay unpublished rather than estimated.</p></div>`;}
function renderMastery(){let gold=countTier('gold'),plat=baseWeapons.filter(w=>has(w,'platinum')).length,hb=baseWeapons.filter(w=>has(w,'harmonic-break')).length;
return `${intro('ENDGAME PROGRESSION','THE <em>MASTERY</em> ROADMAP.','Finish the launch arsenal to move from Gold to Platinum, Harmonic Break, and Divergence. Track separate mastery camos in Multiplayer, DMZ, and Warzone.')}
<div class="stats"><div class="stat"><div class="stat-label">GOLD / ALL WEAPONS</div><div class="stat-value">${gold}<span class="micro"> / ${WEAPONS.length}</span></div></div><div class="stat"><div class="stat-label">PLATINUM / LAUNCH</div><div class="stat-value">${plat}<span class="micro"> / 33</span></div></div><div class="stat"><div class="stat-label">HARMONIC / LAUNCH</div><div class="stat-value">${hb}<span class="micro"> / 33</span></div></div><div class="stat"><div class="stat-label">DIVERGENCE ELIGIBLE</div><div class="stat-value">${hb>=33?'YES':'NO'}</div><div class="stat-foot">${Math.max(0,33-hb)} more launch weapons</div></div></div>
<div class="section"><div class="section-head"><div><h2 class="section-title">CLASS CHALLENGE GATES</h2><span class="section-sub">Gold in each weapon class unlocks its Platinum grind</span></div></div><div class="weapon-grid">${categories.map(cat=>{let ws=baseWeapons.filter(w=>w.category===cat),done=ws.filter(w=>has(w,'gold')).length;return `<div class="class-card"><div class="class-title">${esc(cat)} <span style="font-size:13px;color:var(--lime)">${done} / ${ws.length}</span></div>${progressBar(pct(done,ws.length))}<div class="class-hint">Platinum challenge: ${esc(CLASS_GOALS[cat][0])}<br>Harmonic Break: ${esc(CLASS_GOALS[cat][1])}</div><button class="btn small" data-action="set-class" data-category="${esc(cat)}">VIEW CLASS WEAPONS ↗</button></div>`;}).join('')}</div></div>
<div class="section"><div class="section-head"><div><h2 class="section-title">ACCOUNT-WIDE CAMOS</h2><span class="section-sub">Check once per account, not once per weapon</span></div></div><div class="milestone-grid">${ACCOUNT.map(c=>{let done=!!state.accounts[c.id];return `<div class="milestone ${done?'complete':''}"><div style="display:flex;justify-content:space-between;align-items:center">${tag(c.mode,c.mode==='Warzone'?'blue':c.mode==='MW4'?'lime':c.mode==='DMZ'?'gold':'subtle')}<span class="smallcaps">${done?'COMPLETED':'UNLOCKED? TRACK BELOW'}</span></div><h3>${esc(c.name)}</h3><p>${esc(c.desc)}</p><button class="btn small ${done?'btn-primary':'btn-outline'}" data-action="account" data-camo="${c.id}">${done?'✓ COMPLETED':'MARK COMPLETE'}</button></div>`;}).join('')}</div><div class="note">The Divergence requirement is 33 Harmonic Break completions from the 33 launch weapons. Seasonal additions remain independently trackable. An unlocked account camo is never checked automatically: confirm it in-game first.</div></div>`;}
function renderLoadouts(){
  const saved = Object.keys(state.builds).filter(k=>k.split('|').length>=2).length;
  const importPanel='<section class="share-import card" aria-label="Import MW4Camo share code"><div class="eyebrow">SHARED BLUEPRINTS</div><h2 class="card-title">IMPORT A LOADOUT LAB CODE</h2><p>Paste an MW4C1 or MW4C2 website code or share link to load the exact weapon and named attachments. In-game MW4 codes are a different format.</p><div class="share-import-actions"><input class="field" id="shareImportInput" maxlength="8192" autocomplete="off" spellcheck="false" placeholder="Paste website code or share link"><button class="btn btn-primary" data-action="import-share">IMPORT INTO LAB</button></div></section>';
  return `${intro('GUNSMITH / WEAPON ENGINE','THE <em>LOADOUT</em> LAB.','Build for low recoil, fast TTK, long-range control, mobility, stealth and more. Select any tracked MW4 weapon; save each goal separately for Warzone, MW4 or DMZ.')}
  ${importPanel}
  <div class="v15-quick-links"><a href="#/class-builder" class="btn btn-primary">▣ COMPLETE LOADOUT</a><a href="#/compare" class="btn btn-outline">≍ WEAPON COMPARISON</a><a href="#/doctor" class="btn btn-outline">✦ PATCH LOADOUT DOCTOR</a></div><div class="intel-grid"><div class="intel-mini"><div class="smallcaps">BUILD MODES</div><div class="number">11</div><small>Eleven goals with one-click compatible suggestions</small></div><div class="intel-mini"><div class="smallcaps">COMPATIBLE WEAPONS</div><div class="number">${WEAPONS.length}</div><small>Weapon-specific categories and Apex slots · ${GUNSMITH.items.length} reported options${GUNSMITH.arsenalSynced?' (expanded)':' (starter set)'}</small></div><div class="intel-mini"><div class="smallcaps">YOUR SAVED BUILDS</div><div class="number">${saved}</div><small>Preserved locally. Export in Data & Settings.</small></div></div>
  <div class="command-banner"><div><div class="eyebrow">WEAPON LAB / START A BUILD</div><h2>SELECT YOUR WEAPON</h2><p>Select a weapon and one of eleven build goals, then choose from its listed attachment categories and named options. No typing attachment names.</p></div><select class="select" id="loadoutWeaponSelect" aria-label="Select weapon"><option value="">Choose any weapon...</option>${WEAPONS.map(w=>`<option value="${w.id}">${esc(w.name)} · ${esc(w.category)}</option>`).join('')}</select></div>
  <div class="section"><div class="section-head"><h2 class="section-title">GOALS / TUNING PROFILES</h2><span class="section-sub">${WEAPONS.length} weapons · ${WEAPONS.filter(w=>gunSpec(w).types.length>0).length} configurable · ${WEAPONS.filter(w=>gunSpec(w).types.length===0).length} without verified Gunsmith</span></div><div class="templates">${Object.keys(TEMPLATES).map(g=>`<div class="template-card"><strong>${esc(g)}</strong><span>${esc(TEMPLATES[g])}</span></div>`).join('')}</div></div>
  <div class="section-head section"><h2 class="section-title">SOURCED STARTER BUILDS</h2><span class="section-sub">Named attachments only where independently published</span></div><div class="weapon-grid">${SEEDS.filter(s=>s.mode===state.mode).map(s=>{let w=WEAPONS.find(w=>w.id===s.weapon);if(!w)return '';return `<article class="weapon-card"><div class="weapon-top">${tag(w.category,'blue')}${tag('SOURCED EXAMPLE')}</div><h3 class="weapon-name">${esc(w.name)}</h3><p class="lede">${esc(s.name)}</p><div class="micro">${Object.keys(s.slots).length} named attachments · ${fmtDate(s.updated)}</div><div class="weapon-bottom"><a class="btn small btn-primary" href="#/build/${w.id}">OPEN GUNSMITH ↗</a></div></article>`;}).join('')||'<div class="empty">No verified named examples for this mode. All weapons still have strategy-driven builders.</div>'}</div>
  <div class="note warn">Strategy priorities are not measured recoil, damage or TTK data. “Low recoil” does not guarantee zero recoil, and Fast TTK does not claim a mathematically fastest attachment combination.</div>`;
}
function goalId(w){return w.id+'|'+state.mode;}
function activeGoal(w){let g=state.activeGoals[goalId(w)]||'Balanced';return Object.hasOwn(TEMPLATES,g)?g:'Balanced';}
function buildKey(w){return goalId(w)+'|'+activeGoal(w);}
function getBuild(w){return state.builds[buildKey(w)]||(activeGoal(w)==='Balanced'?state.builds[goalId(w)]:null)||null;}
function getSeed(w,mode){return SEEDS.find(s=>s.weapon===w.id&&s.mode===mode)||null;}
function gunSpec(w){return GUNSMITH.specs[w.id]||{types:[],source:'unknown',apex:null,blocked:[],apexOptions:[]};}
function apexOptions(w){const spec=gunSpec(w);return Array.isArray(spec.apexOptions)?spec.apexOptions:(spec.apex?[{name:spec.apex,blocked:spec.blocked||[],blockedVerified:(spec.blocked||[]).length>0,unlock:'Max weapon level'}]:[]);}
function activeApex(w,b){if(!b?.apex)return null;const list=apexOptions(w),requested=String(b.apexName||gunSpec(w).apex||list[0]?.name||'');return list.find(option=>option.name===requested)||null;}
function availableTypes(w,apex=false,apexName=''){const spec=gunSpec(w),selected=activeApex(w,{apex,apexName});return spec.types.filter(type=>!selected||!(selected.blocked||[]).includes(type));}
function renderApexSelector(w,b){const options=apexOptions(w),selected=activeApex(w,b);return `<div class="gs-apex-box apex-selector"><div class="gs-apex-content"><div class="gs-apex-label">APEX ATTACHMENT <span>EXTRA SLOT · SELECT ONE</span></div><label class="gs-mini-label" for="gsApexSelect">CHOOSE APEX MODIFICATION<select class="select" id="gsApexSelect" aria-label="Choose Apex attachment for ${esc(w.name)}" ${options.length?'':'disabled'}><option value="">None — no Apex equipped</option>${options.map(option=>`<option value="${esc(option.name)}" ${selected?.name===option.name?'selected':''}>${esc(option.name)}${option.availability==='Season 1 in-season event'?' · Season 1 event':''}</option>`).join('')}</select></label><p class="micro">${options.length?`${options.length} Apex option${options.length===1?'':'s'} recorded. Choose only one; it does not use a standard attachment slot.`:'No sourced Apex attachment is listed for this weapon.'}</p>${selected?`<div class="gs-apex-detail"><strong>${esc(selected.name)}</strong><p>${esc(selected.unlock||'Unlock details not verified')} · ${esc(selected.availability||'Availability unknown')}</p><p>${selected.blockedVerified?`Blocks: ${esc(selected.blocked.join(', '))}.`:'No confirmed slot restriction data for this Apex; verify in the game.'}</p>${selected.source?`<a class="source-link" href="${esc(selected.source)}" target="_blank" rel="noopener noreferrer">Official Apex source ↗</a>`:''}</div>`:''}</div></div>`;}

function namedOptions(w,type){return (GUNSMITH.items||[]).filter(item=>item.type===type&&item.weapons.includes(w.id));}
function validRows(w,slots,apex=false,apexName=''){const out={};for(const [type,value] of Object.entries(slots||{})){if(!availableTypes(w,apex,apexName).includes(type)||Object.keys(out).length>=5||Object.hasOwn(out,type))continue;const raw=String(value||'').slice(0,100);const match=namedOptions(w,type).find(x=>x.name.toLowerCase()===raw.toLowerCase());out[type]=match?match.name:raw;}return out;}
const GOAL_SLOT_ORDER = {
  'Balanced':['Muzzle','Underbarrel','Barrel','Magazine','Optic','Stock','Rear Grip','Laser','Ammunition','Comb','Bolt','Trigger Action','Guard','Fire Mods','Cylinder'],
  'Fast TTK':['Barrel','Ammunition','Muzzle','Underbarrel','Rear Grip','Laser','Magazine','Optic','Stock','Bolt','Trigger Action','Comb'],
  'Low Recoil':['Muzzle','Underbarrel','Stock','Rear Grip','Barrel','Optic','Laser','Ammunition','Magazine','Comb','Bolt'],
  'Aggressive':['Rear Grip','Stock','Laser','Barrel','Magazine','Muzzle','Underbarrel','Optic','Trigger Action','Bolt','Comb'],
  'Long Range':['Barrel','Optic','Muzzle','Ammunition','Underbarrel','Stock','Rear Grip','Comb','Bolt','Magazine'],
  'Hipfire':['Laser','Stock','Rear Grip','Underbarrel','Magazine','Muzzle','Barrel','Ammunition','Trigger Action'],
  'Stealth':['Muzzle','Laser','Stock','Barrel','Rear Grip','Ammunition','Optic','Magazine'],
  'Quickscope':['Optic','Laser','Rear Grip','Stock','Bolt','Barrel','Muzzle','Comb','Trigger Action'],
  'Squad Support':['Magazine','Underbarrel','Muzzle','Barrel','Ammunition','Stock','Optic','Rear Grip'],
  'Max Speed':['Stock','Rear Grip','Barrel','Laser','Magazine','Muzzle','Underbarrel','Optic'],
  'Speed + Control':['Stock','Rear Grip','Muzzle','Underbarrel','Barrel','Magazine','Laser','Optic']
};
function goalAffinity(item,goal){
 const goals=Array.isArray(item.goals)?item.goals:[];
 if(goals.includes(goal))return 6;
 if(goal==='Max Speed')return goals.includes('Aggressive')?4:goals.includes('Hipfire')?2:0;
 if(goal==='Speed + Control'){
  const stability=['Muzzle','Underbarrel'].includes(item.type);
  return Number(goals.includes('Low Recoil'))*(stability?4:2)+Number(goals.includes('Aggressive'))*(stability?2:4)+Number(goals.includes('Balanced'));
 }
 return 0;
}
function generateSlots(w,goal,apex=false,apexName=''){let types=availableTypes(w,apex,apexName),chosen={};let order=GOAL_SLOT_ORDER[goal]||GOAL_SLOT_ORDER.Balanced;
  for(const type of order){if(Object.keys(chosen).length>=5)break;if(!types.includes(type))continue;let options=namedOptions(w,type);if(!options.length)continue;options=[...options].sort((a,b)=>goalAffinity(b,goal)-goalAffinity(a,goal)||Number(b.sourceType==='official')-Number(a.sourceType==='official')||a.name.localeCompare(b.name));chosen[type]=options[0].name;}
  return chosen;
}
function defaultSlots(w){let seed=getSeed(w,state.mode),goal=activeGoal(w);if(goal==='Balanced'&&seed){return validRows(w,seed.slots,false);}return generateSlots(w,goal,false);}
function currentBuild(w){const stored=builderDrafts[buildKey(w)]||getBuild(w);if(stored){const selected=activeApex(w,stored),apex=!!selected,apexName=selected?.name||'';return {...stored,apex,apexName,slots:validRows(w,stored.slots,apex,apexName)};}return {name:w.name+' · '+activeGoal(w)+' / '+state.mode,template:activeGoal(w),slots:defaultSlots(w),apex:false,apexName:'',perks:'',tactical:'',lethal:'',notes:'',userSaved:false};}
function stashDraft(w,changes={}){const b=collectBuild(w);builderDrafts[buildKey(w)]={...b,...changes,userSaved:false};}
function rerenderPreservePosition(){const scroll=window.scrollY;render();window.scrollTo({top:scroll,behavior:'instant'});}
function rerenderBuilderPreservePosition(){rerenderPreservePosition();}
function optionStatus(item){return item.sourceType==='official'?'Official name · reported compatibility':'Community-reported';}
function renderSlotRows(w,b){let spec=gunSpec(w),slots=Object.entries(validRows(w,b.slots,b.apex,b.apexName)),allowed=availableTypes(w,b.apex,b.apexName),used=slots.map(([type])=>type);
  if(!allowed.length)return `<div class="gs-empty"><strong>NO TRADITIONAL GUNSMITH</strong><p>Launchers and melee weapons do not support standard attachments. You can still track their camouflages.</p></div>`;
  return `<div class="gs-slot-list" id="gsSlotList">${slots.map(([type,value],index)=>{
    let opts=namedOptions(w,type),legacy=value&&!opts.some(x=>x.name===value),item=opts.find(x=>x.name===value),remaining=allowed.filter(x=>x===type||!used.includes(x));
    return `<div class="gs-slot-row" data-slot-row="${index}"><div class="gs-slot-number">${String(index+1).padStart(2,'0')}</div><div class="gs-slot-fields"><label class="gs-mini-label">ATTACHMENT CATEGORY<select class="select gs-type" data-gs-index="${index}" aria-label="Attachment category ${index+1}">${remaining.map(t=>`<option value="${esc(t)}" ${type===t?'selected':''}>${esc(t)}</option>`).join('')}</select></label><label class="gs-mini-label">COMPATIBLE ATTACHMENT<select class="select gs-item" data-gs-index="${index}" aria-label="Attachment choice for ${esc(type)}"><option value="">— Choose attachment —</option>${legacy?`<option selected value="${esc(value)}">${esc(value)} (legacy · unverified)</option>`:''}${opts.map(item=>`<option value="${esc(item.name)}" ${item.name===value?'selected':''}>${esc(item.name)}</option>`).join('')}</select></label><div class="gs-item-context">${item?`<span class="gs-proof ${item.sourceType==='official'?'is-official':''}">${optionStatus(item)}</span><span>${esc(item.goals.join(' · '))}</span><a href="${esc(item.source)}" target="_blank" rel="noopener noreferrer">Source ↗</a>`:legacy?'<span class="gs-proof">Legacy selection • not confirmed in this catalog</span>':opts.length?`<span>${opts.length} reported compatible options for ${esc(w.name)}</span>`:'<span>Names for this category are not yet confirmed for this weapon</span>'}</div></div><button type="button" class="gs-remove" data-action="gs-remove" data-weapon="${w.id}" data-index="${index}" aria-label="Remove ${esc(type)} attachment" title="Remove attachment">×</button></div>`;}).join('')}</div><div class="gs-slot-actions"><button class="btn btn-outline small" data-action="gs-add" data-weapon="${w.id}" ${slots.length>=5||allowed.every(type=>used.includes(type))?'disabled':''}>+ ADD ATTACHMENT</button><button class="btn btn-outline small" data-action="gs-generate" data-weapon="${w.id}">✦ BUILD FOR ${esc(activeGoal(w).toUpperCase())}</button><button class="btn btn-quiet small" data-action="gs-clear" data-weapon="${w.id}" ${slots.length===0?'disabled':''}>CLEAR ALL</button></div><div class="gs-slot-footer"><strong>${slots.filter(x=>x[1]).length}<span> / 5</span></strong> named attachments equipped <span class="gs-slot-footnote">${slots.length} standard categories used · one item per category</span></div>`;
}
function weaponPatchMentions(w){let name=w.name.toLowerCase(),patterns=[name,name.replaceAll('-',' ')];return PATCHES.filter(p=>(p.sections||[]).some(s=>(s.points||[]).some(t=>patterns.some(pattern=>t.toLowerCase().includes(pattern))))).slice(0,3);}

function activeModeOptions(){return INTEL.options?.[state.mode]||{perks:[[],[],[]],tactical:[],lethal:[],field:[]};}
function safeDateTime(text){let date=Date.parse(text||'');return Number.isFinite(date)?date:0;}
function patchMatchLines(p,w,build={}){
 const names=[w.name.toLowerCase(),w.name.toLowerCase().replaceAll('-',' ')];
 const equipped=Object.values(build.slots||{}).map(x=>String(x||'').trim().toLowerCase()).filter(x=>x.length>3);
 const rows=[];
 for(const section of p.sections||[])for(const point of section.points||[]){
  const line=String(point||''),text=line.toLowerCase();
  const kind=names.some(n=>text.includes(n))?'Weapon':equipped.some(n=>text.includes(n))?'Attachment':/\balll? (ballistic|bullet) weapons\b/.test(text)?'Global':null;
  if(kind)rows.push({kind,line});
 }
 return rows;
}
function patchModeMatches(mode,p){return mode==='Warzone'?p.game==='Warzone':p.game==='MW4';}
function patchesForWeapon(w,since='',mode=state.mode,build={}){
 const date=safeDateTime(since);
 return PATCHES.filter(p=>patchModeMatches(mode,p)&&(!date||safeDateTime(p.date+'T23:59:59Z')>=date)&&patchMatchLines(p,w,build).length).sort((a,b)=>b.date.localeCompare(a.date));
}
function reviewKey(buildKeyValue,patch){return buildKeyValue+'|'+patch.id;}
function pendingReviews(key,w,build){return patchesForWeapon(w,build.savedAt,key.split('|')[1],build).filter(p=>!state.reviewedPatches[reviewKey(key,p)]);}
function doctorSummary(key,w,build){
 const matches=pendingReviews(key,w,build);
 return matches.length?tag(matches.length+' TO REVIEW','gold'):tag('NO MATCHES PENDING','subtle');
}
function renderCommandHub(){
 const entries=Object.entries(state.builds).map(([key,build])=>({key,build,w:WEAPONS.find(w=>w.id===key.split('|')[0])})).filter(x=>x.w);
 const pending=entries.reduce((total,x)=>total+pendingReviews(x.key,x.w,x.build).length,0);
 const focus=WEAPONS.find(w=>w.id===state.focusWeapon)||rankedWeapons()[0]?.w;
 const library=['Warzone','MW4','DMZ'].reduce((total,mode)=>total+classList(mode).length,0);
 const measured=Object.values(state.weaponMeasurements||{}).filter(m=>m&&Object.values(m).some(n=>n!==null&&n!==''&&Number.isFinite(Number(n)))).length;
 const cards=[['✦','PATCH LOADOUT DOCTOR','Review source-linked notes for saved builds','doctor',pending+' pending reviews'],['◎','CAMO ASSISTANT','Set challenge targets and manage your next session','assistant',focus?focus.name:'Choose a focus weapon'],['≍','WEAPON COMPARE','Compare your own tests and official figures','compare',measured+' tested weapon/mode pairs'],['▣','COMPLETE LOADOUTS','Save, duplicate and switch whole operator classes','class-builder',library+' saved classes']];
 return `${intro('COMMAND CENTER / CONNECTED TOOLS','YOUR <em>OPERATOR HUB.</em>','Four tools, one workflow: plan the grind, compare weapons, build your class, then review changes after patches.')}
 <div class="v16-hub-grid">${cards.map(([glyph,title,desc,route,metric])=>`<a class="v16-hub-card" href="#/${route}"><span class="v16-hub-icon">${glyph}</span><div class="eyebrow">${esc(metric)}</div><h2>${title}</h2><p>${desc}</p><span class="v16-link">OPEN TOOL ↗</span></a>`).join('')}</div>
 ${focus?`<section class="card v16-hub-focus"><div><div class="eyebrow">CURRENT GRIND FOCUS</div><h3>${esc(focus.name)}</h3><p class="micro">${countWeapon(focus)} / ${CAMOS.length} tracked rewards complete</p></div><a href="#/assistant" class="btn btn-primary">CONTINUE CAMO ASSISTANT ↗</a></section>`:''}
 <div class="note">Loadout and camo progress stays on this device. Use Settings → Export to back it up. Patch matching is conservative and never guarantees a build is buffed or nerfed.</div>`;
}
function renderDoctor(){
 const all=Object.entries(state.builds).map(([key,build])=>({key,build,w:WEAPONS.find(w=>w.id===key.split('|')[0]),mode:key.split('|')[1]})).filter(x=>x.w);
 const visible=all.filter(x=>(doctorModeFilter==='All'||x.mode===doctorModeFilter)&&(doctorView==='All'||pendingReviews(x.key,x.w,x.build).length));
 const pending=all.reduce((sum,x)=>sum+pendingReviews(x.key,x.w,x.build).length,0);
 return `${intro('ARMORY INTELLIGENCE / PATCH REVIEW','PATCH <em>LOADOUT DOCTOR.</em>','See which saved builds have source-linked weapon or attachment changes. Review records individually or in a group without altering your attachments.')}
 <div class="intel-grid"><div class="intel-mini"><div class="smallcaps">SAVED BLUEPRINTS</div><div class="number">${all.length}</div><small>Weapon builds across all game modes</small></div><div class="intel-mini"><div class="smallcaps">PENDING NOTICES</div><div class="number">${pending}</div><small>Unacknowledged matching change records</small></div><div class="intel-mini"><div class="smallcaps">CHECK STATUS</div><div class="number">${UPDATE.lastSuccessfulAt?'LIVE':'LOCAL'}</div><small>${UPDATE.lastSuccessfulAt?'Last source sync '+esc(UPDATE.lastSuccessfulAt.slice(0,10)):'Patch archive bundled with site'}</small></div></div>
 <div class="v16-toolbar"><div class="filter-chips">${['All','Warzone','MW4','DMZ'].map(m=>`<button data-action="doctor-mode" data-mode="${m}" class="chip ${doctorModeFilter===m?'active':''}" aria-pressed="${doctorModeFilter===m}">${m}</button>`).join('')}</div><label class="field-label">SHOW <select id="doctorView" class="select"><option value="Pending" ${doctorView==='Pending'?'selected':''}>Needs review</option><option value="All" ${doctorView==='All'?'selected':''}>All saved builds</option></select></label></div>
 <div class="note warn">Matches are review prompts—not confirmed buffs, nerfs, or broken attachments. Notes are filtered to the current build's game mode; global changes are included only when the patch explicitly calls them out.</div>
 <div class="v15-stack">${visible.length?visible.map(({key,build,w,mode})=>{
  const matches=pendingReviews(key,w,build),total=patchesForWeapon(w,build.savedAt,mode,build).length,reviewed=total-matches.length;
  return `<section class="card v15-doctor-card"><div class="v15-flex"><div><div class="eyebrow">${esc(mode)} · ${esc(build.template||'Balanced')}</div><h2 class="card-title">${esc(w.name)} / ${esc(build.name||'Custom Blueprint')}</h2><div class="micro">${build.savedAt?'Saved '+esc(new Date(build.savedAt).toLocaleDateString()):'Save date unknown'} · ${reviewed} reviewed</div></div>${doctorSummary(key,w,build)}</div>
   ${matches.length?`<div class="v15-stack">${matches.slice(0,10).map(p=>{const rows=patchMatchLines(p,w,build),top=rows[0];return `<div class="v15-patch-row"><div><strong>${esc(p.title)}</strong> ${tag(top?.kind||'Patch','blue')}<div class="micro">${esc(p.date)} · ${esc((top?.line||'Review original patch notes').slice(0,200))}</div><a href="#/patch/${encodeURIComponent(p.id)}" class="source-link">Summary ↗</a> <a href="${esc(p.source)}" target="_blank" rel="noopener noreferrer" class="source-link">Official source ↗</a></div><button class="btn btn-outline small" data-action="review-patch" data-key="${esc(key)}" data-patch="${esc(p.id)}">REVIEWED ✓</button></div>`;}).join('')}</div><button class="btn btn-primary small" data-action="review-all" data-key="${esc(key)}">MARK ${matches.length} MATCHES REVIEWED</button>`:'<p class="micro">No unreviewed matching updates found for this saved blueprint.</p>'}
   <a class="btn btn-outline small" href="#/build/${esc(w.id)}">EDIT WEAPON BUILD ↗</a></section>`;
 }).join(''):`<div class="empty">${all.length?'No builds match the current filters. Select “All saved builds” to see your archive.':'Save a Gunsmith blueprint to start monitoring patch relevance.'}</div>`}</div>`;
}

function renderBuildAdvisor(w,b){
 const key=buildKey(w),pending=pendingReviews(key,w,b);
 const ranked=Object.entries(b.slots||{}).filter(([t,n])=>Boolean(n)).map(([type,name])=>({type,name,item:namedOptions(w,type).find(x=>x.name===name)}));
 return `<div class="gs-info-panel v15-brief"><div class="eyebrow">SMART GUNSMITH · LOADOUT DOCTOR</div><h3>WHY THESE ATTACHMENTS?</h3><p>Recommendations prioritize <b>${esc(activeGoal(w))}</b>. Results are editorial preferences, not measured TTK or recoil.</p>
 <div class="v15-stack">${ranked.length?ranked.map(row=>`<div class="v15-why"><b>${esc(row.type)}</b><span>${esc(row.name)}</span><small>${row.item?`${row.item.goals.includes(activeGoal(w))?'Matches current tuning goal':'Compatible reported choice'} · ${esc(row.item.sourceType==='official'?'official name':'community report')}`:'Legacy or unverified entry'}</small></div>`).join(''):'<span class="micro">No attachments selected yet.</span>'}</div>
 <div class="v15-flex">${tag(pending.length+' PATCH REVIEWS','gold')}<a href="#/doctor" class="source-link">Review updates ↗</a></div></div>`;
}
function renderCamoAssistant(){
 const focus=WEAPONS.find(w=>w.id===state.focusWeapon),order=rankedWeapons(),target=focus||order[0]?.w;
 const recommendations=order.slice(0,assistantSize);
 const remaining=target?CAMOS.filter(c=>!has(target,c.id)):[];
 const tasks=target?[...remaining.filter(c=>c.type==='Military').slice(0,1),...remaining.filter(c=>c.type==='Special'),...remaining.filter(c=>c.type==='Completionist'),...remaining.filter(c=>c.type==='Prestige')].slice(0,assistantSize):[];
 return `${intro('MISSION CONTROL / PERSONAL ASSISTANT','CAMO <em>ASSISTANT 2.0.</em>','Set progress targets, log challenge events, and pick your current weapon. Counters are manual; marking an earned camo also checks earlier milestones.')}
 <div class="v16-toolbar"><label class="field-label">FOCUS WEAPON<select id="assistantWeapon" class="select"><option value="">Recommended automatically</option>${WEAPONS.map(w=>`<option value="${esc(w.id)}" ${state.focusWeapon===w.id?'selected':''}>${esc(w.name)} · ${esc(w.category)}</option>`).join('')}</select></label><label class="field-label">SESSION SIZE<select id="assistantSize" class="select">${[2,3,5].map(n=>`<option value="${n}" ${assistantSize===n?'selected':''}>${n} objectives</option>`).join('')}</select></label></div>
 ${target?`<section class="card v15-focus"><div class="v15-flex"><div><div class="eyebrow">ACTIVE MISSION</div><h2>${esc(target.name)}</h2><p class="lede">${esc(target.category)} · ${countWeapon(target)} / ${CAMOS.length} camouflages complete</p></div><a class="btn btn-outline small" href="#/weapon/${esc(target.id)}">FULL TRACKER ↗</a></div><div class="v15-stack">${tasks.map(c=>{
  const d=camoDetails(target,c),v=counter(target,c.id),amount=v.target?Math.min(100,Math.round(v.value/v.target*100)):0;
  return `<article class="v16-task"><div class="v16-task-heading"><div><strong>${esc(d.name)}</strong><p class="micro">${esc(d.meta)} · ${d.confidence==='official'?'Official source':d.confidence==='community'?'Community report':'Unverified'}</p></div>${tag(c.type,'subtle')}</div>
  <div class="v16-task-controls"><label class="field-label">PROGRESS<input class="field" type="number" min="0" max="100000" data-task-counter="value" data-weapon="${esc(target.id)}" data-camo="${esc(c.id)}" value="${v.value}"></label><label class="field-label">YOUR TARGET<input class="field" type="number" min="0" max="100000" data-task-counter="target" data-weapon="${esc(target.id)}" data-camo="${esc(c.id)}" value="${v.target}" placeholder="Enter a target"></label><span class="v16-task-percent">${v.target?amount+'%':'Set a target'}</span></div>
  ${v.target?progressBar(amount):''}<div class="v15-task-actions"><button class="btn btn-outline small" data-action="quick-decrease" data-weapon="${esc(target.id)}" data-camo="${esc(c.id)}" ${v.value===0?'disabled':''}>−1</button><button class="btn btn-outline small" data-action="quick-count" data-weapon="${esc(target.id)}" data-camo="${esc(c.id)}">+1 COUNT</button><button class="btn btn-primary small" data-action="assistant-complete" data-weapon="${esc(target.id)}" data-camo="${esc(c.id)}">✓ MARK UNLOCKED</button></div></article>`;
 }).join('')||'<p class="micro">This weapon has no remaining tracked objectives.</p>'}</div></section>`:'<div class="empty">All tracked weapon challenges are complete.</div>'}
 <section class="section"><div class="section-head"><h2 class="section-title">SUGGESTED WEAPONS</h2><span class="section-sub">Pinned and near-Gold weapons first</span></div><div class="v15-stack">${recommendations.map(({w,objective})=>`<article class="v15-recommend"><div><strong>${esc(w.name)}</strong><div class="micro">${esc(objective.label)} · ${baseDone(w)} / 11 base rewards</div></div><button class="btn btn-outline small" data-action="focus" data-weapon="${esc(w.id)}">${w.id===state.focusWeapon?'UNPIN':'FOCUS'}</button><a class="btn small" href="#/weapon/${esc(w.id)}">VIEW ↗</a></article>`).join('')}</div></section>
 <div class="note">Progress counters are manual. A counter reaching its target does not automatically mark a camo unlocked. Challenge requirements vary by mode and may be unverified.</div>`;
}

function gearSelect(id,label,values,current,field=''){
 const items=[...new Set((values||[]).filter(Boolean))];
 if(current&&!items.includes(current))items.unshift(current);
 return `<label class="field-label">${esc(label)}<select id="${id}" class="select"><option value="">Not selected</option>${items.map(text=>`<option value="${esc(text)}" ${current===text?'selected':''}>${esc(text)}</option>`).join('')}</select>${items.length===0?'<span class="micro">No verified named options available for this mode</span>':''}</label>`;
}
function classList(mode){
 const lib=state.classLibrary?.[mode];
 if(Array.isArray(lib)&&lib.length)return lib.filter(x=>x&&typeof x==='object'&&x.id);
 const legacy=state.classConfigs?.[mode];
 return legacy?.savedAt?[{...legacy,id:'legacy-'+mode}]:[];
}
function classByMode(){
 if(classDrafts[state.mode])return classDrafts[state.mode];
 const ids=state.activeClassIds||{},id=ids[state.mode];
 if(id==='')return {};
 const entries=classList(state.mode);
 return entries.find(entry=>entry.id===id)||entries[0]||{};
}
function readClassForm(){
 const get=id=>valueById(id);
 return {name:get('className').slice(0,80)||state.mode+' Class',primary:get('classPrimary'),secondary:get('classSecondary'),perk1:get('classPerk1'),perk2:get('classPerk2'),perk3:get('classPerk3'),tactical:get('classTactical'),lethal:get('classLethal'),field:get('classField'),notes:get('classNotes').slice(0,500)};
}
function preserveClassDraft(){if(currentPath().split('/')[0]==='class-builder'&&document.getElementById('className'))classDrafts[state.mode]=readClassForm();}
function classBlueprintSummary(w){
 if(!w)return 'Choose a weapon';
 const goal=state.activeGoals[w.id+'|'+state.mode]||'Balanced';
 const build=state.builds[w.id+'|'+state.mode+'|'+goal]||state.builds[w.id+'|'+state.mode];
 const count=build?Object.values(build.slots||{}).filter(Boolean).length:0;
 return build?`${count}/5 named attachments · ${goal}`:'No saved Gunsmith setup yet';
}
function renderClassBuilder(){
 const load=classByMode(),sets=activeModeOptions(),perks=sets.perks||[[],[],[]],library=classList(state.mode);
 const active=state.activeClassIds?.[state.mode]??library[0]?.id??'';
 const primaryW=WEAPONS.find(w=>w.id===load.primary),secondaryW=WEAPONS.find(w=>w.id===load.secondary);
 const total=['Warzone','MW4','DMZ'].reduce((n,m)=>n+classList(m).length,0);
 return `${intro('COMPLETE CLASS / MW4 + WARZONE + DMZ','YOUR <em>FULL LOADOUTS.</em>','Save multiple complete operator classes per mode, duplicate favorites, and jump directly into each weapon’s attachment setup.')}
 <div class="v16-toolbar"><div>${tag(state.mode,'lime')} ${tag(total+' SAVED CLASSES','subtle')}</div><div class="filter-chips">${['Warzone','MW4','DMZ'].map(mode=>`<button data-action="mode" data-mode="${mode}" class="chip ${state.mode===mode?'active':''}">${mode}</button>`).join('')}</div></div>
 <section class="card v16-class-library"><div class="v15-flex"><div><h2 class="card-title">CLASS LIBRARY</h2><p class="micro">${library.length} saved in ${esc(state.mode)}. Older single-class saves appear here automatically.</p></div><div class="v16-inline-actions"><button class="btn btn-primary small" data-action="class-new">+ NEW CLASS</button><button class="btn btn-outline small" data-action="class-duplicate" ${!library.length?'disabled':''}>DUPLICATE</button><button class="btn btn-danger small" data-action="class-delete" ${!library.length?'disabled':''}>DELETE</button></div></div>
 <label class="field-label">EDIT SAVED CLASS<select id="classSelect" class="select"><option value="" ${active===''?'selected':''}>New unsaved class</option>${library.map(entry=>`<option value="${esc(entry.id)}" ${active===entry.id?'selected':''}>${esc(entry.name||'Untitled')} · ${esc(entry.primary||'No primary')}</option>`).join('')}</select></label></section>
 <section class="v15-class-grid v16-class-editor"><div class="card v15-stack"><h2 class="card-title">WEAPON SLOTS</h2><label class="field-label">CLASS NAME<input id="className" class="field" maxlength="80" value="${esc(load.name||state.mode+' Operator Class')}"></label>
 <label class="field-label">PRIMARY<select id="classPrimary" class="select"><option value="">Choose primary</option>${WEAPONS.filter(w=>!['Pistols','Launchers','Melee'].includes(w.category)).map(w=>`<option value="${esc(w.id)}" ${w.id===load.primary?'selected':''}>${esc(w.name)} · ${esc(w.category)}</option>`).join('')}</select></label>
 <label class="field-label">SECONDARY<select id="classSecondary" class="select"><option value="">Choose secondary</option>${WEAPONS.filter(w=>w.id!==load.primary).map(w=>`<option value="${esc(w.id)}" ${w.id===load.secondary?'selected':''}>${esc(w.name)} · ${esc(w.category)}</option>`).join('')}</select></label>
 <div class="v16-loadout-weapons">${[[primaryW,'PRIMARY'],[secondaryW,'SECONDARY']].map(([w,label])=>`<div class="v16-loadout-weapon"><span class="smallcaps">${label}</span><strong>${esc(w?.name||'Unassigned')}</strong><span class="micro">${esc(classBlueprintSummary(w))}</span>${w?`<a href="#/build/${esc(w.id)}" class="source-link">EDIT ${label.toLowerCase()} attachments ↗</a>`:''}</div>`).join('')}</div>
 <p class="micro">Saved attachment blueprints remain independent of the class. Opening the Gunsmith does not overwrite a class.</p></div>
 <div class="card v15-stack"><h2 class="card-title">PERKS AND EQUIPMENT</h2>${state.mode==='Warzone'?`<div class="v15-presets"><span class="smallcaps">PLAYSTYLE PRESETS</span><div class="v16-inline-actions">${['Aggressive','Stealth','Squad Support'].map(name=>`<button class="btn btn-outline small" data-action="class-preset" data-preset="${esc(name)}">${esc(name)}</button>`).join('')}</div></div>`:''}<div class="v15-gear-grid">${perks.slice(0,3).map((items,i)=>gearSelect('classPerk'+(i+1),'PERK '+(i+1),items,load['perk'+(i+1)]||'')).join('')}${gearSelect('classTactical','TACTICAL',sets.tactical,load.tactical||'')}${gearSelect('classLethal','LETHAL',sets.lethal,load.lethal||'')}${gearSelect('classField','FIELD UPGRADE',sets.field,load.field||'')}</div><label class="field-label">NOTES<textarea id="classNotes" class="field" rows="3" maxlength="500" placeholder="Your rotation, role, or map notes…">${esc(load.notes||'')}</textarea></label>
 <div class="note warn">Named options are sourced where available and may be incomplete. The MW4 weapon roster is not the full legacy Warzone catalog.</div><a class="source-link" href="${esc(INTEL.optionSource?.[state.mode]||'https://www.callofduty.com/patchnotes')}" target="_blank" rel="noopener noreferrer">Official equipment source ↗</a></div></section>
 <div class="v16-inline-actions section"><button class="btn btn-primary" data-action="save-class">✓ SAVE CLASS</button><button class="btn btn-outline" data-action="copy-class">COPY CLASS</button><button class="btn btn-outline" data-action="clear-class">RESET FIELDS</button></div>`;
}

function measurement(w){const record=measurementDrafts[w.id+'|'+state.mode]||state.weaponMeasurements[w.id+'|'+state.mode]||{};return Object.fromEntries(['ttkMs','adsMs','recoil','rangeM'].map(key=>[key,record[key]!==null&&record[key]!==''&&record[key]!==undefined&&Number.isFinite(Number(record[key]))?Number(record[key]):null]));}
function renderMeasureCard(w){const m=measurement(w),base=INTEL.verifiedWeaponStats?.[w.id];return `<div class="card v15-stat-card"><div class="eyebrow">${esc(w.category)}</div><h2 class="card-title">${esc(w.name)}</h2><div class="v15-fact-grid"><span>MAX LEVEL</span><b>${w.maxLevel||'Unverified'}</b><span>NAMED ATTACHMENTS</span><b>${namedOptionsForWeapon(w)}</b><span>MEASURED TTK</span><b>${m.ttkMs===null?'—':m.ttkMs+' ms'}</b><span>ADS TIME</span><b>${m.adsMs===null?'—':m.adsMs+' ms'}</b><span>YOUR RECOIL SCORE</span><b>${m.recoil===null?'—':m.recoil+' / 10'}</b><span>YOUR EFFECTIVE RANGE</span><b>${m.rangeM===null?'—':m.rangeM+' m'}</b></div>
 <div class="v15-data-source"><b>OFFICIAL PATCH-PUBLISHED VALUES</b>${base?`<div class="v15-fact-grid">${base.facts.map(f=>`<span>${esc(f.label)}</span><b>${f.value} ${esc(f.unit)}</b>`).join('')}</div><a class="source-link" href="${esc(base.source)}" target="_blank" rel="noopener noreferrer">Publisher data (${esc(base.date)}) ↗</a>`:'<p class="micro">No weapon-specific numeric stats available in the verified dataset. Missing data is not estimated.</p>'}</div>
 <div class="v15-gear-grid">${[['ttkMs','YOUR TESTED TTK (MS)'],['adsMs','YOUR TESTED ADS (MS)'],['recoil','YOUR RECOIL SCORE (0–10)'],['rangeM','YOUR EFFECTIVE RANGE (M)']].map(([key,label])=>`<label class="field-label">${label}<input class="field" type="number" min="0" max="${key==='recoil'?10:100000}" step="${key==='recoil'?'0.1':'1'}" data-measure="${key}" data-weapon="${esc(w.id)}" value="${m[key]===null?'':m[key]}" placeholder="Not measured"></label>`).join('')}</div></div>`;}
function renderMeasuredDifferences(a,b){
 const left=measurement(a),right=measurement(b);
 const metrics=[['ttkMs','TTK (ms)','low'],['adsMs','ADS (ms)','low'],['recoil','Recoil score / 10','low'],['rangeM','Effective range (m)','high']];
 return `<section class="card v16-difference"><div class="v15-flex"><div><h2 class="card-title">YOUR TEST DIFFERENCES</h2><p class="micro">Only measurements you entered in this game mode are compared. Smaller TTK, ADS and recoil scores are treated as preferable; larger range as preferable.</p></div>${tag(state.mode,'blue')}</div><div class="v16-delta-rows">${metrics.map(([key,label,direction])=>{const x=left[key],y=right[key],ready=x!==null&&y!==null,delta=ready?Math.abs(x-y):0,leader=!ready?'':x===y?'Tie':(direction==='low'?x<y:x>y)?a.name:b.name;return `<div class="v16-delta-row"><b>${esc(label)}</b><span>${x===null?'—':x}</span><strong>${!ready?'BOTH TESTS NEEDED':leader==='Tie'?'TIE':esc(leader)+' · '+delta.toFixed(key==='recoil'?1:0)+' difference'}</strong><span>${y===null?'—':y}</span></div>`;}).join('')}</div><div class="v16-delta-labels"><span>${esc(a.name)}</span><span>${esc(b.name)}</span></div><p class="micro">The recoil score uses your personal 0–10 scale (lower means easier to control). Comparisons are not official leaderboard or lab measurements.</p></section>`;
}
function renderCompare(){const a=WEAPONS.find(w=>w.id===compareIds[0])||WEAPONS[0],b=WEAPONS.find(w=>w.id===compareIds[1])||WEAPONS[1];
 const picker=(id,value)=>`<select id="${id}" class="select">${WEAPONS.map(w=>`<option value="${esc(w.id)}" ${value===w.id?'selected':''}>${esc(w.name)} · ${esc(w.category)}</option>`).join('')}</select>`;
 return `${intro('SOURCE-AWARE / WEAPON LAB','WEAPON <em>COMPARISON.</em>','Compare two weapons using publisher-confirmed specifications and your own optional in-game tests. No invented damage, recoil or TTK metrics.')}
 <div class="v15-compare-pickers"><label class="field-label">FIRST WEAPON${picker('compareA',a.id)}</label><label class="field-label">SECOND WEAPON${picker('compareB',b.id)}</label></div>
 <div class="v15-class-grid">${renderMeasureCard(a)}${renderMeasureCard(b)}</div>${renderMeasuredDifferences(a,b)}
 <div class="v15-flex section"><button class="btn btn-primary" data-action="save-measures">SAVE YOUR TEST RESULTS</button><button class="btn btn-outline" data-action="swap-compare">⇄ SWAP WEAPONS</button><button class="btn btn-outline" data-action="copy-compare">COPY RESULTS</button></div>
 <div class="note">All user-entered numbers are personal measurements, not official stats. TTK varies by mode, armor, range, hit location and patch. For complete verified numerical comparison more official or carefully tested data is needed.</div>`;
}
function renderMyBuilds(){
  const items=Object.entries(state.builds).map(([key,b])=>{const [id,mode,goal='Balanced']=key.split('|');return {key,b,w:WEAPONS.find(w=>w.id===id),mode,goal};}).filter(x=>x.w);
  items.sort((a,b)=>blueprintSort==='weapon'?a.w.name.localeCompare(b.w.name)||a.goal.localeCompare(b.goal):(Date.parse(b.b.savedAt||'')||0)-(Date.parse(a.b.savedAt||'')||0)||a.w.name.localeCompare(b.w.name));
  const rows=items.map(x=>{
    const search=(x.w.name+' '+x.b.name+' '+x.goal+' '+x.mode).toLowerCase();
    const date=Date.parse(x.b.savedAt||'');
    const when=Number.isFinite(date)?new Date(date).toLocaleDateString():'Imported build';
    return `<article class="build-preset" data-blueprint-card data-mode="${esc(x.mode)}" data-search="${esc(search)}"><div>${tag(x.mode,'blue')} ${tag(x.goal,'lime')}<strong>${esc(x.w.name)} / ${esc(x.b.name)}</strong><small>${Object.values(x.b.slots||{}).filter(Boolean).length} filled attachment slots · ${esc(when)}</small></div><div class="build-actions"><button class="btn btn-outline small" data-action="open-saved" data-key="${esc(x.key)}">EDIT ↗</button><button class="btn btn-outline small" data-action="copy-saved-code" data-key="${esc(x.key)}">COPY WEBSITE CODE</button><button class="btn btn-outline small" data-action="copy-saved-link" data-key="${esc(x.key)}">COPY SHARE LINK</button><button class="btn btn-danger small" data-action="delete-build" data-key="${esc(x.key)}">DELETE</button></div></article>`;
  }).join('');
  const controls=`<div class="blueprint-tools"><label>FIND BLUEPRINTS<input class="field" id="blueprintSearch" type="search" maxlength="120" autocomplete="off" placeholder="Search weapon, name or goal" value="${esc(blueprintQuery)}"></label><label>GAME MODE<select class="field" id="blueprintMode">${['All','MW4','Warzone','DMZ'].map(m=>`<option value="${m}" ${blueprintMode===m?'selected':''}>${m==='All'?'All modes':m}</option>`).join('')}</select></label><label>SORT BY<select class="field" id="blueprintSort"><option value="recent" ${blueprintSort==='recent'?'selected':''}>Recently saved</option><option value="weapon" ${blueprintSort==='weapon'?'selected':''}>Weapon name</option></select></label><output id="blueprintResults" aria-live="polite">${items.length} of ${items.length} shown</output></div>`;
  return `${intro('VAULT / USER BLUEPRINTS','MY <em>BLUEPRINTS.</em>','Your saved blueprints live in this browser. Edit compatible attachments using dropdowns; previous manual entries are preserved as legacy selections.')}
  <div class="command-banner"><div><h2>${items.length} SAVED CONFIGURATIONS</h2><p>MW4 and Warzone builds are stored separately, including each performance goal.</p></div><a class="btn btn-primary" href="#/loadouts">+ CREATE NEW BUILD</a></div>
  ${items.length?controls+'<div class="build-archive">'+rows+'</div><div class="empty blueprint-empty" id="blueprintEmpty" hidden>No saved blueprints match these filters.</div>':'<div class="empty section">You have not saved a blueprint yet. Pick a weapon in the Loadout Lab and select a performance goal.</div>'}`;
}
function updateBlueprintList(){
  const query=blueprintQuery.trim().toLowerCase();
  const cards=[...app.querySelectorAll('[data-blueprint-card]')];
  let visible=0;
  for(const card of cards){const matches=(!query||card.dataset.search.includes(query))&&(blueprintMode==='All'||card.dataset.mode===blueprintMode);card.hidden=!matches;if(matches)visible++;}
  const count=document.getElementById('blueprintResults');if(count)count.textContent=visible+' of '+cards.length+' shown';
  const empty=document.getElementById('blueprintEmpty');if(empty)empty.hidden=visible!==0;
}
function renderGoalComparison(goal,other){const a=GOAL_METRICS[goal],b=GOAL_METRICS[other];return `<div class="compare-columns"><div><span class="smallcaps">CURRENT PROFILE</span><h3>${esc(goal)}</h3></div><div><span class="smallcaps">COMPARE WITH</span><h3>${esc(other)}</h3></div></div><div class="compare-metrics">${GOAL_LABELS.map((label,i)=>`<div class="compare-row"><span>${esc(label)}</span><div class="compare-duo"><span class="compare-bar primary"><i style="width:${a[i]*20}%"></i></span><b>${a[i]}</b><span class="compare-bar secondary"><i style="width:${b[i]*20}%"></i></span><b>${b[i]}</b></div></div>`).join('')}</div><p class="micro">Priority estimates are editorial strategy weights (1–5), not measured in-game weapon stats. Your actual recoil and damage depend on the selected attachments and current patch.</p>`;}

function sharePreview(w,b){
  try{return {code:window.MW4_SHARE.encode({weapon:w.id,mode:state.mode,goal:activeGoal(w),apex:!!b.apex,apexName:activeApex(w,b)?.name||'',slots:b.slots})};}
  catch(error){return {code:'',error:String(error.message||error)};}
}
function savedGameCode(w,b){
  if(!b?.gameCode||!b.gameFingerprint||!window.MW4_SHARE.gameCodeLooksPlausible(b.gameCode))return '';
  const selection={weapon:w.id,mode:state.mode,apex:!!b.apex,apexName:activeApex(w,b)?.name||'',slots:b.slots};
  try{const modern=window.MW4_SHARE.fingerprint(selection)===b.gameFingerprint;const legacy=(!b.apex||selection.apexName===gunSpec(w).apex)&&window.MW4_SHARE.legacyFingerprint(selection)===b.gameFingerprint;return modern||legacy?b.gameCode:'';}catch{return '';}
}
function shareLinkFor(code){const url=new URL(location.href);url.searchParams.set('share',code);url.hash='#/loadouts';return url.toString();}
let pendingSharedCode='';
function importSharedBuild(input){
  let b;
  try{b=window.MW4_SHARE.decode(window.MW4_SHARE.extract(input));}
  catch(error){if(!GUNSMITH.arsenalSynced&&/^Unverified attachment:/.test(String(error.message||error))){pendingSharedCode=input;notify('Waiting for expanded attachment catalog to import this build');return;}throw error;}
  pendingSharedCode='';
  const w=WEAPONS.find(w=>w.id===b.weapon);
  if(!w)throw Error('Weapon missing from current catalog');
  const k=b.weapon+'|'+b.mode;
  state.mode=b.mode;state.activeGoals[k]=b.goal;
  builderDrafts[k+'|'+b.goal]={name:w.name+' · Shared build',template:b.goal,slots:b.slots,apex:b.apex,apexName:b.apexName,perks:'',tactical:'',lethal:'',notes:'Imported from MW4Camo share code',userSaved:false};
  persist();location.hash='#/build/'+w.id;render();notify('Share code loaded. Save blueprint to keep it.');
}
function renderSharePanel(w,b){
  const p=sharePreview(w,b),game=savedGameCode(w,b),valid=!!p.code;
  return '<section class="share-panel" aria-label="Share weapon attachments">'+
  '<div class="eyebrow">03 / SHARE THIS EXACT BUILD</div><h3>WEAPON SHARE CODE</h3>'+
  '<p class="micro">Generated from the exact compatible named attachments above. MW4C2 codes work on this site, NOT in the game. Old MW4C1 codes still import.</p>'+
  '<div class="share-value" aria-label="MW4Camo share code">'+esc(valid?p.code:p.error||'Select valid attachments')+'</div>'+
  '<div class="share-actions"><button class="btn btn-primary" data-action="share-build" data-weapon="'+esc(w.id)+'" '+(valid?'':'disabled')+'>COPY WEBSITE CODE</button>'+
  '<button class="btn btn-outline" data-action="share-link" data-weapon="'+esc(w.id)+'" '+(valid?'':'disabled')+'>COPY SHARE LINK</button></div>'+
  '<div class="share-game"><strong>IN-GAME MW4 IMPORT CODE</strong><p class="micro">The MW4 encoder and attachment IDs are not verified. Paste a real code displayed by the game for this exact build. It is saved as user-supplied, not verified; changing attachments invalidates its association.</p>'+
  '<label class="gs-mini-label" for="gameImportCode">CODE COPIED FROM MW4 GUNSMITH</label>'+
  '<input class="field" id="gameImportCode" maxlength="40" autocomplete="off" spellcheck="false" placeholder="Paste your in-game code" value="'+esc(game)+'">'+
  '<div class="share-actions"><button class="btn btn-outline" data-action="save-game-code" data-weapon="'+esc(w.id)+'" '+(valid?'':'disabled')+'>SAVE GAME CODE</button>'+
  '<button class="btn btn-outline" data-action="copy-game-code" data-weapon="'+esc(w.id)+'" '+(game?'':'disabled')+'>COPY SAVED GAME CODE</button></div>'+
  '<p class="micro">'+(game?'User-supplied code matches these saved attachments':'No matching in-game code saved for these attachments')+'</p></div></section>';
}

function renderBuild(w){
 if(!w)return renderNotFound();
 const goal=activeGoal(w),b=currentBuild(w),spec=gunSpec(w),seed=getSeed(w,state.mode),custom=b.userSaved===true,mentions=weaponPatchMentions(w),count=Object.values(b.slots||{}).filter(Boolean).length,provisional=spec.source!=='official';
 return `${weaponHeading(w,'build')}
 <section class="gs-command" aria-label="Build goal selection"><div class="gs-command-heading"><div><div class="eyebrow">GUNSMITH / ${esc(w.name.toUpperCase())} / ${esc(state.mode.toUpperCase())}</div><h2>BUILD TO YOUR <em>PLAYSTYLE.</em></h2><p>Choose one of eleven goals. Attachment categories, Apex restrictions and named options update for your weapon.</p></div><span class="gs-command-index">11<span> PROFILES</span></span></div><div class="gs-goal-picker" id="goalPicker">${Object.keys(TEMPLATES).map(t=>`<button class="gs-goal ${goal===t?'is-active':''}" data-action="goal" data-weapon="${w.id}" data-goal="${esc(t)}" aria-pressed="${goal===t}"><strong>${esc(t)}</strong><small>${t==='Max Speed'?'RUN + SPRINT':t==='Speed + Control'?'FAST + STABLE':t==='Low Recoil'?'CONTROL':t==='Fast TTK'?'HIT CONSISTENCY':t==='Quickscope'?'ADS + PRECISION':t==='Stealth'?'SUPPRESSION':t==='Squad Support'?'CAPACITY':t==='Hipfire'?'CLOSE RANGE':t==='Aggressive'?'MOVEMENT':t==='Long Range'?'RANGE + VELOCITY':'VERSATILITY'}</small></button>`).join('')}</div></section>
 <section class="gs-workspace"><div class="gs-main"><div class="gs-card-head"><div><div class="eyebrow">01 / CONFIGURE</div><h2>ATTACHMENT <span>WORKBENCH</span></h2></div>${tag(custom?'SAVED BLUEPRINT':provisional?'PROVISIONAL SLOTS':'OFFICIAL SLOT MAP',custom?'lime':'blue')}</div><p class="gs-intro">${esc(TEMPLATES[goal])} ${esc(ROLE[w.category])}</p>
 ${provisional?'<div class="gs-alert">Season 1 slot types are provisional. Compatible attachment names have not yet been verified for this weapon; the site will not offer invented parts.</div>':''}
 <div class="gs-field"><label for="buildName">BLUEPRINT NAME</label><input class="field" id="buildName" maxlength="100" value="${esc(b.name||w.name)}" placeholder="Your loadout name"></div>
 ${renderApexSelector(w,b)}
  <div class="gs-list-head"><div><div class="eyebrow">STANDARD ATTACHMENTS</div><h3>CHOOSE FROM COMPATIBLE OPTIONS</h3></div><span class="gs-slot-counter">${count}/5 SELECTED</span></div>${renderSlotRows(w,b)}
 <div class="gs-class-head"><div class="eyebrow">02 / CLASS DETAILS</div><h3>YOUR EQUIPMENT</h3></div><div class="form-grid gs-form"><label class="field-label">PERKS<input class="field" id="buildPerks" maxlength="300" value="${esc(b.perks||'')}" placeholder="Perks"></label><label class="field-label">TACTICAL<input class="field" id="buildTactical" maxlength="150" value="${esc(b.tactical||'')}" placeholder="Tactical equipment"></label><label class="field-label">LETHAL<input class="field" id="buildLethal" maxlength="150" value="${esc(b.lethal||'')}" placeholder="Lethal equipment"></label></div><label class="field-label gs-notes">FIELD NOTES<textarea class="text-area" id="buildNotes" maxlength="5000" placeholder="Record how this build performs in game, including recoil and damage-range testing">${esc(b.notes||'')}</textarea></label>
 <div class="gs-save-actions"><button class="btn btn-primary" data-action="save-build" data-weapon="${w.id}">✓ SAVE BLUEPRINT</button><button class="btn btn-outline" data-action="copy-build" data-weapon="${w.id}">COPY SETUP</button>${seed?`<button class="btn btn-quiet" data-action="restore-seed" data-weapon="${w.id}">RESTORE PUBLISHED EXAMPLE</button>`:''}</div>${renderSharePanel(w,b)}${renderPerformanceLab(w,b)}<p class="gs-terms">Up to five standard attachments, each from a different category. Only one Apex can be equipped, outside the five standard slots; documented conflicts are removed when selected.</p></div>
 <aside class="gs-aside"><div class="gs-status-panel"><div class="eyebrow">BLUEPRINT TELEMETRY</div><h3>${esc(goal.toUpperCase())}</h3><p>${esc(TEMPLATES[goal])}</p><div class="gs-priorities">${GOAL_LABELS.map((label,i)=>`<div><div><span>${esc(label)}</span><b>${GOAL_METRICS[goal][i]} / 5</b></div><span class="gs-hbar"><i style="width:${GOAL_METRICS[goal][i]*20}%"></i></span></div>`).join('')}</div><p class="gs-status-foot">Editorial priority scores, not measured weapon stats or guaranteed kill time.</p></div>
 <div class="gs-info-panel"><div class="eyebrow">WEAPON DATA / SOURCE</div><h3>${esc(w.name)}</h3><div class="gs-info-metrics"><span>${spec.types.length} available attachment categories</span><span>${namedOptionsForWeapon(w)} reported named choices · ${GUNSMITH.arsenalSynced?'expanded catalog':'starter catalog'}</span><span>${apexOptions(w).length?apexOptions(w).length+' weapon-specific Apex option'+(apexOptions(w).length===1?'':'s'):'Apex not verified'}</span></div><a href="${esc(GUNSMITH.officialSource)}" target="_blank" rel="noopener noreferrer" class="source-link">Official MW4 Gunsmith rules ↗</a><a href="${esc(GUNSMITH.communitySource)}" target="_blank" rel="noopener noreferrer" class="source-link">Reported attachment catalog ↗</a><p>Named attachments from community reports are not a complete, publisher-verified inventory. Availability can change with patches and unlocks.</p></div>
 ${renderBuildAdvisor(w,b)}
 <div class="gs-info-panel"><div class="eyebrow">PATCH CONTEXT</div>${mentions.length?mentions.map(p=>`<a class="gs-patch-link" href="#/patch/${p.id}">${esc(p.title)} ↗</a>`).join(''):'<p>No weapon-specific patch summary matches found in the local archive.</p>'}<a class="btn btn-outline gs-camo-link" href="#/weapon/${w.id}">VIEW CAMO CHALLENGES</a></div></aside></section>
 <section class="compare-panel gs-compare"><div class="compare-title"><div><div class="eyebrow">03 / TRADEOFF PLANNING</div><h2 class="section-title">COMPARE TWO BUILD GOALS</h2></div><label>COMPARE AGAINST<select class="select" id="compareGoal">${Object.keys(TEMPLATES).map(t=>`<option value="${esc(t)}" ${comparisonGoal===t?'selected':''}>${esc(t)}</option>`).join('')}</select></label></div><div id="comparisonBody">${renderGoalComparison(goal,comparisonGoal)}</div></section>`;
}
function namedOptionsForWeapon(w){return (GUNSMITH.items||[]).filter(x=>x.weapons.includes(w.id)).length;}
function filteredPatches(){let q=patchQuery.trim().toLowerCase();return [...PATCHES].filter(p=>(patchFilter==='All'||p.game===patchFilter)&&(!q||[p.title,p.date,p.game,...(p.sections||[]).flatMap(s=>[s.title,...(s.points||[])])].join(' ').toLowerCase().includes(q))).sort((a,b)=>b.date.localeCompare(a.date)||a.id.localeCompare(b.id));}
function patchCard(p){return `<a href="#/patch/${p.id}" class="patch-card"><div class="patch-date">${fmtDate(p.date).replace(', 2026','')}<small>${p.date}</small></div><div>${tag(p.game,p.game==='Warzone'?'blue':'lime')}${p.auto?tag('AUTO-DETECTED','gold'):''}<h3>${esc(p.title)}</h3><p>${(p.sections||[]).length} categorized update sections · official source</p></div><span class="text-link">READ ↗</span></a>`;}
function updatePatchGrid(){let list=document.getElementById('patchList'),count=document.getElementById('patchResultsCount');if(!list)return;let rows=filteredPatches();list.innerHTML=rows.length?rows.map(patchCard).join(''):'<div class="empty">No patch notes match that search. Try a different weapon or category.</div>';if(count)count.textContent=rows.length+' RESULTS';}
function renderPatches(){return `${intro('INTELLIGENCE / OFFICIAL SOURCES','PATCH <em>INTELLIGENCE.</em>','Dedicated MW4 and Warzone patch pages with categorized changes, source links and source check metadata. The shared publisher-source snapshots update hourly; choose your browser refresh interval in Settings.')}
<div class="stats"><div class="stat"><div class="stat-label">TRACKED UPDATES</div><div class="stat-value" id="patchStatTotal">${PATCHES.length}</div><div class="stat-foot">MW4 + Warzone</div></div><div class="stat"><div class="stat-label">MW4 CHANGELOGS</div><div class="stat-value" id="patchStatMW4">${PATCHES.filter(p=>p.game==='MW4').length}</div></div><div class="stat"><div class="stat-label">WARZONE CHANGELOGS</div><div class="stat-value" id="patchStatWarzone">${PATCHES.filter(p=>p.game==='Warzone').length}</div></div><div class="stat"><div class="stat-label">LATEST VERIFIED</div><div class="stat-value" id="patchStatLatest" style="font-size:28px">${fmtDate(PATCHES.reduce((v,p)=>p.date>v?p.date:v,''))}</div></div></div>
<div class="command-banner"><div><div class="eyebrow">SHARED HOURLY INTEL</div><h2>OFFICIAL PATCH SIGNAL</h2><p id="patchMonitorStatus">${UPDATE.lastSuccessfulAt?'Last successful check: '+esc(new Date(UPDATE.lastSuccessfulAt).toLocaleString()):'Workflow configured. Awaiting first successful GitHub Actions run.'} · ${Number(UPDATE.discoveredSources||2)} official source pages monitored.</p></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn btn-primary" id="patchRefreshNow">↻ CHECK FOR UPDATES</button><a class="btn btn-outline" href="https://www.callofduty.com/patchnotes" target="_blank" rel="noopener">CHECK OFFICIAL HUB ↗</a></div></div><div class="patch-toolbar"><div class="filter-chips">${['All','MW4','Warzone'].map(p=>`<button data-action="patch-filter" data-filter="${p}" class="chip ${patchFilter===p?'active':''}">${p==='All'?'All updates':p}</button>`).join('')}</div><label class="patch-search-label"><span>SEARCH PATCH NOTES</span><input id="patchSearch" class="search" value="${esc(patchQuery)}" placeholder="Search weapon, fix, date or update…" aria-label="Search patch notes"></label><span id="patchResultsCount" class="micro">${filteredPatches().length} RESULTS</span></div><div class="patch-layout"><div class="patch-list" id="patchList">${filteredPatches().map(patchCard).join('')}</div><div class="patch-sidebar"><div class="card"><h3 class="card-title">OFFICIAL SOURCES</h3><p class="lede">Source pages from Call of Duty. Our summaries are independently maintained, and the official links contain the full patch notes.</p><div class="divider"></div><a class="source-link" target="_blank" rel="noopener" href="https://www.callofduty.com/patchnotes">CALL OF DUTY PATCH HUB ↗</a><div class="divider"></div><div class="eyebrow">AUTOMATED WATCH</div><p class="lede" style="margin-top:8px">GitHub Actions checks the official MW4 and Warzone patch hub plus tracked article pages hourly, discovers eligible new article links and records dated change sections. Each visitor can choose a separate browser refresh frequency in Data & Settings.</p></div></div></div>`;}
function renderPatch(p){if(!p)return renderNotFound();return `<a class="back" href="#/patches">← ALL PATCH INTELLIGENCE</a><div class="eyebrow">${esc(p.game.toUpperCase())} / PATCH NOTES / ${fmtDate(p.date).toUpperCase()}</div><h1 class="page-title">${esc(p.title)}</h1><div class="summary-mini" style="margin-bottom:20px">${tag(p.game,p.game==='Warzone'?'blue':'lime')}${tag(p.auto?'AUTO-DETECTED OFFICIAL REVISION':'EDITORIAL SUMMARY','subtle')}${tag(fmtDate(p.date))}</div><div class="patch-layout"><article class="patch-article"><h2 class="section-title" style="margin-bottom:20px">PATCH BREAKDOWN</h2>${(p.sections||[]).map(s=>`<section><h3>${esc(s.title)}</h3><ul>${(s.points||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>`).join('')}<div class="patch-summary"><b>Full release notes:</b> this page is a categorized summary and change-detection record, not a complete reproduction of the official document. For every numerical adjustment, mode-specific clarification and complete fix list, use the original official notes.</div><a class="btn btn-primary" href="${esc(p.source)}" target="_blank" rel="noopener">↗ READ COMPLETE OFFICIAL PATCH NOTES</a></article><aside class="patch-sidebar"><div class="card"><h3 class="card-title">PATCH METADATA</h3><div class="smallcaps">DEVELOPER</div><p class="lede">${p.game==='Warzone'?'Raven Software':'Infinity Ward'}</p><div class="divider"></div><div class="smallcaps">DATE</div><p class="lede">${fmtDate(p.date)}</p><div class="divider"></div><div class="smallcaps">CATEGORIES</div><p class="lede">${(p.sections||[]).map(s=>esc(s.title)).join(' · ')}</p><div class="divider"></div><div class="smallcaps">SOURCE</div><a class="source-link" href="${esc(p.source)}" target="_blank" rel="noopener">View full official patch ↗</a></div><a href="#/patches" class="btn btn-outline" style="width:100%">← BACK TO ALL UPDATES</a></aside></div>`;}
function renderSettings(){return `${intro('LOCAL VAULT / OWN YOUR DATA','DATA & <em>SETTINGS.</em>','Your camo progression and custom loadouts live in your browser. Export a backup to move them between devices or keep a permanent copy.')}
<div class="section settings-grid"><section class="card"><h2 class="card-title">EXPORT YOUR PROGRESS</h2><p>Download a JSON backup containing every checked camo, challenge counter, focus weapon, account mastery item, weapon level, favorite, game mode, and custom loadout.</p><button class="btn btn-primary" data-action="export">↓ DOWNLOAD BACKUP</button><button class="btn" data-action="copy-json" style="margin:7px 0 0">▢ COPY JSON</button><div class="note">Exports include your saved data but no Activision login, game account or credentials. Data is not synced with official Call of Duty servers.</div></section>
<section class="card"><h2 class="card-title">IMPORT A BACKUP</h2><p>Load a previous MW4Camo.io v1 backup. This replaces progress on the current device. Export your current save first.</p><label class="btn upload">↑ SELECT JSON FILE <input id="importFile" type="file" accept=".json,application/json"></label><div class="divider"></div><h3 class="card-title">RESET EVERYTHING</h3><p>Remove local progress and custom loadouts from this browser. This cannot be undone without a backup.</p><button class="btn btn-danger" data-action="clear">RESET LOCAL DATA</button></section>
<section class="card"><h2 class="card-title">GAME MODE</h2><p>Mode changes which published requirements are shown on weapon pages and which loadout is edited. Completed camos remain shared across games.</p><div class="filter-chips">${['Warzone','MW4','DMZ'].map(m=>`<button class="chip ${state.mode===m?'active':''}" data-action="mode" data-mode="${m}">${m}</button>`).join('')}</div><div class="smallcaps">LOCAL STORAGE KEY</div><code class="setting-code">${STORE_KEY}</code></section>
<section class="card"><h2 class="card-title">DATA TRANSPARENCY</h2><p>Roster and camo progression rules are based on official Call of Duty publications. Community-sourced Special camo challenges are explicitly labelled and may change. Season 1 camo requirements that have not been verified remain blank.</p><a class="source-link" target="_blank" rel="noopener" href="https://www.callofduty.com/blog/2026/10/call-of-duty-modern-warfare-4-ready-for-launch-progression-prestige">Official camo guide ↗</a><br><a class="source-link" target="_blank" rel="noopener" href="https://mw4camotracker.com/data">Community camo data (CC BY 4.0) ↗</a><p class="micro">v3.3.0 · arsenal coverage · compact detail mode · camo undo · CSV reporting · unified command center · content intelligence · camo cascade · cross-tab draft recovery · mobile UX · vault share links · validated imports · progress save protection · reliable classes and blueprints · verified patch snapshots · safer local saves · searchable Blueprint Vault · multi-Apex Gunsmith · local-first storage · Offline support after first HTTP(S) visit</p></section></div>`;}
function renderNotFound(){return `<div class="empty"><h2 class="section-title">PAGE NOT FOUND</h2><p>That weapon or update is not in this version of MW4Camo.io.</p><a class="btn btn-primary" href="#/dashboard">RETURN TO DASHBOARD</a></div>`;}
function render(){const rosterCount=nav.querySelector('.nav-count');if(rosterCount)rosterCount.textContent=String(WEAPONS.length);let path=currentPath(),[route,param]=path.split('/');let heading=route==='weapon'?'WEAPON / CAMOS':route==='build'?'WEAPON / GUNSMITH':route==='patch'?'PATCH / DETAIL':(route||'dashboard').toUpperCase();document.getElementById('breadcrumb').innerHTML='MW4CAMO <span>/</span> '+esc(heading);document.getElementById('modeText').textContent=state.mode.toUpperCase();document.querySelectorAll('[data-route]').forEach(x=>{const active=x.dataset.route===route||(route==='weapon'&&x.dataset.route==='weapons')||(route==='build'&&x.dataset.route==='loadouts')||(route==='patch'&&x.dataset.route==='patches');x.classList.toggle('active',active);if(active)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current');});
let w=WEAPONS.find(w=>w.id===param),p=PATCHES.find(p=>p.id===param);
app.innerHTML=V3_ROUTES.includes(route)?renderV3(route):route==='dashboard'||!route?renderDashboard():route==='weapons'?renderWeapons():route==='weapon'?renderWeapon(w):route==='mastery'?renderMastery():route==='planner'?renderPlanner():route==='loadouts'?renderLoadouts():route==='hub'?renderCommandHub():route==='class-builder'?renderClassBuilder():route==='compare'?renderCompare():route==='assistant'?renderCamoAssistant():route==='doctor'?renderDoctor():route==='my-builds'?renderMyBuilds():route==='build'?renderBuild(w):route==='intel'?renderContentIntel():route==='patches'?renderPatches():route==='patch'?renderPatch(p):route==='settings'?renderSettings():renderNotFound();
if(route==='weapons')updateWeaponGrid();if(route==='patches')updatePatchGrid();if(route==='my-builds')updateBlueprintList();
const isNewRoute=path!==lastRenderedPath;lastRenderedPath=path;
app.classList.remove('page-enter');
if(isNewRoute){void app.offsetWidth;app.classList.add('page-enter');}
closeSidebar();
window.dispatchEvent(new CustomEvent('mw4:render',{detail:{path,route,isNewRoute}}));}
function updateWeaponGrid(){let grid=document.getElementById('weaponGrid');let results=document.getElementById('weaponResultsCount');if(!grid)return;let rows=filteredWeapons();grid.innerHTML=rows.length?rows.map(weaponCard).join(''):'<div class="empty">No weapons match. Try clearing filters.</div>';if(results)results.textContent='('+rows.length+' FOUND)';}
function setMode(mode){
 if(!['Warzone','MW4','DMZ'].includes(mode)||state.mode===mode)return;
 const path=currentPath().split('/');
 if(path[0]==='build'){const w=WEAPONS.find(w=>w.id===path[1]);if(w)stashDraft(w);}if(path[0]==='class-builder')preserveClassDraft();
 const before=state.mode;state.mode=mode;if(!persist()){state.mode=before;return;}render();notify('Mode changed to '+mode);
}
function valueById(id){let el=document.getElementById(id);return el?el.value.trim():'';}
function collectBuild(w){const apexName=valueById('gsApexSelect'),apex=!!apexName,slots={};app.querySelectorAll('[data-slot-row]').forEach(row=>{const type=row.querySelector('.gs-type')?.value,value=row.querySelector('.gs-item')?.value||'';if(type&&availableTypes(w,apex,apexName).includes(type)&&!Object.hasOwn(slots,type)&&Object.keys(slots).length<5)slots[type]=value;});return {name:valueById('buildName')||w.name+' custom',template:activeGoal(w),slots,apex,apexName,perks:valueById('buildPerks'),tactical:valueById('buildTactical'),lethal:valueById('buildLethal'),notes:valueById('buildNotes'),userSaved:true,savedAt:new Date().toISOString()};}
async function copyText(text){try{await navigator.clipboard.writeText(text);notify('Copied to clipboard');}catch{let el=document.createElement('textarea');el.value=text;el.style.position='fixed';el.style.opacity='0';document.body.appendChild(el);el.select();let ok=false;try{ok=document.execCommand('copy');}catch{}finally{el.remove();}notify(ok?'Copied to clipboard':'Clipboard unavailable; use Export instead');}}
function download(name,text){let blob=new Blob([text],{type:'application/json;charset=utf-8'});let url=URL.createObjectURL(blob);let a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000);}
function validatedImport(data){if(!data || data.version!==1 || !isRecord(data.completed)||!isRecord(data.accounts)||!isRecord(data.levels)||!Array.isArray(data.favorites)||!isRecord(data.builds))throw Error('Not a MW4Camo v1 backup');let validKeys=new Set(WEAPONS.flatMap(w=>CAMOS.map(c=>w.id+'|'+c.id)));let validAcc=new Set(ACCOUNT.map(c=>c.id));let validIds=new Set(WEAPONS.map(w=>w.id));let completed=Object.fromEntries(Object.entries(data.completed).filter(([k])=>validKeys.has(k)).map(([k,v])=>[k,v===true]));let accounts=Object.fromEntries(Object.entries(data.accounts).filter(([k])=>validAcc.has(k)).map(([k,v])=>[k,v===true]));let levels=Object.fromEntries(Object.entries(data.levels).filter(([k,v])=>validIds.has(k)&&Number.isFinite(Number(v))).map(([k,v])=>[k,Math.min(999,Math.max(0,Number(v)))]));let builds=Object.fromEntries(Object.entries(data.builds).filter(([k,v])=>{const parts=k.split('|');return (parts.length===2||(parts.length===3&&Object.hasOwn(TEMPLATES,parts[2])))&&validIds.has(parts[0])&&['MW4','Warzone','DMZ'].includes(parts[1])&&isRecord(v)&&isRecord(v.slots);}).map(([k,v])=>[k,{name:String(v.name||'Custom').slice(0,100),template:Object.hasOwn(TEMPLATES,String(v.template))?String(v.template):'Balanced',slots:Object.fromEntries(Object.entries(v.slots).slice(0,10).map(([key,val])=>[String(key).slice(0,50),String(val||'').slice(0,90)])),perks:String(v.perks||'').slice(0,300),tactical:String(v.tactical||'').slice(0,150),lethal:String(v.lethal||'').slice(0,150),notes:String(v.notes||'').slice(0,5000),apex:v.apex===true,apexName:v.apex===true?String(v.apexName||GUNSMITH.specs[k.split('|')[0]]?.apex||'').slice(0,120):'',gameCode:window.MW4_SHARE.gameCodeLooksPlausible(v.gameCode)?String(v.gameCode).toUpperCase():'',gameFingerprint:/^[A-F0-9]{8}$/.test(String(v.gameFingerprint||''))?v.gameFingerprint:'',userSaved:true,savedAt:Number.isFinite(Date.parse(v.savedAt))?String(v.savedAt).slice(0,40):''}]));let activeGoals=Object.fromEntries(Object.entries(data.activeGoals||{}).filter(([k,v])=>k.split('|').length===2&&validIds.has(k.split('|')[0])&&['MW4','Warzone','DMZ'].includes(k.split('|')[1])&&Object.hasOwn(TEMPLATES,v)));let counters=Object.fromEntries(Object.entries(data.counters||{}).filter(([k,v])=>validKeys.has(k)&&v&&typeof v==='object').map(([k,v])=>[k,{value:Math.min(100000,Math.max(0,Math.floor(Number(v.value)||0))),target:Math.min(100000,Math.max(0,Math.floor(Number(v.target)||0)))}]));const classLibrary={};for(const mode of ['MW4','Warzone','DMZ']){
 const list=Array.isArray(data.classLibrary?.[mode])?data.classLibrary[mode].slice(0,40):[];
 classLibrary[mode]=list.filter(x=>x&&typeof x==='object'&&typeof x.id==='string'&&x.id.length<=80).map(x=>Object.fromEntries(['id','name','primary','secondary','perk1','perk2','perk3','tactical','lethal','field','notes','savedAt'].map(key=>[key,String(x[key]||'').slice(0,key==='notes'?500:150)]))).filter(x=>validIds.has(x.primary)&&(!x.secondary||validIds.has(x.secondary))&&x.primary!==x.secondary);
 }
 const activeClassIds=Object.fromEntries(Object.entries(data.activeClassIds||{}).filter(([mode,id])=>['MW4','Warzone','DMZ'].includes(mode)&&typeof id==='string'&&(id===''||classLibrary[mode].some(x=>x.id===id))));
 return {...defaultState(),companion:cleanCompanion(data.companion),classLibrary,activeClassIds,completed,accounts,levels,builds,activeGoals,counters,focusWeapon:validIds.has(data.focusWeapon)?data.focusWeapon:null,favorites:data.favorites.filter(k=>validIds.has(k)),mode:['MW4','Warzone','DMZ'].includes(data.mode)?data.mode:'Warzone',classConfigs:Object.fromEntries(Object.entries(data.classConfigs||{}).filter(([k,v])=>['MW4','Warzone','DMZ'].includes(k)&&v&&typeof v==='object').map(([k,v])=>[k,Object.fromEntries(['name','primary','secondary','perk1','perk2','perk3','tactical','lethal','field','savedAt'].map(f=>[f,String(v[f]||'').slice(0,150)]))])),buildTests:Object.fromEntries(Object.entries(data.buildTests||{}).filter(([k,v])=>k.split('|').length===3&&validIds.has(k.split('|')[0])&&['MW4','Warzone','DMZ'].includes(k.split('|')[1])&&Object.hasOwn(TEMPLATES,k.split('|')[2])&&cleanPerformance(v)).slice(0,1000).map(([k,v])=>[k,cleanPerformance(v)])),reviewedPatches:Object.fromEntries(Object.entries(data.reviewedPatches||{}).slice(0,1500).filter(([k,v])=>typeof k==='string'&&k.length<200&&v===true)),weaponMeasurements:Object.fromEntries(Object.entries(data.weaponMeasurements||{}).filter(([k,v])=>validIds.has(k.split('|')[0])&&['MW4','Warzone','DMZ'].includes(k.split('|')[1])&&v&&typeof v==='object').map(([k,v])=>[k,Object.fromEntries(['ttkMs','adsMs','recoil','rangeM'].map(f=>[f,Number.isFinite(Number(v[f]))&&v[f]!==null&&v[f]!==''?Math.min(f==='recoil'?10:100000,Math.max(0,Number(v[f]))):null]))]))};}
app.addEventListener('click',event=>{let btn=event.target.closest('[data-action]');if(!btn)return;let action=btn.dataset.action,w=WEAPONS.find(w=>w.id===btn.dataset.weapon);if(action==='doctor-mode'){doctorModeFilter=['All','Warzone','MW4','DMZ'].includes(btn.dataset.mode)?btn.dataset.mode:'All';render();return;}
if(action==='review-all'){
 const key=btn.dataset.key,build=state.builds[key],w=WEAPONS.find(w=>w.id===key?.split('|')[0]);if(!build||!w)return;
 const keys=pendingReviews(key,w,build).map(p=>reviewKey(key,p));if(!keys.length)return;
 const before=state.reviewedPatches;state.reviewedPatches={...before};for(const k of keys)state.reviewedPatches[k]=true;if(!persist()){state.reviewedPatches=before;return;}render();
 notifyUndo(keys.length+' updates marked reviewed',()=>{const now=state.reviewedPatches;state.reviewedPatches={...now};for(const k of keys){if(Object.hasOwn(before,k))state.reviewedPatches[k]=before[k];else delete state.reviewedPatches[k];}if(!persist()){state.reviewedPatches=now;return false;}render();});return;
}
if(action==='review-patch'){
 const key=btn.dataset.key,patch=PATCHES.find(p=>p.id===btn.dataset.patch);
 if(!Object.hasOwn(state.builds,key)||!patch)return;
 const rev=reviewKey(key,patch),had=Object.hasOwn(state.reviewedPatches,rev),before=state.reviewedPatches[rev];if(!commitValue(state.reviewedPatches,rev,true))return;render();notifyUndo('Patch marked reviewed',()=>{if(!commitValue(state.reviewedPatches,rev,had?before:undefined))return false;render();});return;
}
if((action==='quick-count'||action==='quick-decrease')&&w){
 const camo=CAMOS.find(c=>c.id===btn.dataset.camo);if(!camo)return;
 const key=w.id+'|'+camo.id,prior=counter(w,camo.id);
 if(!commitValue(state.counters,key,{...prior,value:Math.max(0,Math.min(100000,prior.value+(action==='quick-decrease'?-1:1)))}))return;rerenderPreservePosition();
 notifyUndo('Updated '+camo.name+' progress',()=>{if(!commitValue(state.counters,key,prior))return false;rerenderPreservePosition();});return;
}
if(action==='assistant-complete'&&w){
 const camo=CAMOS.find(c=>c.id===btn.dataset.camo);if(!camo)return;
 changeCamoProgress(w,camo.id,true);return;
}
if(action==='class-preset'){
 if(state.mode!=='Warzone')return;
 const presets={
  Aggressive:['Hunter','Adaptive','Quick Fix','Stim','Semtex'],
  Stealth:['Incognito','Mountaineer','Survivor','Smoke Grenade','Throwing Knife'],
  'Squad Support':['Stocked','Scavenger','Wingman','Screamer Mine','Claymore']
 };
 const record=presets[btn.dataset.preset];if(!record)return;
 for(const [i,id] of ['classPerk1','classPerk2','classPerk3','classTactical','classLethal'].entries()){
  const field=document.getElementById(id);if(field&&[...field.options].some(x=>x.value===record[i]))field.value=record[i];
 }
 preserveClassDraft();notify('Suggested '+btn.dataset.preset+' class equipped — save to keep it');return;
}
if(action==='class-new'){
 const previous=state.activeClassIds[state.mode];
 state.activeClassIds[state.mode]='';
 if(!persist()){state.activeClassIds[state.mode]=previous;notify('Class editor could not be reset; saved data is unchanged.');return;}
 classDrafts[state.mode]={};render();notify('New class editor ready');return;
}
if(action==='class-duplicate'){
 const source=classByMode();if(!source.primary){notify('Select a saved class to duplicate');return;}
 if(classList(state.mode).length>=40){notify('Maximum 40 saved classes per mode — delete one before duplicating');return;}
 const id='class-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7),copy={...source,id,name:String(source.name||'Class').slice(0,64)+' Copy',savedAt:new Date().toISOString()};
 const previousList=state.classLibrary[state.mode],previousId=state.activeClassIds[state.mode];
 state.classLibrary[state.mode]=[...classList(state.mode),copy];state.activeClassIds[state.mode]=id;
 if(!persist()){
   state.classLibrary[state.mode]=previousList;state.activeClassIds[state.mode]=previousId;
   notify('Duplicate not saved; original class is preserved.');return;
 }
 delete classDrafts[state.mode];render();notify('Class duplicated');return;
}
if(action==='class-delete'){
 const id=state.activeClassIds[state.mode]??classList(state.mode)[0]?.id,items=classList(state.mode),picked=items.find(x=>x.id===id);if(!picked)return;
 if(!confirm('Delete saved class '+picked.name+'?'))return;
 const mode=state.mode,previousList=state.classLibrary[mode],previousId=state.activeClassIds[mode];
 const hadConfig=Object.hasOwn(state.classConfigs,mode),previousConfig=state.classConfigs[mode];
 const rest=items.filter(x=>x.id!==id);
 state.classLibrary[mode]=rest;delete state.classConfigs[mode];state.activeClassIds[mode]=rest[0]?.id||'';
 if(!persist()){
   state.classLibrary[mode]=previousList;state.activeClassIds[mode]=previousId;
   if(hadConfig)state.classConfigs[mode]=previousConfig;else delete state.classConfigs[mode];
   notify('Class deletion not saved; original class is preserved.');return;
 }
 delete classDrafts[mode];render();notify('Saved class deleted');return;
}
if(action==='save-class'||action==='copy-class'){
 const load=readClassForm();if(!load.primary){notify('Choose a primary weapon');return;}
 if(load.primary===load.secondary){notify('Primary and secondary must be different');return;}
 if(!WEAPONS.some(w=>w.id===load.primary)||load.secondary&&!WEAPONS.some(w=>w.id===load.secondary)){notify('Invalid weapon selection');return;}
 if(action==='save-class'){
  const id=state.activeClassIds[state.mode]||'class-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7),entry={...load,id,savedAt:new Date().toISOString()};
  const mode=state.mode,list=classList(mode),index=list.findIndex(x=>x.id===id);
  if(index<0&&list.length>=40){notify('You can save up to 40 classes per mode');return;}
  const previousList=state.classLibrary[mode],previousId=state.activeClassIds[mode];
  const hadConfig=Object.hasOwn(state.classConfigs,mode),previousConfig=state.classConfigs[mode];
  if(index>=0)list[index]=entry;else list.push(entry);
  state.classLibrary[mode]=list;state.activeClassIds[mode]=id;state.classConfigs[mode]=load;
  if(!persist()){
    state.classLibrary[mode]=previousList;state.activeClassIds[mode]=previousId;
    if(hadConfig)state.classConfigs[mode]=previousConfig;else delete state.classConfigs[mode];
    classDrafts[mode]=load;notify('Class not saved. Your editor is preserved.');return;
  }
  delete classDrafts[mode];render();notify('Saved '+load.name+' to '+mode+' class library');
 }else{
  const p=WEAPONS.find(w=>w.id===load.primary),s=WEAPONS.find(w=>w.id===load.secondary);
  copyText([load.name,'Mode: '+state.mode,'Primary: '+p.name,'Primary build: '+classBlueprintSummary(p),'Secondary: '+(s?.name||'None'),s?'Secondary build: '+classBlueprintSummary(s):'','Perks: '+[load.perk1,load.perk2,load.perk3].filter(Boolean).join(', '),'Tactical: '+(load.tactical||'None'),'Lethal: '+(load.lethal||'None'),'Field: '+(load.field||'None'),load.notes?'Notes: '+load.notes:''].filter(Boolean).join('\n'));
 }
 return;
}
if(action==='clear-class'){
 const previous=state.activeClassIds[state.mode];
 state.activeClassIds[state.mode]='';
 if(!persist()){state.activeClassIds[state.mode]=previous;notify('Could not reset editor; your class is unchanged.');return;}
 classDrafts[state.mode]={};render();notify('Form reset; saved classes are untouched');return;
}
if(action==='save-measures'){
 const inputs=[...app.querySelectorAll('[data-measure]')],updates={};
 for(const w of WEAPONS.filter(w=>compareIds.includes(w.id))){
  const values={};for(const input of inputs.filter(el=>el.dataset.weapon===w.id)){
   if(input.value.trim()===''){values[input.dataset.measure]=null;continue;}
   const n=Number(input.value),cap=input.dataset.measure==='recoil'?10:100000;
   if(!Number.isFinite(n)||n<0||n>cap){notify('Measurements must be between 0 and '+cap);input.focus();return;}
   values[input.dataset.measure]=n;
  }
  updates[w.id+'|'+state.mode]=values;
 }
 const previous=state.weaponMeasurements;state.weaponMeasurements={...previous,...updates};
 
 if(!persist()){state.weaponMeasurements=previous;notify('Measurement save failed; unsaved results are preserved.');return;}for(const key of Object.keys(updates))delete measurementDrafts[key];render();notify('Personal measurements saved for '+state.mode);return;
}
if(action==='copy-compare'){
 const a=WEAPONS.find(w=>w.id===compareIds[0]),b=WEAPONS.find(w=>w.id===compareIds[1]);if(!a||!b)return;
 const metrics=[['ttkMs','TTK ms'],['adsMs','ADS ms'],['recoil','Recoil / 10'],['rangeM','Effective range m']];
 copyText(['MW4Camo personal comparison · '+state.mode,a.name+' vs '+b.name,...metrics.map(([key,label])=>{const x=measurement(a)[key],y=measurement(b)[key];return label+': '+(x===null?'not tested':x)+' / '+(y===null?'not tested':y);}), 'Personal tests, not official or cross-mode performance data'].join('\n'));return;
}

if(action==='swap-compare'){compareIds=[compareIds[1],compareIds[0]];render();return;}
if(action==='focus'&&w){const before=state.focusWeapon;state.focusWeapon=before===w.id?null:w.id;if(!persist()){state.focusWeapon=before;return;}render();notify(state.focusWeapon?'Focus set to '+w.name:'Focus cleared');return;}
if(action.startsWith('v3-')){v3Action(action,btn);return;}
if(action==='intel-category'){if(CONTENT_CATEGORIES.includes(btn.dataset.filter)){contentCategory=btn.dataset.filter;contentPage=0;render();}return;}
if(action==='intel-prev'||action==='intel-next'){contentPage+=action==='intel-next'?1:-1;const panel=document.getElementById('contentResults');if(panel)panel.innerHTML=contentCards();return;}
if(action==='mission-filter'){missionFilter=btn.dataset.filter;render();return;}
if(action==='favorite'&&w){const before=state.favorites;state.favorites=favorite(w)?before.filter(x=>x!==w.id):[...before,w.id];if(!persist()){state.favorites=before;return;}if(currentPath()==='weapons')updateWeaponGrid();else render();return;}
if(action==='camo'&&w){
 changeCamoProgress(w,btn.dataset.camo,!has(w,btn.dataset.camo));return;
}
if(action==='account'){
 let key=btn.dataset.camo,previous=Boolean(state.accounts[key]);
 if(!commitValue(state.accounts,key,!previous))return;render();
 notifyUndo(previous?'Mastery unmarked':'Mastery marked complete',()=>{if(!commitValue(state.accounts,key,previous))return false;render();});return;
}
if(action==='favorites'){filter.fav=!filter.fav;render();return;}
if(action==='category'){filter.category=btn.dataset.category;render();return;}
if(action==='set-class'){filter.category=btn.dataset.category;filter.search='';filter.status='All';filter.fav=false;location.hash='#/weapons';return;}
if(action==='sync-level'&&w){let level=Math.min(w.maxLevel||999,Math.max(0,Number(valueById('weaponLevel'))||0));if(!commitValue(state.levels,w.id,level))return;render();notify('Weapon level saved. Only mark camo challenges once earned in-game.');return;}
if(action==='save-build-test'&&w){const b=collectBuild(w),values={};for(const f of PERFORMANCE_FIELDS){const input=app.querySelector('[data-performance="'+f.id+'"]'),raw=input?.value.trim()||'';if(!raw)continue;const n=Number(raw);if(!Number.isFinite(n)||n<0||n>f.max){notify(f.label+' must be 0–'+f.max);input?.focus();return;}values[f.id]=n;}if(!Object.keys(values).length){notify('Enter at least one measured value');return;}if(commitValue(state.buildTests,buildKey(w),{signature:performanceSignature(w,b),values,updatedAt:new Date().toISOString()})){rerenderPreservePosition();notify('Measured build performance saved');}return;}
if(action==='clear-build-test'&&w){if(!commitValue(state.buildTests,buildKey(w),undefined))return;rerenderPreservePosition();notify('Build measurements cleared');return;}
if(action==='goal'&&w){const goal=btn.dataset.goal;if(!Object.hasOwn(TEMPLATES,goal))return;if(currentPath().startsWith('build/')&&activeGoal(w)!==goal)stashDraft(w);if(!commitValue(state.activeGoals,goalId(w),goal))return;render();notify('Tactical profile: '+goal);return;}

if(action==='import-share'){
  try{importSharedBuild(valueById('shareImportInput'));}catch(error){notify('Import failed: '+String(error.message||error));}
  return;
}
if((action==='share-build'||action==='share-link')&&w){
  const p=sharePreview(w,collectBuild(w));
  if(!p.code){notify('Cannot share: '+p.error);return;}
  copyText(action==='share-link'?shareLinkFor(p.code):p.code);return;
}
if(action==='save-game-code'&&w){
  const code=valueById('gameImportCode').toUpperCase().replace(/\s+/g,'');
  if(!window.MW4_SHARE.gameCodeLooksPlausible(code)){notify('Invalid code shape; use the code displayed by MW4 Gunsmith');return;}
  const b=collectBuild(w);
  try{
    window.MW4_SHARE.normalize({weapon:w.id,mode:state.mode,goal:activeGoal(w),apex:b.apex,apexName:b.apexName,slots:b.slots});
    b.gameCode=code;b.gameFingerprint=window.MW4_SHARE.fingerprint({weapon:w.id,mode:state.mode,apex:b.apex,apexName:b.apexName,slots:b.slots});
    const key=buildKey(w),hadOld=Object.hasOwn(state.builds,key),old=state.builds[key];
    state.builds[key]=b;
    if(!persist()){
      if(hadOld)state.builds[key]=old;else delete state.builds[key];
      builderDrafts[key]={...b,userSaved:false};
      notify('In-game code could not be saved. Your current editor is unchanged.');return;
    }
    delete builderDrafts[key];render();notify('User-supplied in-game code saved for exact build; not independently verified.');
  }catch(error){notify('Cannot save code: '+String(error.message||error));}
  return;
}
if(action==='copy-game-code'&&w){
  const old=getBuild(w),current=collectBuild(w),code=savedGameCode(w,{...current,gameCode:old?.gameCode,gameFingerprint:old?.gameFingerprint});
  if(code)copyText(code);else notify('No matching in-game code saved for these attachments');
  return;
}
if(action==='save-build'&&w){
 const b=collectBuild(w),key=buildKey(w),legacyKey=goalId(w);
 if(Object.keys(b.slots).length>5){notify('Maximum five standard attachments');return;}
 const hadOld=Object.hasOwn(state.builds,key),oldBuild=state.builds[key];
 const hadLegacy=Object.hasOwn(state.builds,legacyKey),oldLegacy=state.builds[legacyKey];
 const oldReviews=state.reviewedPatches;
 const original=getBuild(w);
 if(original?.gameCode&&savedGameCode(w,{...b,gameCode:original.gameCode,gameFingerprint:original.gameFingerprint})){b.gameCode=original.gameCode;b.gameFingerprint=original.gameFingerprint;}
 state.builds[key]=b;
 state.reviewedPatches=Object.fromEntries(Object.entries(oldReviews).filter(([k])=>!k.startsWith(key+'|')));
 if(activeGoal(w)==='Balanced')delete state.builds[legacyKey];
 if(!persist()){
   if(hadOld)state.builds[key]=oldBuild;else delete state.builds[key];
   if(hadLegacy)state.builds[legacyKey]=oldLegacy;else delete state.builds[legacyKey];
   state.reviewedPatches=oldReviews;
   builderDrafts[key]={...b,userSaved:false};
   notify('Blueprint not saved. Your draft is preserved for another attempt.');return;
 }
 delete builderDrafts[key];render();notify(w.name+' loadout saved for '+state.mode);return;
}
if(action==='restore-seed'&&w){
 const seed=getSeed(w,state.mode);if(!seed)return;
 if(getBuild(w)&&!confirm('Replace your saved custom build with the published example?'))return;
 const key=buildKey(w),legacyKey=goalId(w);
 const hadKey=Object.hasOwn(state.builds,key),oldBuild=state.builds[key];
 const hadLegacy=Object.hasOwn(state.builds,legacyKey),oldLegacy=state.builds[legacyKey];
 const oldGoal=state.activeGoals[legacyKey],hadGoal=Object.hasOwn(state.activeGoals,legacyKey);
 delete state.builds[key];delete state.builds[legacyKey];state.activeGoals[legacyKey]='Balanced';
 if(!persist()){
   if(hadKey)state.builds[key]=oldBuild;else delete state.builds[key];
   if(hadLegacy)state.builds[legacyKey]=oldLegacy;else delete state.builds[legacyKey];
   if(hadGoal)state.activeGoals[legacyKey]=oldGoal;else delete state.activeGoals[legacyKey];
   notify('Example restoration not saved; your blueprint is unchanged.');return;
 }
 delete builderDrafts[key];render();notify('Published example restored');return;
}
if(action==='gs-add'&&w){const b=collectBuild(w),free=availableTypes(w,b.apex,b.apexName).filter(t=>!Object.hasOwn(b.slots,t));if(Object.keys(b.slots).length>=5||!free.length){notify('Maximum five standard attachments');return;}b.slots[free[0]]='';builderDrafts[buildKey(w)]={...b,userSaved:false};rerenderBuilderPreservePosition();return;}
if(action==='gs-remove'&&w){const b=collectBuild(w),index=Number(btn.dataset.index),type=Object.keys(b.slots)[index];if(type)delete b.slots[type];builderDrafts[buildKey(w)]={...b,userSaved:false};rerenderBuilderPreservePosition();return;}
if(action==='gs-clear'&&w){const b=collectBuild(w);b.slots={};builderDrafts[buildKey(w)]={...b,userSaved:false};rerenderBuilderPreservePosition();notify('Standard attachment slots cleared');return;}
if(action==='gs-generate'&&w){const b=collectBuild(w);b.slots=generateSlots(w,activeGoal(w),b.apex,b.apexName);builderDrafts[buildKey(w)]={...b,userSaved:false};rerenderBuilderPreservePosition();notify(Object.keys(b.slots).length?'Generated '+activeGoal(w)+' suggestions — review before saving':'No verified attachment choices yet for this weapon');return;}
if(action==='copy-build'&&w){const b=collectBuild(w);const data=[b.name,w.name+' ('+state.mode+' · '+activeGoal(w)+')',b.apex?'Apex: '+(activeApex(w,b)?.name||'Unknown'):'',...Object.entries(b.slots).filter(x=>x[1]).map(([k,v])=>k+': '+v),b.perks?'Perks: '+b.perks:'',b.tactical?'Tactical: '+b.tactical:'',b.lethal?'Lethal: '+b.lethal:'',b.notes?'Notes: '+b.notes:''].filter(Boolean).join('\n');copyText(data);return;}
if(action==='open-saved'){
 const [weapon,mode,goal='Balanced']=String(btn.dataset.key||'').split('|');
 if(!WEAPONS.some(x=>x.id===weapon)||!['MW4','Warzone','DMZ'].includes(mode)||!Object.hasOwn(TEMPLATES,goal))return;
 const draftKey=weapon+'|'+mode+'|'+goal;
 if(Object.hasOwn(builderDrafts,draftKey)&&!confirm('Discard this unsaved draft and open the saved blueprint?'))return;
 delete builderDrafts[draftKey];
 state.mode=mode;state.activeGoals[weapon+'|'+mode]=goal;persist();
 location.hash='#/build/'+weapon;render();return;
}
if(action==='copy-saved-code'||action==='copy-saved-link'){const key=btn.dataset.key,build=Object.hasOwn(state.builds,key)?state.builds[key]:null,[weapon,mode,goal='Balanced']=String(key||'').split('|');if(!build||!WEAPONS.some(w=>w.id===weapon)||!['MW4','Warzone','DMZ'].includes(mode)||!Object.hasOwn(TEMPLATES,goal)){notify('Saved blueprint is unavailable');return;}try{const code=window.MW4_SHARE.encode({weapon,mode,goal,apex:!!build.apex,apexName:build.apexName||'',slots:build.slots||{}});void copyText(action==='copy-saved-link'?shareLinkFor(code):code);}catch(error){notify('Website code unavailable: '+String(error.message||error));}return;}
 if(action==='delete-build'){
 const key=btn.dataset.key;if(!Object.hasOwn(state.builds,key))return;
 if(confirm('Delete this saved blueprint?')){
   const previous=state.builds[key],previousReviews=state.reviewedPatches;
   delete state.builds[key];
   state.reviewedPatches=Object.fromEntries(Object.entries(previousReviews).filter(([k])=>!k.startsWith(key+'|')));
   if(!persist()){state.builds[key]=previous;state.reviewedPatches=previousReviews;notify('Blueprint deletion not saved; original remains available.');return;}
   delete builderDrafts[key];render();notify('Blueprint deleted');
 }return;
}
if(action==='patch-filter'){patchFilter=btn.dataset.filter;render();return;}
if(action==='mode'){setMode(btn.dataset.mode);return;}
if(action==='export'){download('mw4camo-backup-'+new Date().toISOString().slice(0,10)+'.json',JSON.stringify(state,null,2));notify('Backup exported');return;}
if(action==='copy-json'){copyText(JSON.stringify(state));return;}
if(action==='clear'){if(confirm('Delete ALL local MW4Camo progress and saved loadouts? Export a backup first.')){
 const previous=state;state=defaultState();
 if(!persist()){state=previous;render();notify('Reset cancelled: browser storage refused the change. Your data is preserved.');return;}
 for(const key of Object.keys(classDrafts))delete classDrafts[key];
 for(const key of Object.keys(builderDrafts))delete builderDrafts[key];
 for(const key of Object.keys(measurementDrafts))delete measurementDrafts[key];
 render();notify('Local progress reset');
 }return;}
});
app.addEventListener('input',event=>{
 if(event.target.id==='blueprintSearch'){blueprintQuery=event.target.value;updateBlueprintList();return;}
 if(event.target.closest('.v16-class-editor'))preserveClassDraft();
 if(event.target.matches('[data-measure]')){
  const key=event.target.dataset.weapon+'|'+state.mode;
  const draft={...(measurementDrafts[key]||state.weaponMeasurements[key]||{})};
  draft[event.target.dataset.measure]=event.target.value.trim()===''?null:event.target.value.trim();measurementDrafts[key]=draft;
 }
if(event.target.id==='weaponSearch'){filter.search=event.target.value;updateWeaponGrid();}if(event.target.id==='patchSearch'){patchQuery=event.target.value;updatePatchGrid();}});
app.addEventListener('change',async event=>{
 if(event.target.id==='blueprintMode'){blueprintMode=['All','MW4','Warzone','DMZ'].includes(event.target.value)?event.target.value:'All';updateBlueprintList();return;}
 if(event.target.id==='blueprintSort'){blueprintSort=['recent','weapon'].includes(event.target.value)?event.target.value:'recent';render();return;}
if(event.target.closest('.v16-class-editor')&&event.target.id!=='classPrimary')preserveClassDraft();
if(event.target.id==='doctorView'){doctorView=event.target.value==='All'?'All':'Pending';render();return;}
if(event.target.id==='assistantWeapon'){const before=state.focusWeapon;state.focusWeapon=WEAPONS.some(w=>w.id===event.target.value)?event.target.value:null;if(!persist()){state.focusWeapon=before;event.target.value=before||'';return;}render();return;}
if(event.target.id==='classSelect'){
 const mode=state.mode,id=event.target.value;
 if(id!==''&&!classList(mode).some(x=>x.id===id))return;
 const before=state.activeClassIds[mode];state.activeClassIds[mode]=id;if(!persist()){state.activeClassIds[mode]=before;event.target.value=before||'';return;}delete classDrafts[mode];render();return;
}
if(event.target.matches('[data-task-counter]')){
 const w=WEAPONS.find(w=>w.id===event.target.dataset.weapon),c=CAMOS.find(c=>c.id===event.target.dataset.camo);if(!w||!c)return;
 const key=w.id+'|'+c.id,old=counter(w,c.id),field=event.target.dataset.taskCounter;
 const amount=Math.max(0,Math.min(100000,Math.floor(Number(event.target.value)||0)));
 if(!commitValue(state.counters,key,{...old,[field]:amount})){event.target.value=String(old[field]);return;}render();notify('Challenge '+field+' updated');return;
}
if(event.target.id==='assistantSize'){assistantSize=[2,3,5].includes(Number(event.target.value))?Number(event.target.value):3;render();return;}
if(event.target.id==='compareA'||event.target.id==='compareB'){const idx=event.target.id==='compareA'?0:1;const other=compareIds[1-idx];if(event.target.value===other){notify('Choose two different weapons to compare');event.target.value=compareIds[idx];return;}compareIds[idx]=event.target.value;render();return;}
if(event.target.id==='classPrimary'){const secondary=document.getElementById('classSecondary');if(secondary&&secondary.value===event.target.value)secondary.value='';preserveClassDraft();render();return;}if(event.target.matches('.gs-type,.gs-item')||event.target.id==='gsApexSelect'){
 const w=WEAPONS.find(x=>x.id===currentPath().split('/')[1]);if(!w)return;
 const b=collectBuild(w);if(event.target.id==='gsApexSelect'){
  const oldTypes=[...app.querySelectorAll('[data-slot-row]')].map(row=>row.querySelector('.gs-type')?.value).filter(Boolean);
  const removed=oldTypes.filter(type=>!availableTypes(w,b.apex,b.apexName).includes(type));
  if(removed.length)notify('Apex conflict — removed: '+removed.join(', '));
 }else if(event.target.matches('.gs-type')){
  // Collect current controls after the type changes; the previously selected name cannot carry to the new category.
  const row=event.target.closest('[data-slot-row]');const idx=Number(row?.dataset.slotRow);const name=event.target.value;
  const list=[...app.querySelectorAll('[data-slot-row]')].map(x=>({type:x.querySelector('.gs-type')?.value,name:x.querySelector('.gs-item')?.value||''}));
  b.slots={};list.forEach((entry,i)=>{if(entry.type&&!Object.hasOwn(b.slots,entry.type)&&Object.keys(b.slots).length<5)b.slots[entry.type]=i===idx?'':entry.name;});
 }
 builderDrafts[buildKey(w)]={...b,userSaved:false};rerenderBuilderPreservePosition();return;
}
if(event.target.id==='compareGoal'){comparisonGoal=Object.hasOwn(TEMPLATES,event.target.value)?event.target.value:'Balanced';let w=WEAPONS.find(w=>w.id===currentPath().split('/')[1]);if(w){let el=document.getElementById('comparisonBody');if(el)el.innerHTML=renderGoalComparison(activeGoal(w),comparisonGoal);}return;}
if(event.target.dataset.counter){let w=WEAPONS.find(w=>w.id===event.target.dataset.weapon);let camo=CAMOS.find(c=>c.id===event.target.dataset.camo);if(!w||!camo)return;let key=w.id+'|'+camo.id,previous=counter(w,camo.id),part=event.target.dataset.counter;previous[part]=Math.min(100000,Math.max(0,Math.floor(Number(event.target.value)||0)));if(!commitValue(state.counters,key,previous))return;render();notify('Challenge progress saved');return;}if(event.target.id==='categoryFilter'){filter.category=event.target.value;render();return;}
if(event.target.id==='statusFilter'){filter.status=event.target.value;render();return;}
if(event.target.id==='loadoutWeaponSelect'){if(event.target.value)location.hash='#/build/'+event.target.value;return;}
if(event.target.id==='weaponLevel'){let w=WEAPONS.find(w=>w.id===currentPath().split('/')[1]);if(w){const next=Math.min(w.maxLevel||999,Math.max(0,Number(event.target.value)||0));if(!commitValue(state.levels,w.id,next))event.target.value=String(state.levels[w.id]||0);}return;}
if(event.target.id==='importFile'){let file=event.target.files[0];if(!file)return;if(file.size>2*1024*1024){notify('Backup too large (2 MB maximum)');return;}try{let data=validatedImport(JSON.parse(await file.text()));if(confirm('Replace existing tracker data with backup: '+Object.values(data.completed).filter(Boolean).length+' completed camo items, '+Object.keys(data.builds).length+' blueprints and '+['MW4','Warzone','DMZ'].reduce((n,mode)=>n+(data.classLibrary[mode]?.length||0),0)+' saved classes? Export your current progress first.')){
 const previous=state;state=data;
 if(!persist()){state=previous;render();notify('Import cancelled: browser storage refused the backup. Your data is preserved.');return;}
 for(const key of Object.keys(classDrafts))delete classDrafts[key];
 for(const key of Object.keys(builderDrafts))delete builderDrafts[key];
 for(const key of Object.keys(measurementDrafts))delete measurementDrafts[key];
 render();notify('Backup imported successfully');
 }}catch(e){notify('Import failed: '+e.message);}return;}
});
document.getElementById('modeButton').addEventListener('click',()=>{let modes=['Warzone','MW4','DMZ'];setMode(modes[(modes.indexOf(state.mode)+1)%modes.length]);});
const sidebar=document.getElementById('sidebar');
const sidebarBackdrop=document.getElementById('sidebarBackdrop');
const menuToggle=document.getElementById('menuToggle');
const menuClose=document.getElementById('menuClose');
const mobileNavigation=window.matchMedia('(max-width:900px)');
function setSidebarOpen(open,restoreFocus=false){
  const visible=Boolean(open&&mobileNavigation.matches);
  sidebar.classList.toggle('open',visible);
  sidebarBackdrop.classList.toggle('active',visible);
  document.body.classList.toggle('nav-open',visible);
  menuToggle.setAttribute('aria-expanded',String(visible));
  menuToggle.setAttribute('aria-label',visible?'Close navigation menu':'Open navigation menu');
  if(visible){sidebar.inert=false;menuClose.focus({preventScroll:true});}
  else{if(restoreFocus&&mobileNavigation.matches)menuToggle.focus({preventScroll:true});sidebar.inert=mobileNavigation.matches;}
}
function closeSidebar(restoreFocus=false){setSidebarOpen(false,restoreFocus);}
menuToggle.addEventListener('click',()=>setSidebarOpen(!sidebar.classList.contains('open'),true));
menuClose.addEventListener('click',()=>closeSidebar(true));
sidebarBackdrop.addEventListener('click',()=>closeSidebar(true));
sidebar.addEventListener('click',event=>{if(event.target.closest('a[href^="#/"]'))closeSidebar();});
mobileNavigation.addEventListener('change',()=>closeSidebar());
document.getElementById('skipLink')?.addEventListener('click',()=>document.getElementById('app').focus());
window.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&sidebar.classList.contains('open')){event.preventDefault();closeSidebar(true);}
  if(event.key!=='Tab'||!sidebar.classList.contains('open'))return;
  const links=[...sidebar.querySelectorAll('a,button')].filter(el=>!el.inert&&el.getClientRects().length);
  if(!links.length)return;
  const first=links[0],last=links[links.length-1];
  if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
  else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
});
closeSidebar();
window.addEventListener('mw4:arsenal-ready',()=>{const route=currentPath().split('/');if(route[0]==='build'){const w=WEAPONS.find(w=>w.id===route[1]);if(w&&document.getElementById('buildName'))stashDraft(w);}if(route[0]==='class-builder')preserveClassDraft();render();if(pendingSharedCode){const code=pendingSharedCode;pendingSharedCode='';try{importSharedBuild(code);}catch(error){notify('Share import failed: '+String(error.message||error));}}});
window.addEventListener('hashchange',()=>{
  const previous=String(lastRenderedPath||'').split('/');
  const destination=currentPath();
  if(previous[0]==='build'&&destination!==lastRenderedPath){
    const w=WEAPONS.find(weapon=>weapon.id===previous[1]);
    if(w&&document.getElementById('buildName'))stashDraft(w);
  }
  if(previous[0]==='class-builder')preserveClassDraft();
  render();window.scrollTo({top:0,behavior:'instant'});
});
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./service-worker.js',{updateViaCache:'none'}).catch(()=>{});
if(UPDATE.lastSuccessfulAt){let status=document.getElementById('refreshStatus');if(status){let hours=(Date.now()-Date.parse(UPDATE.lastSuccessfulAt))/3600000;status.classList.toggle('stale',hours>3);status.lastChild.nodeType===3&&status.lastChild.remove();status.append(document.createTextNode(' HOURLY PATCH SYNC '+(hours>3?'STALE':'CURRENT')));status.title='Last successful check '+UPDATE.lastSuccessfulAt;}}
window.MW4CamoFeed = Object.freeze({
 current:()=>({patches:PATCHES,status:UPDATE}),
 apply(patches,status){
  const changed=JSON.stringify(PATCHES)!==JSON.stringify(patches);
  PATCHES=patches;UPDATE=status;
  window.MW4_PATCHES=PATCHES;window.MW4_UPDATE_STATUS=UPDATE;
  const monitor=document.getElementById('patchMonitorStatus');
  if(monitor)monitor.textContent='Last successful check: '+(UPDATE.lastSuccessfulAt?new Date(UPDATE.lastSuccessfulAt).toLocaleString():'Not available')+' · '+Number(UPDATE.discoveredSources||0)+' official source pages monitored.';
  if(changed){
   window.dispatchEvent(new CustomEvent('mw4:patches-updated',{detail:{count:PATCHES.length,latest:PATCHES[0]?.date||null}}));
   const route=currentPath().split('/')[0];
   if(['dashboard','patches','patch','doctor','hub','my-builds'].includes(route)){
    if(route==='patch'||!app.contains(document.activeElement))render();
    else if(route==='patches'){
     updatePatchGrid();
     const stats=[['patchStatTotal',PATCHES.length],['patchStatMW4',PATCHES.filter(p=>p.game==='MW4').length],['patchStatWarzone',PATCHES.filter(p=>p.game==='Warzone').length],['patchStatLatest',fmtDate(PATCHES.reduce((v,p)=>p.date>v?p.date:v,''))]];
     for(const [id,value] of stats){const node=document.getElementById(id);if(node)node.textContent=String(value);}
    }
   }
  }
  return changed;
 },
 message:notify
});
window.addEventListener('storage',event=>{
 if(event.key!==STORE_KEY)return;
 const route=currentPath().split('/');
 if(route[0]==='build'){
   const weapon=WEAPONS.find(w=>w.id===route[1]);
   if(weapon&&document.getElementById('buildName')){
     const edited=collectBuild(weapon),baseline=currentBuild(weapon);
     const fields=['name','template','slots','apex','apexName','perks','tactical','lethal','notes'];
     if(fields.some(field=>JSON.stringify(edited[field])!==JSON.stringify(baseline[field])))builderDrafts[buildKey(weapon)]={...edited,userSaved:false};
   }
 }
 if(route[0]==='class-builder')preserveClassDraft();
 state=loadState();render();
 notify('Progress synced from another tab. Unsaved editor changes were kept.');
});
const incomingShare=new URLSearchParams(location.search).get('share');
if(incomingShare){
  try{importSharedBuild(incomingShare);}catch(error){notify('Share link rejected: '+String(error.message||error));}
  const clean=new URL(location.href);clean.searchParams.delete('share');
  history.replaceState(null,'',clean.pathname+clean.search+clean.hash);
}
document.addEventListener('change',event=>{if(event.target.id==='v3BalanceWeapon'){v3BalanceWeapon=event.target.value;render();}});
document.addEventListener('input',event=>{if(event.target.id==='v3MapSearch'){v3MapQuery=event.target.value;document.getElementById('v3MapRows').innerHTML=v3IntelCards(mapRows());}if(event.target.id==='contentSearch'){contentSearch=event.target.value;contentPage=0;const panel=document.getElementById('contentResults');if(panel)panel.innerHTML=contentCards();}});
render();
})();

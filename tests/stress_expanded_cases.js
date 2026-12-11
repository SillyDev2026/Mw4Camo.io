{
const totalN=N;let passed=0;
function check(name,fn){const start=Date.now();for(let i=0;i<totalN;i++)if(!fn(i))throw Error(name+" iteration "+i);passed+=totalN;console.log(JSON.stringify({suite:name,passed:totalN,ms:Date.now()-start}));}
const row=(i)=>({name:"W"+i,count:i%8,total:8,percent:(i%8)*12.5,remaining:8-i%8,options:i%5,examples:i%3,saved:i%2,unverified:i%4,pinned:i%7===0,favorite:i%3===0});
check("Workspace aggregation",i=>{const a=row(i),b=row(i+1),s=workspaceStats([a,b]);return s.weapons===2&&s.earned===a.count+b.count&&s.total===16&&s.attachments===Number(a.options>0)+Number(b.options>0)&&s.saved===a.saved+b.saved;});
check("Workspace ranking",i=>{const a=row(i),b=row(i+1),sort=["name","progress","remaining","attachments","saved"][i%5];return Math.sign(workspaceCompare(a,b,sort))===-Math.sign(workspaceCompare(b,a,sort))&&workspaceCompare(a,a,sort)===0;});
check("Next unfinished weapon",i=>{const a=row(i),b={...row(i+1),count:8,total:8};return workspaceNext([b,a])===a&&workspaceNext([b])===null;});
check("Workspace CSV export",i=>{const a={...row(i),game:"bo6",mode:"Multiplayer",className:"Assault Rifles"};const csv=workspaceCSV([a]);return csv.split("\r\n").length===3&&csv.includes('"W'+i+'"')&&csv.startsWith('"game","mode","name"');});
check("Scope isolation",i=>scopeKey("game"+i,"x|y")!==scopeKey("game"+i+"|x","y")&&weaponKey(" W"+i+" ")==="w"+i);
check("Mastery tier toggles",i=>{const t=["Gold","Diamond","Mastery"],id=t[i%3],a=toggleTier([],t,id,true);return a.length===i%3+1&&toggleTier(a,t,id,false).length===i%3;});
check("Lab merge policy",i=>{const a={level:i%100,builds:[{name:"A",attachments:["X"]}]},b={level:200,builds:[{name:"a",attachments:["Y"]},{name:"B",attachments:[]}]},m=mergeLab(a,b);return m.level===a.level&&m.builds.length===2&&m.builds[0].attachments[0]==="X";});
check("Lab upsert",i=>{const a=[{name:"A",value:1},{name:"B",value:2}],b=upsertLab(a,{name:"a",value:i},x=>labKey(x.name));return a.length===2&&b.length===2&&b[1].value===i;});
check("Invalid measurements",i=>{try{normalizeLab({metrics:[{name:"ADS",unit:"ms",context:"test",value:-i-1}]});return false;}catch{return true;}});
check("Main app session totals",i=>{const a={minutes:i%60,kills:i%100,camos:i%18},b={minutes:1,kills:2,camos:3},s=sessionSummary([a,b]);return s.minutes===a.minutes+1&&s.kills===a.kills+2&&s.camos===a.camos+3&&s.rate===s.camos/s.minutes*60;});
check("Main app TTK",i=>{const hp=1+i%300,dmg=1+(i>>>5)%100,rpm=1+i%2000;return Math.abs(ttkEstimate(hp,dmg,rpm)*rpm-(Math.ceil(hp/dmg)-1)*60000)<1e-7&&ttkEstimate(0,dmg,rpm)===null;});
check("Main app patch mode",i=>{const mode=["MW4","Warzone","DMZ"][i%3],game=i%2?"Warzone":"MW4";return patchModeMatches(mode,{game})===((mode==="Warzone")===(game==="Warzone"));});
check("Main app patch matching",i=>{const w={name:"Weapon-"+i},p={sections:[{points:["Updated Weapon-"+i,"Improved Optic-"+i,"Unrelated note"]}]};const r=patchMatchLines(p,w,{slots:{Optic:"Optic-"+i}});return r.length===2&&r[0].kind==="Weapon"&&r[1].kind==="Attachment";});
check("Main app goal affinity",i=>{const goal=["Balanced","Fast TTK","Low Recoil","Max Speed"][i%4];return goalAffinity({type:"Optic",goals:[goal]},goal)===6&&goalAffinity({type:"Optic",goals:[]},goal)===0;});
check("Main app date parsing",i=>safeDateTime("invalid-"+i+"-xyz")===0&&safeDateTime("2026-12-11T00:00:00Z")===1796947200000);
const fixtures=[];for(const g of GAMES){for(const mode of Object.keys(g[2])){for(const name of (SEEDS[g[0]]?.[mode]||"").split("|").filter(Boolean)){fixtures.push({game:g[0],mode,name,tiers:g[2][mode]});}}}
const classes=fixtures.map(x=>weaponClass(x.game,x.mode,x.name));
check("All catalog classifications",i=>{const j=i%fixtures.length,x=fixtures[j];return classes[j]!=="Unclassified"&&weaponClass(x.game,x.mode,x.name)===classes[j];});
const catalogs=fixtures.map(x=>({x,rows:sourceCatalog(x.game,x.mode,x.name),coverage:attachmentCoverage(x.game,x.mode,x.name)}));
for(const c of catalogs)if(c.rows.reduce((n,r)=>n+r.options.length,0)!==c.coverage.count)throw Error("coverage mismatch "+c.x.name);
check("All attachment scope counts",i=>{const c=catalogs[i%catalogs.length];return attachmentCoverage(c.x.game,c.x.mode,c.x.name).count===c.coverage.count&&sourceCatalog(c.x.game,c.x.mode,c.x.name).length===c.rows.length;});
const sourceRows=sourceCatalog("mw2-2022","Multiplayer","M4"),opt=sourceRows[0].options[0],slot=sourceRows[0].slot;
check("Personal attachment isolation",i=>{const name="QA personal "+i,rows=attachmentCatalog("mw2-2022","Multiplayer","M4",[{slot,name}]);return rows[0].options.some(x=>x.name===name)&&!sourceRows[0].options.some(x=>x.name===name);});
check("Attachment slot replacement",i=>{const lines=putCatalogAttachment("mw2-2022","Multiplayer","M4",[slot+": old"],slot,opt.name,"Standard");return lines.length===1&&lines[0]===slot+": "+opt.name;});
check("Attachment search",i=>attachmentSearch("mw2-2022","Multiplayer","M4",i%2?opt.name:"Nonexistent QA "+i)===(i%2===1));
check("Attachment limits",i=>buildLimit("bo6","Multiplayer",i%2?"Gunfighter":"Standard")===(i%2?8:5)&&buildLimit("bo6","Zombies","Gunfighter")===null);
check("Legacy attachment normalization",i=>cleanAttachment(" OPTIC  :  Test "+i+" ” ")==='optic: test '+i+' "');
const guard=window.MW4_FEED_GUARD,record={id:"official",date:"2024-02-29",game:"MW4",title:"Test",source:"https://www.callofduty.com/patchnotes/example",sections:[{title:"Weapons",points:["Test"]}]};
check("Feed archive preservation",i=>{const next=[record,{...record,id:"r"+i}];return guard.preservesArchive([record],next)&&!guard.preservesArchive(next,[record]);});
check("Feed status validation",i=>{const a={lastCheckedAt:"2026-12-11T08:00:00Z",lastSuccessfulAt:"2026-12-11T07:00:00Z",patchCount:i%2?1:2};return guard.status(a,[record])===(i%2===1);});
const share=window.MW4_SHARE,cat=window.MW4_ATTACHMENTS,ws=window.MW4_WEAPONS.filter(w=>cat.specs[w.id]?.types?.length);
check("Share invalid weapon rejection",i=>{try{share.normalize({weapon:"unknown-"+i,mode:"MW4",goal:"Balanced",apex:false,slots:{}});return false;}catch{return true;}});
check("Share fingerprint isolation",i=>{const w=ws[i%ws.length],b={weapon:w.id,mode:"MW4",goal:"Balanced",apex:false,slots:{}};return share.fingerprint(b)===share.fingerprint({...b,mode:"Warzone",goal:"Stealth"});});
check("Game-code namespace",i=>share.gameCodeLooksPlausible("A03-"+i.toString(36).toUpperCase())&&!share.gameCodeLooksPlausible("MW4C2-"+i));
console.log(JSON.stringify({expandedPassed:passed,suites:27,scopes:fixtures.length}));
}
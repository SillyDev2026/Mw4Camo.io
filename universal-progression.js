"use strict";
const PROGRESSION_SOURCES={"mw2":"https://www.callofduty.com/blog/2022/10/call-of-duty-modern-warfare-II-launch-progression-overview-ranks","mw3":"https://www.callofduty.com/blog/2023/11/call-of-duty-modern-warfare-III-launch-comms-challenges-weapon-camos","prestige":"https://www.callofduty.com/blog/2024/09/call-of-duty-modern-warfare-iii-warzone-wzm-season-6-haunting-returns-maps-modes-zombies-announcement","bo6":"https://www.callofduty.com/blog/2024/10/call-of-duty-black-ops-6-launch-progression-leveling-prestiging-challenges-intel","bo7":"https://www.callofduty.com/blog/2025/11/call-of-duty-black-ops-7-ready-for-launch-progression-prestige","morsMP":"https://dotesports.com/call-of-duty/news/all-camo-challenges-in-modern-warfare-3-multiplayer","morsZM":"https://dotesports.com/call-of-duty/news/all-camo-challenges-in-modern-warfare-3-zombies","mw19":"https://blog.activision.com/call-of-duty/2020-04/Become-a-True-Weapon-Master-with-Obsidian-Camo-Now-in-Call-of-Duty-Modern-Warfare","vg":"https://dotesports.com/call-of-duty/news/how-to-get-gold-diamond-atomic-dark-aether-camos-cod-vanguard","bocw":"https://callofduty.fandom.com/wiki/Weapon_Camouflage/Call_of_Duty%3A_Black_Ops_Cold_War","codm":"https://callofduty.fandom.com/wiki/Weapon_Camouflage/Call_of_Duty%3A_Mobile"};
const NAMED_BASE={
  "mw2-2022|Multiplayer|m4": [
    [
      "Scales",
      "50 kills"
    ],
    [
      "Desert Hybrid",
      "Requirement: confirm in-game"
    ],
    [
      "Dark Leaves",
      "Requirement: confirm in-game"
    ],
    [
      "New Urban",
      "Requirement: confirm in-game"
    ]
  ],
  "mw3-2023|MWIII Multiplayer|mcw": [
    [
      "Razor Feather",
      "Confirm count in-game"
    ],
    [
      "Skullflagration",
      "Confirm count in-game"
    ],
    [
      "Abyssal Fox",
      "Confirm count in-game"
    ],
    [
      "Menelaus Blue",
      "Confirm count in-game"
    ]
  ],
  "mw3-2023|MWIII Zombies|mcw": [
    [
      "Wyvern",
      "Confirm in-game"
    ],
    [
      "Vehement Rage",
      "Confirm in-game"
    ],
    [
      "Tempest Shards",
      "Confirm in-game"
    ],
    [
      "Toxic Spots",
      "Confirm in-game"
    ]
  ],
  "mw3-2023|MWIII Multiplayer|mors": [
    [
      "What's Your Sign?",
      "50 operator kills"
    ],
    [
      "Shadow",
      "50 kills shortly after ADS"
    ],
    [
      "At Ease",
      "10 longshot kills"
    ],
    [
      "The Horrors",
      "15 one-shot kills"
    ]
  ],
  "mw3-2023|MWIII Zombies|mors": [
    [
      "Necromancy",
      "250 zombie kills"
    ],
    [
      "Blight Hound",
      "250 kills with at least 4 perks"
    ],
    [
      "Apocalyptic",
      "50 mercenary kills"
    ],
    [
      "Apparition",
      "100 kills on enemies affected by your tactical"
    ]
  ],
  "mw3-2023|MWII Zombies (carry-forward)|m4": [
    [
      "Rancid Venom",
      "Confirm in-game"
    ],
    [
      "Dark Mist",
      "Confirm in-game"
    ],
    [
      "Nightmare",
      "Confirm in-game"
    ],
    [
      "Fertilizer",
      "Confirm in-game"
    ]
  ],
  "mw3-2023|MWIII Zombies|rgl-80": [
    [
      "Pathosis",
      "250 zombie kills"
    ]
  ],
  "mw3-2023|MWIII Zombies|gutter knife": [
    [
      "Foam Sands",
      "250 zombie kills"
    ]
  ],
  "mw3-2023|MWIII Zombies|karambit": [
    [
      "Ripped",
      "250 zombie kills"
    ]
  ],
  "mw3-2023|MWIII Zombies|stormender": [
    [
      "Deformed",
      "250 zombie kills"
    ]
  ],
  "mw3-2023|MWIII Zombies|soulrender": [
    [
      "Neuronic",
      "250 zombie kills"
    ]
  ],
  "mw3-2023|MWIII Zombies|gladiator": [
    [
      "Caliber",
      "250 zombie kills"
    ]
  ],
  "mw3-2023|MWII Multiplayer (carry-forward)|m4": [
    [
      "Scales",
      "50 kills"
    ],
    [
      "Desert Hybrid",
      "Requirement: confirm in-game"
    ],
    [
      "Dark Leaves",
      "Requirement: confirm in-game"
    ],
    [
      "New Urban",
      "Requirement: confirm in-game"
    ]
  ]
};

const ONE_BASE=new Set(["pila","jokr","strela-p","rpg-7","riot shield","combat knife","rgl-80","stormender","gutter knife","karambit","soulrender","gladiator","sledgehammer","spear","torque 35","dual kodachis","dual kamas","pickaxe","tonfa"]);
const BO_MILITARY={
 bo6:{Multiplayer:["Granite","Woodland","Savanna","Splinter","Moss","Saboteur","Digital","Tide","Red Tiger"],Zombies:["Slate","Desert","Evergreen","Rugged","Grim","Stripe","Oceanic","Whiteout","Purple Tiger"],Warzone:["Quartz","Tundra","Canyon","Pine","Undergrowth","Snakeskin","Siberia","Smolder","Blue Tiger"]},
 bo7:{Multiplayer:["Underbrush","Woodland","Slate Digital","Redwood","Poison","Toxic","Mountain","Stalker","Ruby Snake"],Zombies:["Char","Tundra","Flood Digital","Cedar","Marshland","Mire","Ravine","Skulk","Emerald Snake"],Endgame:["Foliage","Desert","City Digital","Pine","Forest","Sludge","Plateau","Nocturne","Topaz Snake"],Warzone:["Autumn","Arctic","Forest Digital","Balsam","Arid","Oil","Snowcap","Hunter","Sapphire Snake"]}
};
const BO7_SPECIAL={Multiplayer:["Diamondback","Raptor","Mainframe"],Zombies:["Mutilate","Slither","Pathfinder"],Endgame:["Cinder","Caiman","Network"],Warzone:["Shimmer","Tyrant","Trace"]};
const CATEGORY_TRACKS={
 "mw19|Multiplayer":["Spray Paint","Woodland","Digital","Dragon","Splinter","Topo","Tiger","Stripes","Reptile","Skulls"],
 "vg|Multiplayer":["Pack Tactics","Surgical","Predatory Ambition","Reptilian","Deadeye","Berserker","Wildcat","Survivalist","Mindgames","Death Artist"],
 "bocw|Multiplayer":["Spray","Stripes","Classic","Geometric","Flora","Science","Psychedelic"],
 "bocw|Zombies":["Grunge","Liquid","Brushstroke","Vintage","Fauna","Topography","Infection"],
 "codm|Completionist":["Sand","Dragon","Splinter","Tiger","Jungle","Reptile"]
};

const LEGACY_BASE={"bo2|Multiplayer":["DEVGRU","A-TACS AU","ERDL","Siberia","Choco","Blue Tiger","Bloodshot","Ghostex: Delta 6","Kryptek: Typhon","Carbon Fiber","Cherry Blossom","Art of War","Ronin","Skulls"],"bo3|Multiplayer":["Jungle Tech","Ash","Flectarn","Heat Stroke","Snow Job","Dante","Integer","6 Speed","Policia","Ardent","Burnt","Bliss","Battle","Chameleon"],"bo3|Zombies":["Contagious","Fear","WMD"],"bo4|Multiplayer":["Hunt","Patrol","Panther","Monsoon","Agitator","URD","Bengal","Massacre","Red Tiger","Roller Rink","Mother of Pearl","Purple Hex","Penthouse","Spectrum"],"bo4|Zombies":["Overgrowth","Tundra","Rend","Tropic","Roil","Mangrove","Clash","Dune","Green Tiger","Gutter Ball","Spore","Red Hex Redux","Emerald Ug","Silverfish"],"cod4|Multiplayer":["Desert","Woodland","Digital","Blue Tiger","Red Tiger"],"mw2-2009|Multiplayer":["Desert","Woodland","Arctic","Digital","Urban","Blue Tiger","Red Tiger","Fall"],"mw3-2011|Multiplayer":["Classic","Snow","Multicam","Digital Urban","Hex","Choco","Snake","Blue","Red","Autumn"]};
const LEGACY_SOURCES={bo2:'https://codmunity.gg/camo-tracker/guide/bo2',bo3:'https://callofduty.fandom.com/wiki/Weapon_Camouflage/Call_of_Duty:_Black_Ops_III',bo4:'https://callofduty.fandom.com/wiki/Red_Tiger_Camouflage',cod4:'https://callofduty.fandom.com/wiki/Weapon_Camouflage', 'mw2-2009':'https://callofduty.fandom.com/wiki/Weapon_Camouflage','mw3-2011':'https://callofduty.fandom.com/wiki/Gold_Camouflage'};
function legacyRequirement(game,mode,name,label){if(game!=='bo3'||typeof weaponClass!=='function')return 'Weapon-specific requirement · verify in-game';const c=weaponClass(game,mode,name),i=LEGACY_BASE[game+'|'+mode].indexOf(label);if(mode==='Zombies'){const counts=c==='Assault Rifles'||c==='Light Machine Guns'?[100,300,600]:c==='Submachine Guns'||c==='Shotguns'?[80,250,500]:c==='Sniper Rifles'||c==='Pistols'?[50,100,200]:name==='XM-53'?[25,50,100]:null;return counts?counts[i]+' zombie kills':'Requirement not verified';}if(i<9){const counts=[5,10,15,20,30,40,50,75,100];if(['Assault Rifles','Submachine Guns','Light Machine Guns','Pistols'].includes(c))return counts[i]+' headshot medals';if(['Shotguns','Sniper Rifles'].includes(c))return counts[i]+' One Shot, One Kill medals';if(c==='Launchers')return 'Destroy '+counts[i]+' scorestreaks';}if(['Assault Rifles','Submachine Guns','Light Machine Guns','Pistols','Shotguns','Sniper Rifles'].includes(c)){if(i===9)return ['Assault Rifles','Sniper Rifles','Pistols'].includes(c)?'10 longshot medals':'10 revenge medals';return ['50 kills without attachments','50 kills with optic and five attachments','5 double-kill medals with this weapon','5 Bloodthirsty medals with this weapon'][i-10]??'Requirement not verified';}return 'Weapon-specific requirement · verify in-game';}

const SPECIAL_DATA={
"bo7|Multiplayer|m15 mod 0":[["Diamondback","50 kills while moving"],["Raptor","40 objective kills"],["Mainframe","20 kills with an underbarrel launcher"]],
"bo7|Zombies|m15 mod 0":[["Mutilate","300 hip-fire kills"],["Slither","3 consecutive critical kills, 5 times"],["Pathfinder","300 kills with Fire Works activations"]],
"bo7|Endgame|m15 mod 0":[["Cinder","50 kills shortly after sprinting"],["Caiman","100 eliminations with 4x or higher optic"],["Network","100 Fear enemy eliminations"]],
"bo7|Multiplayer|ds20 mirage":[["Diamondback","50 eliminations with 4x or higher optic"],["Raptor","50 eliminations with suppressor"],["Mainframe","50 eliminations with Gunfighter and 8 attachments"]],
"bo7|Zombies|ds20 mirage":[["Mutilate","10 kills without damage, 10 times"],["Slither","150 eliminations with tier 2 or higher armor"],["Pathfinder","5 eliminations with Dead Wire equipped"]],
"bo7|Endgame|ds20 mirage":[["Cinder","3 rapid kills, 10 times"],["Caiman","25 kills shortly after sliding, diving or wall-jumping"],["Network","100 eliminations with extended magazine"]],
 "bo6|Zombies|xm4":[["Liquify","300 eliminations with Napalm Burst"],["Mainframe","30 Vermin eliminations"]],
 "bo6|Warzone|xm4":[["Emulsion","5 kills while under an enemy UAV"],["Artificial","10 kills while moving"]],
 "bo7|Multiplayer|mxr-17":[["Diamondback","50 eliminations with 5+ attachments"],["Raptor","30 kills during or just after sprinting"],["Mainframe","20 kills using an underbarrel launcher"]],
 "bo7|Zombies|mxr-17":[["Mutilate","5 rapid critical kills, 15 times"],["Slither","10 kills without reloading, 15 times"],["Pathfinder","300 kills with Cryo Freeze"]],
 "bo7|Endgame|mxr-17":[["Cinder","100 eliminations with 8 attachments"],["Caiman","100 eliminations at Rare rarity or higher"],["Network","3 rapid kills, 10 times"]],
 "bo7|Warzone|mxr-17":[["Shimmer","5 headshot kills"],["Tyrant","5 eliminations using a suppressor"],["Trace","5 eliminations without damage"]]
};
const MASTERY_DATA={
 "bo7|Multiplayer|mxr-17":["3 kills without dying 10 times","6 assault rifles with Shattered Gold; 10 double kills or better","30 weapons with Arclight; 5 kills without dying 3 times","30 weapons with Tempest"],
 "bo7|Zombies|mxr-17":["10 rapid kills 15 times","6 assault rifles with Golden Dragon; 20 consecutive kills without damage 5 times","30 weapons with Bloodstone; 10 elite zombie eliminations","30 weapons with Doomsteel"],
 "bo7|Endgame|mxr-17":["20 special enemy eliminations","6 assault rifles with Molten Gold; 100 Zone III or IV enemy eliminations","30 weapons with Moonstone; 10 elite enemy eliminations","30 weapons with Chroma Flux"],
 "mw3-2023|MWIII Multiplayer|mors":["50 kills using a magnified optic","15 headshots with MORS Dot Sight","2 headshots in one life, 10 times","Complete 36 Priceless challenges"],
 "mw3-2023|MWIII Multiplayer|mcw":["3 kills in one magazine, 10 times","3 kills without dying, 10 times"]
};

function camoGroups(id,mode,name,tiers){
 const groups=[],key=id+"|"+mode+"|"+weaponKey(name),catalog=typeof catalogEntry==="function"?catalogEntry(id,mode,name):null,seeded=(SEEDS[id]?.[mode]||"").split("|").some(x=>weaponKey(x)===weaponKey(name));
 const slot=(id,label,detail,source)=>({id,label,detail,source});
 const group=(kind,title,items)=>{if(items.length)groups.push({kind,title,items});};
 if(mode==="Weapon Prestige"){
  if(id==="bo7"){const named={"mxr-17":["Skulls","Dia De Muertos","Afterlife"],"m15 mod 0":["Graffiti","Wildcard","Obscured"],"ds20 mirage":["Fracture","Nocturnal","Oni"]}[weaponKey(name)];const labels=[named?.[0]??"Prestige 1 Camo",named?.[1]??"Prestige 2 Camo","Cobalt Circuit","Vermilion Cypher","Violet Network",named?.[2]??"Prestige Master 250 Camo"];const detail=["Reach max weapon level and enter Prestige 1","Reach max weapon level again and enter Prestige 2","Weapon Prestige Master level 100","Weapon Prestige Master level 150","Weapon Prestige Master level 200","Weapon Prestige Master level 250"];group("prestige","WEAPON PRESTIGE",tiers.map((t,i)=>slot(t,labels[i]??t,detail[i]??"Verify in-game",weaponKey(name)==="mxr-17"?"https://www.callofduty.com/guides/blackops7/weapons/assault-rifle/mxr-17":PROGRESSION_SOURCES.bo7)));return groups;}
  const xp=[150000,200000,250000,300000];group("prestige","WEAPON PRESTIGE",tiers.map((t,i)=>slot(t,t,id==="mw3-2023"?xp[i].toLocaleString("en-US")+" additional weapon XP"+(i===0?" after max level":" after previous prestige camo"):["Complete Weapon Prestige 1","Complete Weapon Prestige 2","Reach Weapon Prestige Master level 250"][i],PROGRESSION_SOURCES[id==="mw3-2023"?"prestige":"bo7"])));return groups;
 }
 if((id==="mw2-2022"||id==="mw3-2023")&&tiers.length){
  const named=catalog?.base??NAMED_BASE[key],count=named?.length??(seeded?(ONE_BASE.has(weaponKey(name))?1:4):0),source=id==="mw2-2022"?PROGRESSION_SOURCES.mw2:PROGRESSION_SOURCES.mw3;
  group("base","BASE CAMOS",Array.from({length:count},(_,i)=>slot("Base Camo "+(i+1),named?.[i]?.[0]??"Base Camo "+(i+1),named?.[i]?.[1]??"Challenge slot · name, count and level unverified; check in-game",catalog?.source??(key.endsWith("|mors")?PROGRESSION_SOURCES[mode.includes("Zombies")?"morsZM":"morsMP"]:source))));
 }
 if((id==="bo6"||id==="bo7")&&tiers.length){
  const military=BO_MILITARY[id]?.[mode]??[],special=id==="bo7"?BO7_SPECIAL[mode]??[]:[],specific=catalog?.special?.length?catalog.special:SPECIAL_DATA[key]??[],source=PROGRESSION_SOURCES[id];
  group("military","MILITARY CAMOS",Array.from({length:9},(_,i)=>slot("Military Camo "+(i+1),catalog?.military?.[i]?.[0]??military[i]??"Military Camo "+(i+1),catalog?.military?.[i]?.[1]??(id==="bo7"&&["mxr-17","m15 mod 0","ds20 mirage"].includes(weaponKey(name))&&["Multiplayer","Zombies","Endgame"].includes(mode)?({Multiplayer:[5,10,20,30,40,50,60,70,80],Zombies:[50,100,200,300,400,500,650,800,1000],Endgame:[25,50,100,150,200,250,300,400,500]}[mode][i]+(mode==="Multiplayer"?" headshots":" critical kills")):"Milestone "+(i+1)+" · confirm weapon-specific requirement"),catalog?.military?.[i]?catalog.source:source)));
  group("special","SPECIAL CAMOS",Array.from({length:id==="bo7"?3:2},(_,i)=>slot("Special Camo "+(i+1),specific[i]?.[0]??special[i]??"Special Camo "+(i+1),specific[i]?.[1]??"Weapon-specific challenge · confirm in-game",catalog?.special?.length?catalog.source:source)));
 }
 if(CATEGORY_TRACKS[id+"|"+mode]&&seeded&&!ONE_BASE.has(weaponKey(name))){
  group("category","BASE CAMO CATEGORY CHECKLIST",CATEGORY_TRACKS[id+"|"+mode].map(t=>slot("Category: "+t,t,"Check when all camos in this category are earned; not an individual camo",PROGRESSION_SOURCES[id])));
 }
 if(LEGACY_BASE[id+"|"+mode]&&seeded&&!ONE_BASE.has(weaponKey(name))&&!(id==="bo3"&&mode==="Zombies"&&name==="BlackCell"))group("base","BASE CAMOS",LEGACY_BASE[id+"|"+mode].map(t=>slot(t,t,legacyRequirement(id,mode,name,t),LEGACY_SOURCES[id])));
 group("mastery","MASTERY CAMOS",tiers.map((t,i)=>slot(t,t,catalog?.mastery?.[t]??(id==="bo3"&&mode==="Zombies"&&t==="Red Hex"&&typeof weaponClass==="function"?({ "Assault Rifles":"1000 zombie kills","Light Machine Guns":"1000 zombie kills","Submachine Guns":"900 zombie kills","Shotguns":"900 zombie kills","Sniper Rifles":"400 zombie kills","Pistols":"400 zombie kills"}[weaponClass(id,mode,name)]??(name==="XM-53"?"200 zombie kills":null)):null)??MASTERY_DATA[key]?.[i]??(i===0&&groups.length?"Complete applicable base challenges, then this mastery challenge":"Verify in-game mastery requirement"),catalog?.mastery?.[t]?catalog.source:null)));
 return groups;
}
function trackIds(groups){return groups.flatMap(g=>g.items.map(x=>x.id));}
function effectiveCamos(done,groups){const result=new Set(done);const mastery=groups.find(g=>g.kind==="mastery"),military=groups.find(g=>g.kind==="military"),special=groups.find(g=>g.kind==="special");
 for(const g of groups){for(const x of g.items)if(x.id!==x.label&&done.includes(x.label))result.add(x.id);}
 for(const g of groups.filter(g=>["mastery","military","prestige"].includes(g.kind))){let last=-1;g.items.forEach((x,i)=>{if(result.has(x.id))last=i;});g.items.slice(0,last+1).forEach(x=>result.add(x.id));}
 if(mastery?.items.some(x=>result.has(x.id)))for(const g of groups.filter(g=>["base","military","special","category"].includes(g.kind)))for(const x of g.items)result.add(x.id);
 if(special?.items.some(x=>result.has(x.id)))for(const x of military?.items??[])result.add(x.id);
 return [...result];}
function toggleCamo(done,groups,id,checked){const current=new Set(effectiveCamos(done,groups)),g=groups.find(g=>g.items.some(x=>x.id===id));if(!g){checked?current.add(id):current.delete(id);return [...current];}
 const i=g.items.findIndex(x=>x.id===id),ordered=["mastery","military","prestige"].includes(g.kind);
 const add=items=>{for(const x of items)current.add(x.id);},remove=items=>{for(const x of items){current.delete(x.id);if(x.id!==x.label)current.delete(x.label);}};
 if(checked){add(ordered?g.items.slice(0,i+1):[g.items[i]]);return effectiveCamos([...current],groups);}
 remove(ordered?g.items.slice(i):[g.items[i]]);
 if(["base","military","special","category"].includes(g.kind))for(const other of groups.filter(x=>x.kind==="mastery"||(g.kind==="military"&&x.kind==="special")))remove(other.items);
 return [...current];}

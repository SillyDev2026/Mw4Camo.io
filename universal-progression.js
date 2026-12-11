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

const VG_CATEGORY_DATA=[{"name":"Pack Tactics","requirements":{"atomic":{"Assault Rifles":{"default":"Get 400 Eliminations"},"Pistols":{"default":"Get 200 Eliminations"},"Launchers":{"default":"Get 100 Eliminations","MK11 Launcher":"Get 200 Eliminations"},"Light Machine Guns":{"default":"Get 400 Eliminations"},"Marksman Rifles":{"default":"Get 300 Eliminations"},"Melee":{"default":"Get 50 Eliminations"},"Shotguns":{"default":"Get 300 Eliminations"},"Sniper Rifles":{"default":"Get 300 Eliminations"},"Submachine Guns":{"default":"Get 400 Eliminations"}},"aether":{"Assault Rifles":{"default":"In Zombies, get 4000 Eliminations"},"Pistols":{"default":"In Zombies, get 4000 Eliminations"},"Launchers":{"default":"In Zombies, get 2500 Eliminations"},"Light Machine Guns":{"default":"In Zombies, get 4000 Eliminations"},"Marksman Rifles":{"default":"In Zombies, get 4000 Eliminations"},"Melee":{"default":"In Zombies, Get 1000 Eliminations","Combat Shield":"In Zombies, get 750 kills"},"Shotguns":{"default":"In Zombies, get 4000 Eliminations"},"Sniper Rifles":{"default":"In Zombies, get 4000 Eliminations"},"Submachine Guns":{"default":"In Zombies, get 4000 Eliminations"}}}},{"name":"Surgical","requirements":{"atomic":{"Assault Rifles":{"default":"Get 100 Headshots","STG44":"Get 50 Headshots","NZ-41":"Get 50 Headshots","Cooper Carbine":"Get 50 Headshots","KG M40":"Get 50 Headshots"},"Pistols":{"default":"Get 50 Headshots"},"Launchers":{"default":"Destroy 100 Enemy Killstreaks, Equipment or Field Upgrades"},"Light Machine Guns":{"default":"Get 100 Headshots"},"Marksman Rifles":{"default":"Get 100 Headshots"},"Melee":{"default":"Get 50 Backstabber Kills","Combat Shield":"Get 30 Backstabber Kills"},"Shotguns":{"default":"Get 50 Headshots"},"Sniper Rifles":{"default":"Get 50 Headshots"},"Submachine Guns":{"default":"Get 100 Headshots","MP-40":"Get 50 Headshots","Sten":"Get 50 Headshots"}},"aether":{"Assault Rifles":{"default":"In Zombies, get 800 Critical Kills"},"Pistols":{"default":"In Zombies, get 800 Critical Kills"},"Launchers":{"default":"In Zombies, get 3 rapid Kills 50 times"},"Light Machine Guns":{"default":"In Zombies, get 800 Critical Kills"},"Marksman Rifles":{"default":"In Zombies, get 800 Critical Kills"},"Melee":{"default":"In Zombies, get 10 rapid Kills 50 times","Combat Shield":"In Zombies, get 5 rapid Kills 50 times"},"Shotguns":{"default":"In Zombies, get 800 Critical Kills"},"Sniper Rifles":{"default":"In Zombies, get 800 Critical Kills"},"Submachine Guns":{"default":"In Zombies, get 800 Critical Kills"}}}},{"name":"Predatory Ambition","requirements":{"atomic":{"Assault Rifles":{"default":"Get 50 Multikills"},"Pistols":{"default":"Get 50 Multikills"},"Launchers":{"default":"Destroy 50 Ground Killstreaks or Field Upgrades","MK11 Launcher":"Get 50 Longshot Kills"},"Light Machine Guns":{"default":"Get 50 Multikills"},"Marksman Rifles":{"default":"Get 50 Multikills"},"Melee":{"default":"Get 30 Slide Kills"},"Shotguns":{"default":"Get 50 Multikills"},"Sniper Rifles":{"default":"Get 50 Multikills"},"Submachine Guns":{"default":"Get 50 Multikills"}},"aether":{"Assault Rifles":{"default":"In Zombies, get 4000 Pack-a-Punched Eliminations"},"Pistols":{"default":"In Zombies, get 4000 Pack-a-Punched Eliminations"},"Launchers":{"default":"In Zombies, get 2500 Pack-a-Punched Eliminations"},"Light Machine Guns":{"default":"In Zombies, get 4000 Pack-a-Punched Eliminations"},"Marksman Rifles":{"default":"In Zombies, get 4000 Pack-a-Punched Eliminations"},"Melee":{"default":"In Zombies, get 1000 Pack-a-Punched Eliminations","Combat Shield":"In Zombies, absorb 100 enemy Melee attacks"},"Shotguns":{"default":"In Zombies, get 4000 Pack-a-Punched Eliminations"},"Sniper Rifles":{"default":"In Zombies, get 4000 Pack-a-Punched Eliminations"},"Submachine Guns":{"default":"In Zombies, get 4000 Pack-a-Punched Eliminations"}}}},{"name":"Reptilian","requirements":{"atomic":{"Assault Rifles":{"default":"Get 5 Kills Without Dying 30 Times"},"Pistols":{"default":"Get 5 Kills Without Dying 30 Times"},"Launchers":{"default":"Destroy 50 Enemy Aerial Killstreaks","Panzerfaust":"Get 50 Longshot Kills","MK11 Launcher":"Get 50 Double Kills"},"Light Machine Guns":{"default":"Get 5 Kills Without Dying 30 Times"},"Marksman Rifles":{"default":"Get 5 Kills Without Dying 30 Times"},"Melee":{"default":"Get 30 Double Kills"},"Shotguns":{"default":"Get 5 Kills Without Dying 30 Times"},"Sniper Rifles":{"default":"Get 5 Kills Without Dying 30 Times","3-Line Rifle":"Get 100 Prone Kills"},"Submachine Guns":{"default":"Get 5 Kills Without Dying 30 Times"}},"aether":{"Assault Rifles":{"default":"In Zombies, get 10 rapid Kills 50 times"},"Pistols":{"default":"In Zombies, get 10 rapid Kills 50 times"},"Launchers":{"default":"In Zombies, kill 5 or more enemies with a single shot 50 times"},"Light Machine Guns":{"default":"In Zombies, get 10 rapid Kills 50 times"},"Marksman Rifles":{"default":"In Zombies, get 10 rapid Kills 50 times"},"Melee":{"default":"In Zombies, get 20 or more consecutive Kills without getting hit 20 times"},"Shotguns":{"default":"In Zombies, get 10 rapid Kills 50 times"},"Sniper Rifles":{"default":"In Zombies, get 10 rapid Kills 50 times"},"Submachine Guns":{"default":"In Zombies, get 10 rapid Kills 50 times"}}}},{"name":"Deadeye","requirements":{"atomic":{"Assault Rifles":{"default":"Get 50 Long Range Kills"},"Pistols":{"default":"Get 50 Long Range Kills"},"Launchers":{"default":"Destroy 3 Enemy Killstreaks in 1 Game 30 Times","MK11 Launcher":"Get 50 Triple Kills"},"Light Machine Guns":{"default":"Get 50 Long Range Kills"},"Marksman Rifles":{"default":"Get 50 Long Range Kills"},"Melee":{"default":"Get 30 Kills While Enemy is Stunned or Flashed"},"Shotguns":{"default":"Get 50 Long Range Kills"},"Sniper Rifles":{"default":"Get 50 Long Range Kills"},"Submachine Guns":{"default":"Get 50 Long Range Kills"}},"aether":{"Assault Rifles":{"default":"In Zombies, get 2000 Eliminations as a result of an equipped Covenant"},"Pistols":{"default":"In Zombies, get 2000 Eliminations as a result of an equipped Covenant"},"Launchers":{"default":"In Zombies, get 20 Sturmkrieger Eliminations"},"Light Machine Guns":{"default":"In Zombies, get 2000 Eliminations as a result of an equipped Covenant"},"Marksman Rifles":{"default":"In Zombies, get 2000 Eliminations as a result of an equipped Covenant"},"Melee":{"default":"In Zombies, get 20 Sturmkrieger Eliminations"},"Shotguns":{"default":"In Zombies, get 2000 Eliminations as a result of an equipped Covenant"},"Sniper Rifles":{"default":"In Zombies, get 2000 Eliminations as a result of an equipped Covenant"},"Submachine Guns":{"default":"In Zombies, get 2000 Eliminations as a result of an equipped Covenant"}}}},{"name":"Berserker","requirements":{"atomic":{"Assault Rifles":{"default":"Get 100 Close Range Kills"},"Pistols":{"default":"Get 50 Close Range Kills"},"Light Machine Guns":{"default":"Get 100 Close Range Kills"},"Marksman Rifles":{"default":"Get 100 Close Range Kills"},"Shotguns":{"default":"Get 100 Close Range Kills"},"Sniper Rifles":{"default":"Get 100 Close Range Kills"},"Submachine Guns":{"default":"Get 100 Close Range Kills"}},"aether":{"Assault Rifles":{"default":"In Zombies, get 100 Boom-Schreier Eliminations"},"Pistols":{"default":"In Zombies, get 100 Boom-Schreier Eliminations"},"Light Machine Guns":{"default":"In Zombies, get 100 Boom-Schreier Eliminations"},"Marksman Rifles":{"default":"In Zombies, get 100 Boom-Schreier Eliminations"},"Shotguns":{"default":"In Zombies, get 100 Boom-Schreier Eliminations"},"Sniper Rifles":{"default":"In Zombies, get 100 Boom-Schreier Eliminations"},"Submachine Guns":{"default":"In Zombies, get 100 Boom-Schreier Eliminations"}}}},{"name":"Wildcat","requirements":{"atomic":{"Assault Rifles":{"default":"Get 250 Eliminations with 10 Attachments Equipped"},"Pistols":{"default":"Get 50 Kills After Recently Swapping to Your Primary or Secondary Weapon"},"Light Machine Guns":{"default":"Get 100 Bullet Penetration Kills"},"Marksman Rifles":{"default":"Get 50 Quick Scope Kills"},"Shotguns":{"default":"Get 100 One Shot Kills"},"Sniper Rifles":{"default":"Get 50 Kills While Holding You Breath"},"Submachine Guns":{"default":"Get 100 Hipfire Kills"}},"aether":{"Assault Rifles":{"default":"In Zombies, get 20 Sturmkrieger Eliminations"},"Pistols":{"default":"In Zombies, get 20 Sturmkrieger Eliminations"},"Light Machine Guns":{"default":"In Zombies, get 20 Sturmkrieger Eliminations"},"Marksman Rifles":{"default":"In Zombies, get 20 Sturmkrieger Eliminations"},"Shotguns":{"default":"In Zombies, get 20 Sturmkrieger Eliminations"},"Sniper Rifles":{"default":"In Zombies, get 20 Sturmkrieger Eliminations"},"Submachine Guns":{"default":"In Zombies, get 20 Sturmkrieger Eliminations"}}}},{"name":"Survivalist","requirements":{"atomic":{"Assault Rifles":{"default":"Get 100 Kills with Certain Attachments Equipped","STG44":"Get 100 ADS Kills with the Krausnick 220mm Rapid Barrel, 7.62 Gorenko 30 Round Mags, and VDD 27 Precision Stock Equipped","Bar":"Get 50 Longshot Kills with the CGC 30\" XL Barrel, Pistol Grip Custom Stock, and Discard Proficiency Equipped","AS44":"Get 100 Hipfire Kills with the Empress 400mm Barrel, .30 Russian Short 60 Round Mags, and Steady Proficiency Equipped","Automaton":"Get 100 Kills While Moving with the 6.5mm Sakura 45 Round Mags, ZAC Skeletal Stock, and Spotter Proficiency Equipped","Itra Burst":"Get 100 Hipfire Kills with the Imerito 180mm 02BI Barrel, 8mm Klauser 12 Round Fast Mags, and Botti SSI Skeletal Equipped","NZ-41":"Get 50 Headshots with the Orbweaver 360mm BC Barrel, LOR MK3 SC Stock, and Defender Kit Equipped","Volkssturmgewehr":"Get 100 ADS Kills with the VDD 287mm Barrel, 8mm Kurz 20 Round Fast Mags, and Krausnick S12V PS Stock Equipped","Cooper Carbine":"Get 100 ADS Kills with the 22\" Cooper Custom Barrel, Cooper Custom Padded Stock, and Hardscope Proficiency Equipped","KG M40":"Get 50 Headshot Kills with the VDD 24SZ Adjustable Stock, 8mm Klauser 20 Round Mags, and Discard Proficiency Equipped"},"Pistols":{"1911":"Get 50 ADS Kills with the Gracey Short No. #2 Barrel, .30 Russian Short 8 Round Mags, and Steady Trigger Equipped","default":"Get 50 Kills with Certain Attachments Equipped","Ratt":"Get 50 ADS Kills with the ZAC 98mm Barrel, 9mm 6 Round Fast Mags, and Lightweight Trigger Equipped","Klauser":"Get 50 ADS Kills with the Fitzherbert 200mm BL Barrel, .45 ACP 8 Round Mags, and Steady Trigger Equipped","Machine Pistol":"Get 50 ADS Kills with the Burst-Fire Conversion Barrel, 7.62 Gorenko 40 Round Mags, and Steady Trigger Equipped","Top Break":"Get 50 Kills Without Taking Damage from that Enemy with the Wilkie W-4 Stub Barrel, .30 Russian Short Mags, and Hair Trigger Equipped"},"Light Machine Guns":{"default":"Get 100 Kills with Certain Attachments Equipped","Bren":"Get 100 Longshot Kills with the Queens 775m Scepter Barrel, .303 British 100 Round Drums Mags, and Queens Model 11 BH Stock Equipped","MG42":"Get 100 Hipfire Kills with the Krausnick 355mm Rapid Barrel, Removed Stock, and Tight Grip Proficiency Equipped","DP27":"Get 100 100 ADS Kills with the Kovalevskaya 680mm B02D Barrel, 7.62x54mmR 105 Round Pans Mags, and Spotter Proficiency Equipped","Type 11":"Get 100 Hipfire Kills While Moving with the Warubachi 352mm Barrel, Shiraishi Skeletal Stock, and Steady Proficiency Equipped","Whitley":"Get 100 Kills While Crouched or Prone with the 26\" Gracey Rapid Barrel, .30-06 120 Round Mags, and CGC R2 Padded Stock Equipped"},"Marksman Rifles":{"default":"Get 100 Kills with Certain Attachments Equipped","M1 Garand":"Get 100 ADS Kills with the Cooper 25\" Custom Barrel, CGC G2 Thumbhole Stock, and .303 8 Round Mags Equipped","SVT-40":"Get 100 Headshots with the .303 British 10 Round Mags, Kovalevskaya S02 Weighted Stock, and Focus Proficiency Equipped","G-43":"Get 100 ADS Kills with the .30-06 10 Round Mags, ZP MS02 Custom Stock, and Quickscope Proficiency Equipped"},"Shotguns":{"default":"Get 100 Kills with Certain Attachments Equipped","Combat Shotgun":"Get 100 ADS Kills with the Chariot 16\" Short Barrel, 12 Gauge 5 Round Tube Mags, and CGC 2M Wire Stock Equipped","Double Barrel":"Get 50 Headshots with the Wilkie Huntsman Barrel, Wilkie Marksman Stock, and Vital Proficiency Equipped","Gracey Auto":"Get 100 Hipfire Kills with the CGC 22\" Rapid Barrel, 12 Gauge 7 Round Mags, and Chariot Sport Stock Equipped","Einhorn Revolving":"Get 50 Kills Without Taking Damage from that Enemy with the Sawed-Off Barrel, 16 Gauge 7 Round Cylinder Mags, and Reisdorf Folding Stock Equipped"},"Sniper Rifles":{"default":"Get 100 Kills with Certain Attachments Equipped","Kar98k":"Get 100 Kills Without Taking Damage from that Enemy with the Krausnick Scout Barrel, 6.5mm Sakura 5 Round Mags, and the Unmarked Proficiency Equipped","Type 99":"Get 100 Longshot Kills with the Shiraishi 712mm Sniper Barrel, Shiraishi Precision Stock, and Spotter Proficiency Equipped","3-Line Rifle":"Get 50 Longshot Kills with the 270mm Voz Carbine Barrel, .30-06 20 Round Mags, and Kovalevskaya S01 Stock Equipped","Gorenko Anti-Tank Rifle":"Get 100 Kills After Recently Aiming Down Sights with the 420mm Empress Barrel, ZAC Custom Precision Stock, and Discard Proficiency Equipped"},"Submachine Guns":{"default":"Get 100 Kills with Certain Attachments Equipped","MP-40":"Get 50 Longshot Kills with the Krausnick 317mm 04B Barrel, 8mm Kurz 32 Round Mags, and VDD 34M Padded Stock Equipped","M1928":"Get 100 Kills Without Taking Damage from that Enemy with the Chariot 2.5\" Rapid Barrel, CGC Wire Grip Stock, and Disable Proficiency Equipped","Type 100":"Get 50 Longshot Kills with the Warubachi 134mm Rapid Barrel, 8mm Kurz 40 Round Drums Mags, and Shiraishi T100 Stock Equipped","PPSh-41":"Get 100 Kills Without Taking Damage from that Enemy with the 8mm Nambu 71 Round Mags, Empress S12P Stock, and Tiger Grip Proficiency Equipped","Sten":"Get 100 ADS KIils with the Hockenson 248mm Burst Barrel, .45 ACP 20 Round Fast Mags, and Gawain Custom Stock Equipped","Owen Gun":"Get 100 Hipfire Kills While Moving with the 9mm 72 Round Mags, LOR Folding Stock, and Steady Proficiency Equipped"}},"aether":{"Assault Rifles":{"default":"In Zombies, get 2000 Eliminations with 7 Attachments Equipped"},"Pistols":{"default":"In Zombies, get 2000 Eliminations with 7 Attachments Equipped"},"Light Machine Guns":{"default":"In Zombies, get 2000 Eliminations with 7 Attachments Equipped"},"Marksman Rifles":{"default":"In Zombies, get 2000 Eliminations with 7 Attachments Equipped"},"Shotguns":{"default":"In Zombies, get 2000 Eliminations with 7 Attachments Equipped"},"Sniper Rifles":{"default":"In Zombies, get 2000 Eliminations with 7 Attachments Equipped"},"Submachine Guns":{"default":"In Zombies, get 2000 Eliminations with 7 Attachments Equipped"}}}},{"name":"Mindgames","requirements":{"atomic":{"Assault Rifles":{"default":"Get 100 Kills with Certain Attachments Equipped","STG44":"Get 50 Headshots with the Krausnick 620mm Precision Barrel, .30 Russian Short 30 Round Mags, and Vital Proficiency Equipped","Bar":"Get 100 Bullet Pen Kills with the .50 BMG 20 Round Mags. Cooper SP Stock, and Driller Proficiency Equipped","AS44":"Get 100 ADS Kills with the ZAC 650mm Precision Barrel, 7.62x54mmR 30 Round Mags, and ZAC 12A Stock Equipped","Automaton":"Get 100 ADS Kills with the Anastasia Sniper Barrel, Empress Broadsword Stock, and Frenzy Proficiency Equipped","Itra Burst":"Get 100 ADS Kills with the Perfetto 140mm Rapida Barrel, Botti SMI Adjustable Stock, and Surveil Proficiency Equipped","NZ-41":"Get 100 ADS Kills with the Ravenwood 480mm NO.2 Barrel, .303 British 20 Round Fast Mags, Acrobatic Proficiency Equipped","Volkssturmgewehr":"Get 100 Kills While Moving with the 8mm Kurz 60 Round Drums Mags, SA Converted Stock, and Gung-Ho Proficiency Equipped","Cooper Carbine":"Get 50 Headshots with the 18\" Ragdoll G45 Barrel, 9mm 60 Round Drum Mags, and Vital Proficiency Equipped","KG M40":"Get 100 Close Range Kills with the VDD 390mm Rapid Barrel, 8mm Klauser 50 Round Drums, and VDD 22G Padded Stock Equipped"},"Pistols":{"1911":"Get 50 Kills Without Taking Damage from that Enemy with the Cooper Full-Auto Barrel, .45 ACP 18 Round Mags, and Steady Trigger Equipped","default":"Get 50 Kills with Certain Attachments Equipped","Ratt":"Get 50 Kills Without Taking Damage from that Enemy with the Empress 129mm B03TT Barrel, 7.62 Gorenko 9 Round Mags, and Heavy Trigger Equipped","Klauser":"Get 50 Headshots with the Fitzherbert 200mm BL Barrel, 9mm 12 Round Mags, and Heavy Trigger Equipped","Machine Pistol":"Get 50 Hipfire Kills with the VDD 140mm HE Barrel, 9mm 20 Round Mags, and Hair Trigger Equipped","Top Break":"Get 50 ADS Kills with the W-7 Barrel, .30 Russian Short Mags, and Steady Trigger Equipped"},"Light Machine Guns":{"default":"Get 100 Kills with Certain Attachments Equipped","Bren":"Get 100 ADS Kills with the Queens 615mm Crown Barrel, .50 BMG 50 Round Mags, and Oak & Shield 12B Stock Equipped","MG42":"Get 100 ADS Kills with the VDD 680mm 31M Barrel, 8mm Klauser 50 Round Fast Mags, and Krausnick S91MG Stock Equipped","DP27":"Get 100 Quickscope Kills with the ZAC 595mm Falchion Barrel, 7.62x54mmR 30 Round Fast Belts Mags, and Empress SK Adjustable Stock Equipped","Type 11":"Get 100 Kills While Crouched or Prone with the 6.5mm Sakura 90 Round Drums Mags, Warubachi Weighted Stock, and Pressure Proficiency Equipped","Whitley":"Get 100 ADS Kills with the 20\" Ragdoll RE2 Barrel, Gracey EK8 Stock, and Hardscope Proficiency Equipped"},"Marksman Rifles":{"default":"Get 100 Kills with Certain Attachments Equipped","M1 Garand":"Get 100 Kills While Crouched or Prone with the 6.5mm Sakura 16 Round Drum Mags, Chariot S1 Custom Stock, and the Spotter Proficiency","SVT-40":"Get 100 Kills Without Taking Damage from that Enemy with the Kovalevskaya 800mm B03 Barrel, Empress Crown Stock, and Vital Proficiency Equipped","G-43":"Get 100 Kills Without Taking Damage from that Enemy with the Wyvern 570mm Full-Auto Barrel, ZP Padded Stock, and Tight Grip Proficiency Equipped"},"Shotguns":{"default":"Get 100 Kills with Certain Attachments Equipped","Combat Shotgun":"Get 100 Hipfire While Moving with the Framble No. 3 Barrel, CGC 3M Adjustable Stock, and Steady Proficiency Equipped","Gracey Auto":"Get 100 Headshots with the Extra Range Mags, Chariot S Huntsman Stock, and Tight Grip Proficiency Equipped","Double Barrel":"Get 100 Hipfire Kills with the 16 Gauge Mags, Removed Stock, and Akimbo Proficiency Equipped","Einhorn Revolving":"Get 100 ADS Kills with the Klauser 710mm 02B Barrel, 12 Gauge S Round Cylinder Mags, and Wreck Proficiency Equipped"},"Sniper Rifles":{"default":"Get 100 Kills with Certain Attachments Equipped","Kar98k":"Get 100 ADS Kills with the Krausnick 560mm LWS03K Barrel, 8mm Klauser 3 Round Mags, and Reisdorf Wire Stock Equipped","Type 99":"Get 100 Headshots with the 8mm Klauser 5 Round Mags, Removed Stock, and Vital Proficiency Equipped","3-Line Rifle":"Get 100 ADS Kills with the .303 British 5 Round Mags, MN Custom Stock, and Shrouded Proficiency Equipped","Gorenko Anti-Tank Rifle":"Get 100 Kills while Moving with the 240mm ZAC Rapid Barrel, 13mm AM 7 Round Mags, and Anastasia Type 3B Stoyat Stock Equipped"},"Submachine Guns":{"default":"Get 100 Kills with Certain Attachments Equipped","MP-40":"Get 100 Kills Without Taking Damage from that Enemy with the VDD 285mm Shrouded Barrel, 7.62 Gorenko 32 Round Mags, and Unmarked Proficiency Equipped","M1928":"Get 100 Kills While Crouched or Prone with the CGC 12\" Cooling Barrel, 8mm Kurz 50 Round Drums Mags, and Chariot SI Stock Equipped","Type 100":"Get 100 Kills While Crouched or Prone with the Shiraishi 374mm Barrel, Shiraishi Weighted Stock, and Acrobatic Proficiency Equipped","PPSh-41":"Get 100 ADS Kills with the ZAC 300mm Barrel, .30 Russian Short 35 Round Mags, and Disable Proficiency Equipped","Sten":"Get 100 Kills While Moving with the 7.62 Gorenko 32 Round Mags, Gawain Para Stock, and Steady Proficiency Equipped","Owen Gun":"Get 100 ADS Kills with the Hockenson 305mm Precision Barrel, 9mm 20 Round Mags, and Acrobatic Proficiency Equipped"}},"aether":{"Assault Rifles":{"default":"In Zombies, get 3 or more rapid Critical Kills 30 times"},"Pistols":{"default":"In Zombies, get 3 or more rapid Critical Kills 30 times"},"Light Machine Guns":{"default":"In Zombies, get 3 or more rapid Critical Kills 30 times"},"Marksman Rifles":{"default":"In Zombies, get 3 or more rapid Critical Kills 30 times"},"Shotguns":{"default":"In Zombies, get 3 or more rapid Critical Kills 30 times"},"Sniper Rifles":{"default":"In Zombies, get 3 or more rapid Critical Kills 30 times"},"Submachine Guns":{"default":"In Zombies, get 3 or more rapid Critical Kills 30 times"}}}},{"name":"Death Artist","requirements":{"atomic":{"Assault Rifles":{"default":"Get 100 Kills with Certain Attachments Equipped","STG44":"Get 100 Kills While Moving with the .30 Russian Short 20 Round Mags, Konstanz Tactical Stock, and Pressure Proficiency Equipped","Bar":"Get 100 Kills While Moving with the Cooper 21\" Scythe Barrel, 8mm Klauser 20 Round Mags, and Acrobatic Proficiency Equipped","AS44":"Get 100 Kills While Moving with the Empress Falchion A Barrel, Kovalevskaya Custom Stock, and Disable Proficiency Equipped","Automaton":"Get 50 Longshot Kills with the Zac 600mm BFA Barrel, 6.5MM Sakura 75 Round Drums Mags, and Anastasia Padded Stock Equipped","Itra Burst":"Get 100 Quickscope Kills with the 6.5mm Sakura 20 Round Mags, Botti DII Grip Stock, and Quickscope Proficiency Equipped","NZ-41":"Get 100 Kills Without Taking Damage from that Enemy with the Orbweaver Custom Barrel, 8mm Klauser 30 Round Mags, and Orbweaver Folding Stock Equipped","Volkssturmgewehr":"Get 100 Kills Without Taking Damage from that Enemy with the Krausnick 428mm 05V Barrel, 7.62 Gorenko 30 Round Mags, and Perfectionist Proficiency Equipped","Cooper Carbine":"Get 100 Close Range Kills with the 8\" Ragdoll Short Barrel, .30 Carbine 20 Round Mags, and Cooper 45RS Stock","KG M40":"Get 100 Long Range Kills with the Nilsson 515mm Burst Barrel, .30-06 50 Round Drums, and Brace Proficiency Equipped"},"Pistols":{"1911":"Get 50 ADS Kills with the Gracey Short No. #2 Barrel, .45 ACP 5 Round Fast Mags, and Lightweight Trigger Equipped","default":"Get 50 Kills with Certain Attachments Equipped","Ratt":"Get 50 ADS Kills with the ZAC 98mm Barrel, .45 ACP 9 Round Mags, and Hair Trigger Equipped","Klauser":"Get 50 ADS Kills with the Wyvern 170mm 29L Barrel, .45 ACP 12 Round Mags, and Lightweight Trigger Equipped","Machine Pistol":"Get 50 ADS Kills with the VDD 35mm Short Barrel, 8mm Nambu 20 Round Mags, and Lightweight Trigger Equipped","Top Break":"Get 50 Kills Without Taking Damage from that Enemy with the W-7 Barrel, 9mm Mags, and Heavy Trigger Equipped"},"Light Machine Guns":{"default":"Get 100 Kills with Certain Attachments Equipped","Bren":"Get 100 Longshot Kills with the Queens 705mm Royal Barrel, Hockenson SP2B Stock, and Dismantle Proficiency Equipped","MG42":"Get 50 Longshot Kills with the Krausnick 450mm1342MG Barrel, 13mm Anti-Material 125 Round Mags, and Wreck Proficiency Equipped","DP27":"Get 100 Kills While Crouched or Prone with the .30-06 63 Round Pans Mags, Empress VZV Stock, and Defender Proficiency Equipped","Type 11":"Get 100 ADS Kills with the Sakura 261mm Barrel, 6.5mm Sakura 30 Round Mags, and Fleet Proficiency Equipped","Whitley":"Get 100 Long Range Kills with the 28\" Gracey Mk. 9 Barrel, .50 BMG 160 Round Boxes, and Frenzy Proficiency Equipped"},"Marksman Rifles":{"default":"Get 100 Kills with Certain Attachments Equipped","M1 Garand":"Get 50 Longshot Kills with the Cooper 25\" Custom Barrel, .30-06 12 Round Mags, and Acquisition Proficiency Equipped","SVT-40":"Get 100 Kills Without Taking Damage from that Enemy with the Kovalevskaya Custom Barrel, 6.5 Sakura 15 Round Mags, and Perfectionist Proficiency Equipped","G-43":"Get 100 ADS Kills with the Wyvern Burst Barrel, 8mm Klauser 20 Round Mags, and Fitzherbert Reinforced Stock Equipped"},"Shotguns":{"default":"Get 100 Kills with Certain Attachments Equipped","Combat Shotgun":"Get 50 Headshots with the Framble 18\" Precision Barrel, 16 Gauge 10 Round Drums Mags, and Vital Proficiency Equipped","Gracey Auto":"Get 100 ADS Kills with the Sawed-Off Barrel, CGC H4 Stock, and Frenzy Proficiency Equipped","Double Barrel":"Get 100 ADS Kills with the Sawed-Off Barrel, Fast Loading 12 Gauge Mags, and Panic Proficiency Equipped","Einhorn Revolving":"Get 100 Hipfire Kills While Moving with the Birdshot 5 Round Cylinder Mags, VDD Hunter Stock, and Gung-ho Proficiency Equipped"},"Sniper Rifles":{"default":"Get 100 Kills with Certain Attachments Equipped","Kar98k":"Get 50 Longshot Kills with the VDD 660mm 05HE Barrel, VDD Thumbhole Stock, and Shrouded Proficiency Equipped","Type 99":"Get 100 ADS Kills with the Sakura 776mm Barrel, 6.5mm Sakura 3 Round Fast Mags, and Sakura CVR Custom Stock Equipped","3-Line Rifle":"Get 50 Headshots with the 500mm MN Custom Barrel, .30-06 20 Round Mags, and Hardscope Proficiency Equipped","Gorenko Anti-Tank Rifle":"Get 100 Kills While Crouched or Prone with the 440mm Anastasia Custom Barrel, 13mm AM 10 Round Mags, and Kovalevskaya Type 2 Padded Stock Equipped"},"Submachine Guns":{"default":"Get 100 Kills with Certain Attachments Equipped","MP-40":"Get 50 Headshots with the VDD 189mm Short Barrel, VDD 34M Stock, and Steady Proficiency Equipped","M1928":"Get 100 ADS Kills with the .45 ACP 30 Round Fast Mags, Chariot Marksman Stock, and Steady Proficiency Equipped","Type 100":"Get 100 Hipfire Kills While Moving with the 8mm Nambu 20 Round Mags, Sakura Type 2 Stock, and Fleet Proficiency Equipped","PPSh-41":"Get 100 ADS Kills with the Kovalevskaya 230mm BO3P Barrel, 7.62mm Gorenko 71 Round Mags, and ZAC Folding Stock Equipped","Sten":"Get 50 Headshots with the Hockenson 348mm B13S Barrel, 9mm 20 Round Mags. and Steady Proficiency Equipped","Owen Gun":"Get 100 Close Range Kills with the Gawain 188mm Shrouded Barrel, Gawain H4 Folding Stock, and Wreck Proficiency Equipped"}},"aether":{"Assault Rifles":{"default":"In Zombies, get 20 or more consecutive Kills without getting hit 20 times"},"Pistols":{"default":"In Zombies, get 20 or more consecutive Kills without getting hit 20 times"},"Light Machine Guns":{"default":"In Zombies, get 20 or more consecutive Kills without getting hit 20 times"},"Marksman Rifles":{"default":"In Zombies, get 20 or more consecutive Kills without getting hit 20 times"},"Shotguns":{"default":"In Zombies, get 20 or more consecutive Kills without getting hit 20 times"},"Sniper Rifles":{"default":"In Zombies, get 20 or more consecutive Kills without getting hit 20 times"},"Submachine Guns":{"default":"In Zombies, get 20 or more consecutive Kills without getting hit 20 times"}}}}];
const VG_CATEGORY_SOURCE="https://github.com/carlssonemil/vanguard/tree/1eeaa10beb9d372ec597f6aea236d7ef5638c730";
function vgCategoryRows(mode,name){if(typeof weaponClass!=='function')return [];const c=weaponClass('vg',mode,name),track=mode==='Zombies'?'aether':'atomic';return VG_CATEGORY_DATA.flatMap(r=>{const req=r.requirements[track]?.[c],detail=req?.[name]??req?.default;return detail?[{id:'Category: '+r.name,label:r.name,detail:detail+' · complete the full category',source:VG_CATEGORY_SOURCE}]:[];});}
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
 if(id==="vg"&&seeded&&["Multiplayer","Zombies"].includes(mode)&&vgCategoryRows(mode,name).length){group("category","BASE CAMO CATEGORY CHECKLIST",vgCategoryRows(mode,name));}else if(CATEGORY_TRACKS[id+"|"+mode]&&seeded&&!ONE_BASE.has(weaponKey(name))){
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

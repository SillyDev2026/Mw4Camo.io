"use strict";
const fs=require("node:fs"),vm=require("node:vm");
const ctx=vm.createContext({});
for(const f of ["universal-camo-model.js","universal-progression.js"])vm.runInContext(fs.readFileSync(f,"utf8"),ctx);
vm.runInContext(`
const assert=(x,m)=>{if(!x)throw Error(m);};
const tiers=["Gilded","Forged","Priceless","Interstellar"],g=camoGroups("mw3-2023","MWIII Multiplayer","MORS",tiers);
assert(g[0].items.length===4&&g[0].items[2].label==="At Ease","MORS base");
assert(camoGroups("mw3-2023","MWIII Multiplayer","RGL-80",tiers)[0].items.length===1,"launcher exception");
assert(camoGroups("mw2-2022","Multiplayer","M4",["Gold"])[0].items[0].label==="Scales","MWII names");
assert(toggleCamo([],g,"Base Camo 4",true).length===1,"base independence");
assert(toggleCamo([],g,"Gilded",true).length===5,"Gilded prerequisites");
assert(toggleCamo(["Interstellar"],g,"Base Camo 1",false).length===3,"uncheck prerequisites");
assert(effectiveCamos(["Gilded"],g).length===5,"old mastery migration");
const bo=camoGroups("bo7","Multiplayer","MXR-17",["Shattered Gold"]);
assert(bo[0].items.length===9&&bo[1].items.length===3,"BO7 military/special");
assert(toggleCamo([],bo,"Special Camo 3",true).length===10,"special independent");
assert(toggleCamo([],bo,"Shattered Gold",true).length===13,"BO7 mastery");
const p=camoGroups("mw3-2023","Weapon Prestige","MORS",["One Trick","Molten Obsidian","Mercury","Constellation's End"]);
assert(p.length===1&&p[0].kind==="prestige"&&p[0].items[3].detail.includes("300,000"),"prestige XP");
assert(toggleCamo([],p,"Mercury",true).length===3,"prestige chain");
assert(camoGroups("bo6","Multiplayer","XM4",["Gold"])[1].items.length===2,"BO6 special");
assert(camoGroups("codm","Completionist","M4",["Gold"])[0].items.length===6,"category summary");
`,ctx);
console.log("Universal progression checks passed");

vm.runInContext(`if(camoGroups("bo6","Zombies","XM4",["Mystic Gold"])[0].items[8].label!=="Purple Tiger")throw Error("BO6 Zombies names");if(camoGroups("bo6","Warzone","XM4",["Gold Tiger"])[1].items[0].label!=="Emulsion")throw Error("BO6 special names");if(camoGroups("bo2","Multiplayer","MTAR",["Gold","Diamond"])[0].items.length!==14)throw Error("BO2 base");`,ctx);

vm.runInContext(`const b7=GAMES.find(g=>g[0]==="bo7")[2];const p7=camoGroups("bo7","Weapon Prestige","MXR-17",b7["Weapon Prestige"]);if(p7[0].items.length!==6||p7[0].items[0].label!=="Skulls"||p7[0].items[5].id!=="Prestige Master 250 Camo")throw Error("prestige migration");if(effectiveCamos(["Prestige Master 250 Camo"],p7).length!==6)throw Error("prestige cascade");if(camoGroups("bo7","Endgame","MXR-17",b7.Endgame)[1].items[0].detail!=="100 eliminations with 8 attachments")throw Error("official correction");if(SEEDS.bo7.Multiplayer.split("|").length!==57)throw Error("roster");`,ctx);

vm.runInContext(`const m15=camoGroups("bo7","Multiplayer","M15 MOD 0",["Shattered Gold"]);if(m15[1].items[0].detail!=="50 kills while moving"||m15[0].items[8].detail!=="80 headshots")throw Error("M15 official data");const ds=camoGroups("bo7","Multiplayer","DS20 Mirage",["Shattered Gold"]);if(ds[1].items[2].detail!=="50 eliminations with Gunfighter and 8 attachments")throw Error("DS20 official data");if(!SEEDS.mw19.Multiplayer.includes("CX-9"))throw Error("MW2019 missing roster");`,ctx);

vm.runInContext(fs.readFileSync("universal-classes.js","utf8"),ctx);vm.runInContext(`if(SEEDS.vg.Multiplayer.split("|").length!==61)throw Error("Vanguard roster");const vg=camoGroups("vg","Multiplayer","STG44",["Gold"]);if(vg[0].items[1].detail.indexOf("50 Headshots")<0)throw Error("weapon override");if(camoGroups("vg","Zombies","STG44",["Golden Viper"])[0].items[0].detail.indexOf("4000")<0)throw Error("zombies");if(camoGroups("vg","Multiplayer","M1 Bazooka",["Gold"])[0].items.length!==5)throw Error("launcher category count");`,ctx);

vm.runInContext(`if(SEEDS.bocw.Multiplayer.split("|").length!==64)throw Error("Cold War roster");const cw=camoGroups("bocw","Multiplayer","XM4",["Gold","Diamond","DM Ultra"]);if(trackIds(cw).length!==38||cw[0].items[4].label!=="Prosper"||!cw[0].items[4].detail.includes("300 Kills"))throw Error("Cold War camo data");if(effectiveCamos(["Category: Spray"],cw).length!==5)throw Error("category migration");if(toggleCamo(["Category: Spray"],cw,cw[0].items[1].id,false).length!==1)throw Error("uncheck category migration");if(camoGroups("bocw","Zombies","Knife",["Golden Viper"]).length!==8)throw Error("knife camo coverage");`,ctx);

vm.runInContext(`if(SEEDS.codm.Completionist.split("|").length!==149)throw Error("CODM roster");const mobile=camoGroups("codm","Completionist","M4",["Gold","Platinum","Damascus"]);if(trackIds(mobile).length!==63||mobile[0].items[0].label!=="Desert Snake")throw Error("CODM names");if(effectiveCamos(["Category: Sand"],mobile).length!==10)throw Error("CODM category migration");if(!SEEDS.codm.Completionist.includes("LM-S")||!SEEDS.codm.Completionist.includes("Signal 50")||SEEDS.codm.Completionist.includes("MicroMG"))throw Error("season/mode roster");`,ctx);

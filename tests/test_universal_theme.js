"use strict";
const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const ctx=vm.createContext({});
for(const path of ["universal-camo-model.js","universal-theme.js"])vm.runInContext(fs.readFileSync(path,"utf8"),ctx);
vm.runInContext(`
for(const g of GAMES){
 if(!Object.hasOwn(GAME_ACCENTS,g[0]))throw Error("Missing game palette: "+g[0]);
 if(!/^#[0-9a-f]{6}$/i.test(gameAccent(g[0])))throw Error("Invalid game color");
 if(g[0]!=="mw4")for(const tier of Object.values(g[2]).flat())if(!camoAccent(tier,"mastery"))throw Error("Missing camo color: "+tier);
}
if(gameAccent("mw3-2023")===gameAccent("mw2-2022"))throw Error("MWIII/MWII colors must differ");
if(camoAccent("Gold","mastery")===camoAccent("Diamond","mastery"))throw Error("Distinct camo colors");
if(camoAccent("Gold","custom")!==null||camoAccent("constructor","mastery")!==null)throw Error("Custom palette isolation");
`,ctx);
assert.ok(fs.readFileSync("service-worker.js","utf8").includes("./universal-theme.js"));
console.log("Universal theme coverage passed");

vm.runInContext(`if(camoAccent("Gilded Mastery","reward")!==camoAccent("Gilded","mastery")||!camoAccent("Completionist Charm","reward"))throw Error("reward palette");`,ctx);

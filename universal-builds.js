"use strict";
const UNIVERSAL_BUILD_GOALS=Object.freeze({"Balanced":"Versatile control and handling.","Fast TTK":"Test shots-to-kill, fire rate and damage range; no guaranteed fastest build.","Low Recoil":"Prioritize control and repeatability; no zero-recoil guarantee.","Aggressive":"Prioritize handling and movement.","Long Range":"Prioritize range, velocity and stable aim.","Hipfire":"Prioritize hip-fire spread and handling.","Stealth":"Prioritize concealment where supported.","Quickscope":"Prioritize ADS speed and precision handling.","Squad Support":"Prioritize capacity and sustained accuracy.","Max Speed":"Prioritize movement and handling.","Speed + Control":"Balance mobility and repeatable aim.","Meta":"Only dated source examples; current ranking requires patch-specific evidence."});
const UNIVERSAL_BUILD_SEEDS=[
  {
    "id": "mw3-stg44-s5",
    "game": "mw3-2023",
    "mode": "MWIII Multiplayer",
    "weapon": "STG44",
    "name": "Season 5 range / control example",
    "goals": [
      "Balanced",
      "Long Range",
      "Low Recoil",
      "Meta"
    ],
    "date": "2024-07-25",
    "source": "https://www.charlieintel.com/call-of-duty/best-mw3-stg44-loadout-333694/",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "VT-7 Spiritfire Suppressor",
      "Barrel": "Heinrichter C70 Long Barrel",
      "Underbarrel": "DR-6 Handstop",
      "Optic": "JAK Glassless Optic",
      "Magazine": "50 Round Drum"
    }
  },
  {
    "id": "mw3-mors-versatile",
    "game": "mw3-2023",
    "mode": "MWIII Multiplayer",
    "weapon": "MORS",
    "name": "Published versatile MORS",
    "goals": [
      "Balanced"
    ],
    "date": null,
    "checked": "2026-11-10",
    "source": "https://cod.mgame.gg/guides/mw3-2023-mors-best-loadout",
    "configuration": "Standard",
    "slots": {
      "Barrel": "Downfall Light Barrel",
      "Optic": "SZ Bullseye",
      "Stock": "Icarus Light Stock",
      "Rear Grip": "OP-980 Grip",
      "Underbarrel": "SL Skeletal Vertical Grip"
    }
  },
  {
    "id": "mw2-m4-mp",
    "game": "mw2-2022",
    "mode": "Multiplayer",
    "weapon": "M4",
    "name": "Published M4 multiplayer example",
    "goals": [
      "Balanced"
    ],
    "date": "2023-04-04",
    "source": "https://cod.mgame.gg/guides/mw2-2022-m4-best-loadout",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "Forge-TAC Castle Comp",
      "Barrel": "Hightower 20\" Barrel",
      "Optic": "Cronen Mini Red Dot",
      "Rear Grip": "Xten Grip",
      "Underbarrel": "VX Pineapple"
    }
  },
  {
    "id": "bo6-xm4-gf",
    "game": "bo6",
    "mode": "Multiplayer",
    "weapon": "XM4",
    "name": "Gunfighter XM4",
    "goals": [
      "Balanced",
      "Low Recoil",
      "Speed + Control",
      "Long Range",
      "Meta"
    ],
    "date": "2025-01-25",
    "source": "https://www.pcgamer.com/games/fps/call-of-duty/black-ops-6-xm4-loadout/",
    "configuration": "Gunfighter",
    "slots": {
      "Optic": "Merlin Reflex",
      "Muzzle": "Suppressor",
      "Barrel": "Long Barrel",
      "Underbarrel": "Vertical Foregrip",
      "Magazine": "Extended Mag 1",
      "Rear Grip": "Commando Grip",
      "Stock": "Light Stock",
      "Fire Mods": "Recoil Springs"
    }
  },
  {
    "id": "bo6-xm4-rf",
    "game": "bo6",
    "mode": "Multiplayer",
    "weapon": "XM4",
    "name": "Gunfighter XM4 rapid-fire alternative",
    "goals": [
      "Fast TTK",
      "Aggressive"
    ],
    "date": "2025-01-25",
    "source": "https://www.pcgamer.com/games/fps/call-of-duty/black-ops-6-xm4-loadout/",
    "configuration": "Gunfighter",
    "slots": {
      "Optic": "Merlin Reflex",
      "Muzzle": "Suppressor",
      "Barrel": "Long Barrel",
      "Underbarrel": "Vertical Foregrip",
      "Magazine": "Extended Mag 1",
      "Rear Grip": "Commando Grip",
      "Stock": "Light Stock",
      "Fire Mods": "Rapid Fire"
    }
  },
  {
    "id": "bo7-m15-versatile",
    "game": "bo7",
    "mode": "Multiplayer",
    "weapon": "M15 MOD 0",
    "name": "Published M15 versatile example",
    "goals": [
      "Balanced",
      "Speed + Control"
    ],
    "date": "2026-10-15",
    "checked": "2026-11-10",
    "source": "https://cod.mgame.gg/guides/bo7-m15-mod-0-best-loadout",
    "configuration": "Standard",
    "slots": {
      "Underbarrel": "VAS Convergence Foregrip",
      "Magazine": "Mayday Extended Mag",
      "Rear Grip": "Hexcut Grip",
      "Stock": "Wander-3V Stock",
      "Fire Mods": "MFS 5.56 NATO FMJ"
    }
  },
  {
    "id": "cw-xm4-s5",
    "game": "bocw",
    "mode": "Multiplayer",
    "weapon": "XM4",
    "name": "Season 5 suppressed XM4",
    "goals": [
      "Balanced",
      "Stealth",
      "Long Range"
    ],
    "date": "2021-09-08",
    "source": "https://cod.mgame.gg/guides/cw-xm4-best-loadout",
    "configuration": "Standard",
    "slots": {
      "Optic": "Microflex LED",
      "Muzzle": "Suppressor",
      "Barrel": "13.7\" Takedown",
      "Underbarrel": "Field Agent Grip",
      "Handle": "Airborne Elastic Wrap"
    }
  }
];
function cleanAttachment(s){return s.trim().toLowerCase().replace(/[“”″]/g,'"');}
function buildLines(seed){return Object.entries(seed.slots).map(([slot,item])=>slot+": "+item);}
function buildSignature(lines){return JSON.stringify(lines.map(cleanAttachment).sort());}
function sourceBuilds(game,mode,weapon,goal){return UNIVERSAL_BUILD_SEEDS.filter(s=>s.game===game&&s.mode===mode&&labKey(s.weapon)===labKey(weapon)&&(!goal||s.goals.includes(goal)));}
function matchingSource(game,mode,weapon,attachments,configuration){return sourceBuilds(game,mode,weapon).find(s=>s.configuration===configuration&&buildSignature(buildLines(s))===buildSignature(attachments))??null;}
function buildLimit(game,mode,configuration){if(configuration==="Gunfighter")return game==="bo6"&&mode==="Multiplayer"?8:null;if(configuration!=="Standard")return null;if(game==="mw3-2023"&&["MWIII Multiplayer","MWII Multiplayer (carry-forward)"].includes(mode)||game==="mw2-2022"&&mode==="Multiplayer"||game==="bo6"&&mode==="Multiplayer")return 5;return null;}
function validateBuildDraft(game,mode,attachments,configuration){if(!Array.isArray(attachments)||attachments.length>30)throw Error("Too many attachment entries");const clean=attachments.map(x=>labText(x,160));if(new Set(clean.map(cleanAttachment)).size!==clean.length)throw Error("Duplicate attachment");const slots=clean.filter(x=>x.includes(":")).map(x=>labKey(x.slice(0,x.indexOf(":"))));if(new Set(slots).size!==slots.length)throw Error("Duplicate attachment slot");if(configuration==="Gunfighter"&&!(game==="bo6"&&mode==="Multiplayer"))throw Error("Gunfighter is not verified for this game and mode");const max=buildLimit(game,mode,configuration);if(max!==null&&clean.length>max)throw Error("Maximum "+max+" attachments for this configuration");return clean;}
function theoreticalTTK(shots,rpm){if(!Number.isSafeInteger(shots)||shots<1||shots>1000||!Number.isFinite(rpm)||rpm<=0||rpm>100000)throw Error("Enter valid shots to kill and RPM");return (shots-1)*60000/rpm;}

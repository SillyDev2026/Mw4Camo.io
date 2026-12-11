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
    },
    "checked": "2026-12-11"
  },
  {
    "id": "mw2-m4-mp",
    "game": "mw2-2022",
    "mode": "Multiplayer",
    "weapon": "M4",
    "name": "Published M4 multiplayer example",
    "goals": [
      "Balanced",
      "Long Range",
      "Speed + Control"
    ],
    "date": null,
    "source": "https://zilliongamer.com/modern-warfare-2/c/modern-warfare-2/m4-loadout",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "FTAC Castle Comp",
      "Barrel": "Hightower 20\" Barrel",
      "Underbarrel": "FSS Sharkfin 90",
      "Stock": "Tempus P80 Strike Stock",
      "Rear Grip": "XTEN Grip"
    },
    "checked": "2026-12-11"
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
    },
    "checked": "2026-12-11"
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
    },
    "checked": "2026-12-11"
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
    "date": "2026-10-03",
    "checked": "2026-12-11",
    "source": "https://www.theclick.gg/black-ops-7-m15-mod-0-best-loadout/",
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
    },
    "checked": "2026-12-11"
  },
  {
    "id": "mw3-mors-quickscope",
    "game": "mw3-2023",
    "mode": "MWIII Multiplayer",
    "weapon": "MORS",
    "name": "Quickscope / handling",
    "goals": [
      "Quickscope",
      "Aggressive",
      "Max Speed"
    ],
    "date": null,
    "source": "https://dotesports.com/call-of-duty/news/the-best-mors-loadout-and-class-setup-in-mw3",
    "configuration": "Standard",
    "slots": {
      "Barrel": "Crown-50 Barrel",
      "Laser": "Schlager PEQ Box IV",
      "Stock": "Icarus Light Stock",
      "Rear Grip": "OP-980 Grip",
      "Bolt": "Quick Bolt"
    },
    "notes": "",
    "checked": "2026-12-11"
  },
  {
    "id": "mw3-mors-range",
    "game": "mw3-2023",
    "mode": "MWIII Multiplayer",
    "weapon": "MORS",
    "name": "Long-range MORS",
    "goals": [
      "Long Range",
      "Balanced"
    ],
    "date": null,
    "source": "https://dotesports.com/call-of-duty/news/the-best-mors-loadout-and-class-setup-in-mw3",
    "configuration": "Standard",
    "slots": {
      "Barrel": "Tonne Heavy Barrel",
      "Stock": "Highroad Heavy Stock",
      "Ammunition": "HVP Explosive Slug",
      "Rear Grip": "CNTR-6 Grip",
      "Bolt": "Quick Bolt"
    },
    "notes": "",
    "checked": "2026-12-11"
  },
  {
    "id": "bo6-c9",
    "game": "bo6",
    "mode": "Multiplayer",
    "weapon": "C9",
    "name": "Gunfighter versatile C9",
    "goals": [
      "Balanced",
      "Aggressive",
      "Low Recoil",
      "Meta"
    ],
    "date": "2025-01-29",
    "source": "https://www.pcgamer.com/games/fps/call-of-duty/black-ops-6-meta-guns-loadouts/",
    "configuration": "Gunfighter",
    "slots": {
      "Optic": "Kepler Microflex",
      "Muzzle": "Compensator",
      "Barrel": "Long Barrel",
      "Underbarrel": "Vertical Foregrip",
      "Magazine": "Flip Mag",
      "Rear Grip": "Commando Grip",
      "Stock": "No Stock",
      "Fire Mods": "Recoil Springs"
    },
    "notes": "Historical guide snapshot; not a current tier ranking.",
    "checked": "2026-12-11"
  },
  {
    "id": "bo6-ak74",
    "game": "bo6",
    "mode": "Multiplayer",
    "weapon": "AK-74",
    "name": "Gunfighter AK-74",
    "goals": [
      "Balanced",
      "Low Recoil",
      "Meta"
    ],
    "date": "2025-01-29",
    "source": "https://www.pcgamer.com/games/fps/call-of-duty/black-ops-6-meta-guns-loadouts/",
    "configuration": "Gunfighter",
    "slots": {
      "Optic": "Merlin Reflex",
      "Muzzle": "Compensator",
      "Barrel": "Reinforced Barrel",
      "Underbarrel": "Vertical Foregrip",
      "Magazine": "Fast Mag 1",
      "Rear Grip": "Commando Grip",
      "Stock": "Balanced Stock",
      "Fire Mods": "Recoil Springs"
    },
    "notes": "Historical guide snapshot; not a current tier ranking.",
    "checked": "2026-12-11"
  },
  {
    "id": "bo6-tanto",
    "game": "bo6",
    "mode": "Multiplayer",
    "weapon": "Tanto .22",
    "name": "Rapid-fire Tanto",
    "goals": [
      "Fast TTK",
      "Balanced",
      "Meta"
    ],
    "date": "2025-01-29",
    "source": "https://www.pcgamer.com/games/fps/call-of-duty/black-ops-6-meta-guns-loadouts/",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "Compensator",
      "Barrel": "Long Barrel",
      "Underbarrel": "Vertical Foregrip",
      "Rear Grip": "Commando Grip",
      "Fire Mods": "Rapid Fire"
    },
    "notes": "Historical guide snapshot; not a current tier ranking.",
    "checked": "2026-12-11"
  },
  {
    "id": "bo6-model-l",
    "game": "bo6",
    "mode": "Multiplayer",
    "weapon": "Model L",
    "name": "Gunfighter Model L rapid-fire",
    "goals": [
      "Fast TTK",
      "Balanced",
      "Meta"
    ],
    "date": "2025-01-29",
    "source": "https://www.pcgamer.com/games/fps/call-of-duty/black-ops-6-meta-guns-loadouts/",
    "configuration": "Gunfighter",
    "slots": {
      "Optic": "Merlin Reflex",
      "Muzzle": "Compensator",
      "Barrel": "Reinforced Barrel",
      "Underbarrel": "Vertical Foregrip",
      "Magazine": "Extended Mag 1",
      "Rear Grip": "Commando Grip",
      "Stock": "Combat Stock",
      "Fire Mods": "Rapid Fire"
    },
    "notes": "Historical guide snapshot; not a current tier ranking.",
    "checked": "2026-12-11"
  },
  {
    "id": "bo6-as-val",
    "game": "bo6",
    "mode": "Multiplayer",
    "weapon": "AS VAL",
    "name": "Suppressed AS VAL",
    "goals": [
      "Stealth",
      "Aggressive",
      "Balanced",
      "Meta"
    ],
    "date": "2025-01-29",
    "source": "https://www.pcgamer.com/games/fps/call-of-duty/black-ops-6-meta-guns-loadouts/",
    "configuration": "Standard",
    "slots": {
      "Barrel": "Suppressed Reinforced Long Barrel",
      "Underbarrel": "Vertical Foregrip",
      "Magazine": "Extended Mag 2",
      "Rear Grip": "Commando Grip",
      "Fire Mods": "Recoil Springs"
    },
    "notes": "Historical guide snapshot; not a current tier ranking.",
    "checked": "2026-12-11"
  },
  {
    "id": "bo6-ppsh",
    "game": "bo6",
    "mode": "Multiplayer",
    "weapon": "PPSh-41",
    "name": "Gunfighter PPSh-41",
    "goals": [
      "Aggressive",
      "Balanced",
      "Meta"
    ],
    "date": "2025-01-29",
    "source": "https://www.pcgamer.com/games/fps/call-of-duty/black-ops-6-meta-guns-loadouts/",
    "configuration": "Gunfighter",
    "slots": {
      "Optic": "Kepler Microflex",
      "Muzzle": "Compensator",
      "Barrel": "Long Barrel",
      "Underbarrel": "Vertical Foregrip",
      "Magazine": "Extended Mag 1",
      "Stock": "Agility Stock",
      "Laser": "Fast Motion Laser",
      "Fire Mods": "Recoil Springs"
    },
    "notes": "Historical guide snapshot; not a current tier ranking.",
    "checked": "2026-12-11"
  },
  {
    "id": "bo6-feng",
    "game": "bo6",
    "mode": "Multiplayer",
    "weapon": "Feng 82",
    "name": "Gunfighter Feng 82",
    "goals": [
      "Fast TTK",
      "Balanced",
      "Meta"
    ],
    "date": "2025-01-29",
    "source": "https://www.pcgamer.com/games/fps/call-of-duty/black-ops-6-meta-guns-loadouts/",
    "configuration": "Gunfighter",
    "slots": {
      "Optic": "Kepler Microflex",
      "Muzzle": "Compensator",
      "Barrel": "Reinforced Barrel",
      "Underbarrel": "Vertical Foregrip",
      "Rear Grip": "Quickdraw Grip",
      "Stock": "Infiltrator Stock",
      "Laser": "Strelok Laser",
      "Fire Mods": "Rapid Fire"
    },
    "notes": "Historical guide snapshot; not a current tier ranking.",
    "checked": "2026-12-11"
  },
  {
    "id": "vg-stg44",
    "game": "vg",
    "mode": "Multiplayer",
    "weapon": "STG44",
    "name": "Ten-slot published STG44",
    "goals": [
      "Balanced"
    ],
    "date": null,
    "source": "https://cod.mgame.gg/guides/vanguard-stg44-best-loadout",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "Recoil Booster",
      "Barrel": "VDD 760MM 05B",
      "Optic": "Slate Reflector",
      "Stock": "VDD 34s Weighted",
      "Underbarrel": "M1941 Handstop",
      "Magazine": ".30 Russian Short 30 Round Mags",
      "Ammo Type": "Lengthened",
      "Rear Grip": "Fabric Grip",
      "Proficiency": "Vital",
      "Kit": "Fully Loaded"
    },
    "notes": "",
    "checked": "2026-12-11"
  },
  {
    "id": "mw19-m4a1",
    "game": "mw19",
    "mode": "Multiplayer",
    "weapon": "M4A1",
    "name": "Multiplayer M4A1 control",
    "goals": [
      "Balanced",
      "Low Recoil",
      "Speed + Control"
    ],
    "date": "2020-03-28",
    "source": "https://cod.mgame.gg/guides/mw2019-m4a1-best-loadout",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "Compensator",
      "Barrel": "Corvus Custom Marksman",
      "Underbarrel": "Commando Foregrip",
      "Rear Grip": "Stippled Grip Tape",
      "Optic": "G.I. Mini Reflex"
    },
    "notes": "",
    "checked": "2026-12-11"
  },
  {
    "id": "bo3-kn44",
    "game": "bo3",
    "mode": "Multiplayer",
    "weapon": "KN-44",
    "name": "Launch-era Pick 10 example",
    "goals": [
      "Balanced",
      "Low Recoil",
      "Speed + Control"
    ],
    "date": "2015-11-16",
    "source": "https://cod.mgame.gg/guides/bo3-kn-44-best-loadout",
    "configuration": "Pick 10",
    "slots": {
      "Optic": "Reflex",
      "Attachment 1": "Quickdraw",
      "Attachment 2": "Grip"
    },
    "notes": "Only weapon attachments; full Pick 10 class budget is not validated.",
    "checked": "2026-12-11"
  },
  {
    "id": "bo4-icr7",
    "game": "bo4",
    "mode": "Multiplayer",
    "weapon": "ICR-7",
    "name": "ICR-7 control example",
    "goals": [
      "Low Recoil",
      "Long Range",
      "Balanced"
    ],
    "date": "2018-10-19",
    "source": "https://www.dexerto.com/call-of-duty/best-icr-7-attachments-and-class-setups-to-use-in-black-ops-4-multiplayer-195626/",
    "configuration": "Pick 10",
    "slots": {
      "Optic": "Reflex",
      "Attachment 1": "Grip I",
      "Attachment 2": "Grip II",
      "Attachment 3": "Quickdraw"
    },
    "notes": "Published class uses Primary Gunfighter I; full class budget not checked.",
    "checked": "2026-12-11"
  },
  {
    "id": "codm-cbr4-mp",
    "game": "codm",
    "mode": "Multiplayer (builds only)",
    "weapon": "CBR4",
    "name": "CBR4 Multiplayer control example",
    "goals": [
      "Balanced",
      "Low Recoil",
      "Speed + Control"
    ],
    "date": null,
    "checked": "2026-12-11",
    "source": "https://mobilematters.gg/cod-mobile/cbr4-loadout-best",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "MIP Light Flash Guard",
      "Barrel": "MIP Extended Light Barrel",
      "Laser": "QWC Laser - Tactical",
      "Stock": "YKM Light Stock",
      "Rear Grip": "Rubberized Grip Tape"
    },
    "notes": "Source publication date unavailable. Original COD Mobile multiplayer, not Battle Royale."
  },
  {
    "id": "codm-cbr4-br",
    "game": "codm",
    "mode": "Battle Royale (builds only)",
    "weapon": "CBR4",
    "name": "CBR4 Battle Royale range example",
    "goals": [
      "Balanced",
      "Long Range",
      "Stealth"
    ],
    "date": null,
    "checked": "2026-12-11",
    "source": "https://mobilematters.gg/cod-mobile/cbr4-loadout-best",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "Monolithic Suppressor",
      "Optic": "Tactical Scope",
      "Barrel": "QWC Marksman",
      "Laser": "QWC Laser - Tactical",
      "Rear Grip": "Stippled Grip Tape"
    },
    "notes": "Source publication date unavailable. Original COD Mobile Battle Royale, not Multiplayer."
  },
  {
    "id": "mw3-mcw-range",
    "game": "mw3-2023",
    "mode": "MWIII Multiplayer",
    "weapon": "MCW",
    "name": "Season 6 control",
    "goals": [
      "Balanced",
      "Long Range",
      "Low Recoil",
      "Speed + Control"
    ],
    "date": null,
    "source": "https://www.dexerto.com/call-of-duty/best-modern-warfare-3-ar-class-loadouts-attachments-setups-ranked-2329253/",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "Quartermaster Suppressor",
      "Barrel": "16.5\" MCW Cyclone Long Barrel",
      "Optic": "JAK Glassless Optic",
      "Stock": "RB Regal Heavy Stock",
      "Underbarrel": "DR-6 Handstop"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw3-mcw-launch",
    "game": "mw3-2023",
    "mode": "MWIII Multiplayer",
    "weapon": "MCW",
    "name": "Launch-era handling",
    "goals": [
      "Balanced",
      "Squad Support"
    ],
    "date": null,
    "source": "https://www.gamespot.com/articles/call-of-duty-modern-warfare-3-mp-best-weapon-loadouts-and-perks/1100-6518295/",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "L4R Flash Hider",
      "Barrel": "Second Line Mammoth Heavy Barrel",
      "Optic": "MK. 23 Reflector",
      "Magazine": "40 Round Mag",
      "Rear Grip": "RB Talon-X3 Grip"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw3-sva-range",
    "game": "mw3-2023",
    "mode": "MWIII Multiplayer",
    "weapon": "SVA 545",
    "name": "Season 6 control",
    "goals": [
      "Balanced",
      "Long Range",
      "Low Recoil",
      "Meta",
      "Speed + Control"
    ],
    "date": null,
    "source": "https://www.dexerto.com/call-of-duty/best-mw3-weapons-loadouts-gun-tier-list-2379114/",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "Quartermaster Suppressor",
      "Barrel": "STV Precision Barrel",
      "Optic": "JAK Glassless Optic",
      "Stock": "Mane V6 Stock",
      "Underbarrel": "DR-6 Handstop"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw3-sva-launch",
    "game": "mw3-2023",
    "mode": "MWIII Multiplayer",
    "weapon": "SVA 545",
    "name": "Launch-era alternative",
    "goals": [
      "Balanced",
      "Low Recoil"
    ],
    "date": null,
    "source": "https://www.gamespot.com/articles/call-of-duty-modern-warfare-3-mp-best-weapon-loadouts-and-perks/1100-6518295/",
    "configuration": "Standard",
    "slots": {
      "Barrel": "Incursion XII Long Barrel",
      "Optic": "MK. 23 Reflector",
      "Stock": "Markeev R7 Stock",
      "Rear Grip": "Citadel Grip",
      "Underbarrel": "Bruen Tactical Vertical Grip"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw3-striker-launch",
    "game": "mw3-2023",
    "mode": "MWIII Multiplayer",
    "weapon": "Striker",
    "name": "Launch-era range",
    "goals": [
      "Balanced",
      "Long Range",
      "Stealth"
    ],
    "date": null,
    "source": "https://www.gamespot.com/articles/call-of-duty-modern-warfare-3-mp-best-weapon-loadouts-and-perks/1100-6518295/",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "Monolithic Suppressor",
      "Barrel": "Striker Recon Long Barrel",
      "Optic": "MK. 23 Reflector",
      "Stock": "Lachmann Recon Series",
      "Underbarrel": "Bruen Tactical Vertical Grip"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw3-kv-inhibitor",
    "game": "mw3-2023",
    "mode": "MWIII Multiplayer",
    "weapon": "KV Inhibitor",
    "name": "Launch-era handling",
    "goals": [
      "Balanced",
      "Aggressive",
      "Quickscope"
    ],
    "date": null,
    "source": "https://www.gamespot.com/articles/call-of-duty-modern-warfare-3-mp-best-weapon-loadouts-and-perks/1100-6518295/",
    "configuration": "Standard",
    "slots": {
      "Barrel": "Kastovia GXR-12",
      "Laser": "SL Razorhawk Laser Sight",
      "Stock": "Ivanov Wood Stock",
      "Rear Grip": "Broadside Factory Grip",
      "Underbarrel": "FTAC SP-10 Angled Grip"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw3-stg44-s6",
    "game": "mw3-2023",
    "mode": "MWIII Multiplayer",
    "weapon": "STG44",
    "name": "Season 6 control",
    "goals": [
      "Balanced",
      "Long Range",
      "Low Recoil",
      "Meta"
    ],
    "date": null,
    "source": "https://www.dexerto.com/call-of-duty/best-modern-warfare-3-ar-class-loadouts-attachments-setups-ranked-2329253/",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "Quartermaster Suppressor",
      "Barrel": "Factory Short Barrel",
      "Optic": "JAK Glassless Optic",
      "Stock": "DR79 Combo Stock",
      "Underbarrel": "DR-6 Handstop"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw3-bp50-s6",
    "game": "mw3-2023",
    "mode": "MWIII Multiplayer",
    "weapon": "BP50",
    "name": "Season 6 versatile",
    "goals": [
      "Balanced",
      "Long Range",
      "Fast TTK",
      "Meta"
    ],
    "date": null,
    "source": "https://www.dexerto.com/call-of-duty/best-modern-warfare-3-ar-class-loadouts-attachments-setups-ranked-2329253/",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "Quartermaster Suppressor",
      "Barrel": "Lore-9 Heavy Barrel",
      "Optic": "JAK Glassless Optic",
      "Stock": "MOAT-40 Stock",
      "Underbarrel": "Paracord Grip"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw3-holger-backsaw",
    "game": "mw3-2023",
    "mode": "MWIII Multiplayer",
    "weapon": "Holger 556",
    "name": "Season 6 conversion kit",
    "goals": [
      "Balanced",
      "Fast TTK",
      "Meta",
      "Squad Support"
    ],
    "date": null,
    "source": "https://www.dexerto.com/call-of-duty/best-modern-warfare-3-ar-class-loadouts-attachments-setups-ranked-2329253/",
    "configuration": "Standard",
    "slots": {
      "Conversion Kit": "JAK Backsaw Kit",
      "Laser": "DXS Flash 90",
      "Optic": "JAK Glassless Optic",
      "Stock": "RB Addle Assault Stock",
      "Rear Grip": "Morn-20 Grip"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw3-rival9-control",
    "game": "mw3-2023",
    "mode": "MWIII Multiplayer",
    "weapon": "Rival-9",
    "name": "Historical competitive control",
    "goals": [
      "Balanced",
      "Low Recoil",
      "Speed + Control"
    ],
    "date": null,
    "source": "https://www.dexerto.com/call-of-duty/best-modern-warfare-3-ranked-play-loadouts-for-all-playstyles-2479008/",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "Purifier Muzzle Brake",
      "Barrel": "Rival-C Clearshot Barrel",
      "Stock": "MTZ Marauder Stock",
      "Underbarrel": "Bruen Pivot Vertical Grip",
      "Rear Grip": "Rival Vice Assault Grip"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw3-katt-quick",
    "game": "mw3-2023",
    "mode": "MWIII Multiplayer",
    "weapon": "KATT-AMR",
    "name": "Historical competitive handling",
    "goals": [
      "Balanced",
      "Quickscope"
    ],
    "date": null,
    "source": "https://www.dexerto.com/call-of-duty/best-modern-warfare-3-ranked-play-loadouts-for-all-playstyles-2479008/",
    "configuration": "Standard",
    "slots": {
      "Barrel": "Perdition 24\" Short Barrel",
      "Stock": "Tactical Stock Pad",
      "Ammunition": ".50 Val High Velocity",
      "Bolt": "Ephemeral Quickbolt",
      "Rear Grip": "Phantom Grip"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw3-ram9-s6",
    "game": "mw3-2023",
    "mode": "MWIII Multiplayer",
    "weapon": "RAM-9",
    "name": "Season 6 versatile",
    "goals": [
      "Balanced",
      "Fast TTK",
      "Low Recoil",
      "Meta"
    ],
    "date": null,
    "source": "https://www.dexerto.com/call-of-duty/best-mw3-weapons-loadouts-gun-tier-list-2379114/",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "Quartermaster Suppressor",
      "Barrel": "XRK Coremark 40 Heavy Barrel",
      "Optic": "JAK Glassless Optic",
      "Stock": "HVS 3.4 Pad",
      "Underbarrel": "Paracord Grip"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw3-static-s6",
    "game": "mw3-2023",
    "mode": "MWIII Multiplayer",
    "weapon": "Static-HV",
    "name": "Season 6 range",
    "goals": [
      "Balanced",
      "Fast TTK",
      "Long Range",
      "Meta"
    ],
    "date": null,
    "source": "https://www.dexerto.com/call-of-duty/best-mw3-weapons-loadouts-gun-tier-list-2379114/",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "Quartermaster Suppressor",
      "Barrel": "Garrote-8 Long Barrel",
      "Optic": "JAK Glassless Optic",
      "Stock": "Spry 34 Light Stock",
      "Underbarrel": "Kimura Ryn-03 Vertical Grip"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw3-static-speed",
    "game": "mw3-2023",
    "mode": "MWIII Multiplayer",
    "weapon": "Static-HV",
    "name": "Mobile handling",
    "goals": [
      "Balanced",
      "Aggressive",
      "Hipfire",
      "Speed + Control"
    ],
    "date": null,
    "source": "https://www.dexerto.com/call-of-duty/best-static-hv-mw3-loadout-class-setup-attachments-perks-more-2837937/",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "Quartermaster Suppressor",
      "Barrel": "Auger 840 Light Barrel",
      "Optic": "JAK Glassless Optic",
      "Underbarrel": "Paracord Grip",
      "Rear Grip": "Thar-V1.2 Grip"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw3-superi46",
    "game": "mw3-2023",
    "mode": "MWIII Multiplayer",
    "weapon": "Superi 46",
    "name": "Mobility and control",
    "goals": [
      "Balanced",
      "Aggressive",
      "Max Speed",
      "Speed + Control",
      "Low Recoil"
    ],
    "date": null,
    "source": "https://www.dexerto.com/call-of-duty/best-superi-46-mw3-loadout-class-setup-attachments-perks-2750369/",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "Quartermaster Suppressor",
      "Barrel": "Zulu OP3 Light Barrel",
      "Stock": "JAK Cutthroat",
      "Underbarrel": "DR-6 Handstop",
      "Magazine": "40 Round Mag"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw3-bal27",
    "game": "mw3-2023",
    "mode": "MWIII Multiplayer",
    "weapon": "BAL-27",
    "name": "Season 6 range",
    "goals": [
      "Balanced",
      "Long Range",
      "Low Recoil",
      "Squad Support"
    ],
    "date": null,
    "source": "https://www.dexerto.com/call-of-duty/best-bal-27-mw3-loadout-class-setup-attachments-perks-2674316/",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "Quartermaster Suppressor",
      "Barrel": "Crown-H3 Barrel",
      "Stock": "Ardent Tac Stock",
      "Underbarrel": "DR-6 Handstop",
      "Magazine": "60 Round Mag"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw3-kar98k",
    "game": "mw3-2023",
    "mode": "MWIII Multiplayer",
    "weapon": "Kar98k",
    "name": "Season 6 handling",
    "goals": [
      "Balanced",
      "Quickscope",
      "Aggressive",
      "Meta"
    ],
    "date": null,
    "source": "https://www.dexerto.com/call-of-duty/best-mw3-weapons-loadouts-gun-tier-list-2379114/",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "Sonic Suppressor L",
      "Barrel": "Bryson Carbine-S Barrel",
      "Optic": "SP-X 6.6X",
      "Stock": "No Stock",
      "Underbarrel": "DR-6 Handstop"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw3-cor45",
    "game": "mw3-2023",
    "mode": "MWIII Multiplayer",
    "weapon": "COR-45",
    "name": "Season 6 pistol",
    "goals": [
      "Balanced",
      "Fast TTK",
      "Meta"
    ],
    "date": null,
    "source": "https://www.dexerto.com/call-of-duty/best-mw3-weapons-loadouts-gun-tier-list-2379114/",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "Sonic Suppressor XS",
      "Barrel": "XRK Pyre-9 Heavy Long Barrel",
      "Ammunition": ".45 Auto High Grain Rounds",
      "Rear Grip": "Tactical Grip Cover",
      "Trigger Action": "XRK Lightning Fire"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw3-cf-m4",
    "game": "mw3-2023",
    "mode": "MWII Multiplayer (carry-forward)",
    "weapon": "M4",
    "name": "MWIII carry-forward mobility",
    "goals": [
      "Balanced",
      "Low Recoil",
      "Speed + Control"
    ],
    "date": null,
    "source": "https://www.dexerto.com/call-of-duty/best-m4-modern-warfare-2-loadout-class-setup-attachments-perks-1935225/",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "FTac Castle Comp",
      "Barrel": "Hightower 20\" Barrel",
      "Optic": "Cronen Mini Pro",
      "Stock": "Corio Precio Factory",
      "Rear Grip": "Phantom Grip"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw3-cf-vel46",
    "game": "mw3-2023",
    "mode": "MWII Multiplayer (carry-forward)",
    "weapon": "VEL 46",
    "name": "MWIII carry-forward handling",
    "goals": [
      "Balanced",
      "Aggressive",
      "Speed + Control"
    ],
    "date": "2024-04-02",
    "source": "https://www.dexerto.com/call-of-duty/best-vel-46-modern-warfare-2-loadout-class-setup-attachments-perks-1970278/",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "L4R Flash Hider",
      "Optic": "Quarters Classic Reflex",
      "Stock": "Demo RXT Stock",
      "Underbarrel": "DR-6 Handstop",
      "Magazine": "50 Round Mag"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw2-taq56",
    "game": "mw2-2022",
    "mode": "Multiplayer",
    "weapon": "TAQ-56",
    "name": "2023 competitive example",
    "goals": [
      "Balanced",
      "Long Range",
      "Low Recoil"
    ],
    "date": null,
    "source": "https://www.gamespot.com/articles/cod-modern-warfare-2-best-loadouts-for-ranked-play/1100-6511818/",
    "configuration": "Standard",
    "slots": {
      "Barrel": "17.5\" Tundra Pro Barrel",
      "Stock": "TV Xline Pro",
      "Rear Grip": "Demo Cleanshot Grip",
      "Ammunition": "5.56 High Velocity",
      "Underbarrel": "FSS Sharkfin 90"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw2-vaznev-ranked",
    "game": "mw2-2022",
    "mode": "Multiplayer",
    "weapon": "Vaznev-9K",
    "name": "2023 competitive example",
    "goals": [
      "Balanced",
      "Aggressive",
      "Speed + Control"
    ],
    "date": null,
    "source": "https://www.gamespot.com/articles/cod-modern-warfare-2-best-loadouts-for-ranked-play/1100-6511818/",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "Bruen Pendulum",
      "Stock": "Otrezat Stock",
      "Rear Grip": "True-Tac Grip",
      "Underbarrel": "FSS Sharkfin 90"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw2-vaznev-ttk",
    "game": "mw2-2022",
    "mode": "Multiplayer",
    "weapon": "Vaznev-9K",
    "name": "Season 2 Reloaded example",
    "goals": [
      "Balanced",
      "Fast TTK",
      "Aggressive",
      "Meta"
    ],
    "date": "2023-03-18",
    "source": "https://www.oneesports.gg/call-of-duty/modern-warfare-2-reloaded-best-guns/",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "AVR-T90 Comp",
      "Laser": "FSS OLE-V Laser",
      "Stock": "Otrezat Stock",
      "Rear Grip": "DEMO-X2 Grip",
      "Magazine": "45 Round Mag"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw2-hemlock",
    "game": "mw2-2022",
    "mode": "Multiplayer",
    "weapon": "ISO Hemlock",
    "name": "Season 2 Reloaded example",
    "goals": [
      "Balanced",
      "Fast TTK",
      "Meta"
    ],
    "date": "2023-03-18",
    "source": "https://www.oneesports.gg/call-of-duty/modern-warfare-2-reloaded-best-guns/",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "FTAC Castle Comp",
      "Laser": "FSS OLE-V Laser",
      "Ammunition": ".300 BLK Overpressured +P",
      "Optic": "Slimline Pro",
      "Rear Grip": "Sakin ZX Grip"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw2-fennec45",
    "game": "mw2-2022",
    "mode": "Multiplayer",
    "weapon": "Fennec 45",
    "name": "Season 2 Reloaded example",
    "goals": [
      "Balanced",
      "Fast TTK",
      "Aggressive",
      "Stealth"
    ],
    "date": "2023-03-18",
    "source": "https://www.oneesports.gg/call-of-duty/modern-warfare-2-reloaded-best-guns/",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "XTEN RR-40",
      "Underbarrel": "Phase-3 Grip",
      "Laser": "VLK LZR 7MW",
      "Optic": "Slimline Pro",
      "Magazine": "Fennec Mag 45"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw2-kastov762",
    "game": "mw2-2022",
    "mode": "Multiplayer",
    "weapon": "Kastov 762",
    "name": "Season 2 Reloaded example",
    "goals": [
      "Balanced",
      "Fast TTK",
      "Long Range"
    ],
    "date": "2023-03-18",
    "source": "https://www.oneesports.gg/call-of-duty/modern-warfare-2-reloaded-best-guns/",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "SA Leveler 55",
      "Laser": "FSS OLE-V Laser",
      "Ammunition": "7.62 High Velocity",
      "Rear Grip": "DEMO-X2 Grip",
      "Magazine": "40 Round Mag"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw2-lachmann-sub",
    "game": "mw2-2022",
    "mode": "Multiplayer",
    "weapon": "Lachmann Sub",
    "name": "Season 2 Reloaded example",
    "goals": [
      "Balanced",
      "Aggressive",
      "Stealth",
      "Speed + Control"
    ],
    "date": "2023-03-18",
    "source": "https://www.oneesports.gg/call-of-duty/modern-warfare-2-reloaded-best-guns/",
    "configuration": "Standard",
    "slots": {
      "Muzzle": "XTEN RR-40",
      "Underbarrel": "Phase-3 Grip",
      "Laser": "VLK LZR 7MW",
      "Rear Grip": "Lachmann TCG-10",
      "Magazine": "40 Round Mag"
    },
    "notes": "Historical published configuration. Unlocks, current restrictions and individual modifications must be checked in-game."
  },
  {
    "id": "mw3-reclaimer18",
    "game": "mw3-2023",
    "mode": "MWIII Multiplayer",
    "weapon": "Reclaimer 18",
    "name": "Season 4 Reloaded handling",
    "goals": [
      "Balanced",
      "Aggressive",
      "Long Range",
      "Speed + Control"
    ],
    "date": "2024-06-27",
    "source": "https://www.destructoid.com/best-reclaimer-18-loadout-for-mw3-attachments-and-class-setup/",
    "configuration": "Standard",
    "slots": {
      "Barrel": "Ironbrand Long Barrel",
      "Laser": "VLK LZR 7MW",
      "Stock": "Hinge LAF Light Stock",
      "Underbarrel": "DR-6 Handstop",
      "Rear Grip": "Retort 90 Grip Tape"
    },
    "notes": "Historical published example; check current in-game restrictions."
  },
  {
    "id": "mw3-kastov-lsw",
    "game": "mw3-2023",
    "mode": "MWIII Multiplayer",
    "weapon": "Kastov LSW",
    "name": "Season 6 hip-fire mobility",
    "goals": [
      "Balanced",
      "Hipfire",
      "Aggressive",
      "Max Speed"
    ],
    "date": "2024-10-03",
    "source": "https://www.dexerto.com/call-of-duty/best-kastov-lsw-mw3-loadout-2904172/",
    "configuration": "Standard",
    "slots": {
      "Barrel": "Bombast T54 Short Barrel",
      "Laser": "Verdant Hook Box Laser",
      "Stock": "Broadside Stock",
      "Underbarrel": "Bracefire-HC Grip",
      "Rear Grip": "State50 Grip"
    },
    "notes": "Bracefire-HC Grip disables Tac Stance in the cited October 2024 patch context. Not a Tac Stance build."
  }
];
function cleanAttachment(s){return s.trim().toLowerCase().replace(/[“”″]/g,'"').replace(/\s*:\s*/g,": ").replace(/\s+/g," ");}
function buildLines(seed){return Object.entries(seed.slots).map(([slot,item])=>slot+": "+item);}
function buildSignature(lines){return JSON.stringify(lines.map(cleanAttachment).sort());}
const BUILD_INDEX=new Map();for(const seed of UNIVERSAL_BUILD_SEEDS){const key=JSON.stringify([seed.game,seed.mode,labKey(seed.weapon)]);if(!BUILD_INDEX.has(key))BUILD_INDEX.set(key,[]);BUILD_INDEX.get(key).push(seed);}
function sourceBuilds(game,mode,weapon,goal){const rows=BUILD_INDEX.get(JSON.stringify([game,mode,labKey(weapon)]))??[];return goal?rows.filter(s=>s.goals.includes(goal)):rows.slice();}
const BUILD_SIGNATURE_INDEX=new Map();for(const seed of UNIVERSAL_BUILD_SEEDS){const key=JSON.stringify([seed.game,seed.mode,labKey(seed.weapon),seed.configuration,buildSignature(buildLines(seed))]);if(!BUILD_SIGNATURE_INDEX.has(key))BUILD_SIGNATURE_INDEX.set(key,seed);}
function matchingSource(game,mode,weapon,attachments,configuration){return BUILD_SIGNATURE_INDEX.get(JSON.stringify([game,mode,labKey(weapon),configuration,buildSignature(attachments)]))??null;}
function buildLimit(game,mode,configuration){if(configuration==="Gunfighter")return game==="bo6"&&mode==="Multiplayer"?8:null;if(configuration!=="Standard")return null;if(game==="vg"&&mode==="Multiplayer")return 10;if(game==="codm"&&["Multiplayer (builds only)","Battle Royale (builds only)"].includes(mode))return 5;if(["mw19","bo7","bocw"].includes(game)&&mode==="Multiplayer")return 5;if(game==="mw3-2023"&&["MWIII Multiplayer","MWII Multiplayer (carry-forward)","MWIII Zombies","MWII Zombies (carry-forward)"].includes(mode)||game==="mw2-2022"&&mode==="Multiplayer"||game==="bo6"&&mode==="Multiplayer")return 5;return null;}
function validateBuildDraft(game,mode,attachments,configuration){if(!Array.isArray(attachments)||attachments.length>30)throw Error("Too many attachment entries");if(!["Standard","Gunfighter","Pick 10","Manual / unknown"].includes(configuration))throw Error("Unknown attachment configuration");if(configuration==="Pick 10"&&!(["bo3","bo4","bo2"].includes(game)&&mode==="Multiplayer"))throw Error("Pick 10 rules not established for this mode");const clean=attachments.map(x=>labText(x,160));for(const x of clean){if(x.includes(":")){const [slot,...rest]=x.split(":");if(!slot.trim()||!rest.join(":").trim())throw Error("Enter both slot and attachment");}}if(new Set(clean.map(cleanAttachment)).size!==clean.length)throw Error("Duplicate attachment");const slots=clean.filter(x=>x.includes(":")).map(x=>cleanAttachment(x.slice(0,x.indexOf(":"))));const items=clean.map(x=>cleanAttachment(x.includes(":")?x.slice(x.indexOf(":")+1):x));if(new Set(items).size!==items.length)throw Error("Same attachment selected twice");if(new Set(slots).size!==slots.length)throw Error("Duplicate attachment slot");if(configuration==="Gunfighter"&&!(game==="bo6"&&mode==="Multiplayer"))throw Error("Gunfighter is not verified for this game and mode");const max=buildLimit(game,mode,configuration);if(max!==null&&clean.length>max)throw Error("Maximum "+max+" attachments for this configuration");return clean;}
function theoreticalTTK(shots,rpm){if(!Number.isSafeInteger(shots)||shots<1||shots>1000||!Number.isFinite(rpm)||rpm<=0||rpm>100000)throw Error("Enter valid shots to kill and RPM");return (shots-1)*60000/rpm;}

function savedBuildStatus(game,mode,weapon,b){try{const config=b.configuration??"Manual / unknown";const clean=validateBuildDraft(game,mode,b.attachments,config);const source=matchingSource(game,mode,weapon,clean,config);return source?{label:"Published example · recheck in-game",source}:{label:"Manual / unverified",source:null};}catch(e){return {label:"Needs review: "+e.message,source:null};}}

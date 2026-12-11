# Universal camo tracker (preview)

Open `universal-camo.html` from the existing navigation. 24 game/catalog entries including MW4 (links to original tracker), with named mastery presets where available, custom camo and weapon entry, offline local storage, and separate game/mode progress. Starter weapons are intentionally partial, not a complete or validated arsenal; all other games support manual weapon entry. The Warzone and Warzone Mobile standalone catalogs are custom only; BO6/BO7 Warzone presets live under their source games. Earlier games with no verified preset are custom-only, not claims of a native camo system. Custom entries do not cascade. Preset tiers cascade within their own ladder only and are self-reported, not unlock eligibility calculations. Existing MW4 storage/share codes are unchanged. Export and merge universal JSON separately. No account sync. Sources are linked per game.

Run `node tests/test_universal_camo.js` from repository root. Browser end-to-end coverage and roster verification are outstanding.

## Universal Weapon Lab

Every non-MW4 weapon/mode record supports optional manual level/max level, named attachment builds and notes, challenge counters, and measured metrics with unit and test context. Compare two weapons in the selected game and mode. Unknown values remain unknown; there is no automated game-account sync, universal compatibility database, or invented measurement. Camo checkboxes remain manual and do not unlock automatically from custom counters. MW4 retains its original Loadout Lab and Weapon Compare. Universal backups retain lab records; import merges nonconflicting entries and retains local conflicting levels/builds/challenges/metrics. Existing v1 backups are supported. Run `node tests/test_universal_lab.js`.

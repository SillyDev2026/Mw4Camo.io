# Universal camo tracker (preview)

Open `universal-camo.html` from the existing navigation. 24 game/catalog entries including MW4 (links to original tracker), with named mastery presets where available, custom camo and weapon entry, offline local storage, and separate game/mode progress. Starter weapons are intentionally partial, not a complete or validated arsenal; all other games support manual weapon entry. The Warzone and Warzone Mobile standalone catalogs are custom only; BO6/BO7 Warzone presets live under their source games. Earlier games with no verified preset are custom-only, not claims of a native camo system. Custom entries do not cascade. Preset tiers cascade within their own ladder only and are self-reported, not unlock eligibility calculations. Existing MW4 storage/share codes are unchanged. Export and merge universal JSON separately. No account sync. Sources are linked per game.

Run `node tests/test_universal_camo.js` from repository root. Browser end-to-end coverage and roster verification are outstanding.

## Universal Weapon Lab

Every non-MW4 weapon/mode record supports optional manual level/max level, named attachment builds and notes, challenge counters, and measured metrics with unit and test context. Compare two weapons in the selected game and mode. Unknown values remain unknown; there is no automated game-account sync, universal compatibility database, or invented measurement. Camo checkboxes remain manual and do not unlock automatically from custom counters. MW4 retains its original Loadout Lab and Weapon Compare. Universal backups retain lab records; import merges nonconflicting entries and retains local conflicting levels/builds/challenges/metrics. Existing v1 backups are supported. Run `node tests/test_universal_lab.js`.

## Reliability and performance patch

The roster uses a game/mode index and cached sorted names; checklist rendering is limited to 24 weapons per page. Camo toggles update the active card and summary without rebuilding the lab. Search and pagination preserve lab drafts; mode changes, imports and explicit lab weapon changes rebuild the editor. Another-tab save changes lock the current session against accidental overwrite; export and reload/merge to recover. This is a best-effort stale-save guard, not an atomic multi-tab database. Offline cache revision keeps the release prefix and supports direct universal page visits. Existing data keys remain unchanged.

## MW4-style camo presentation

All universal game/mode catalogs now share dark tactical weapon cards, lime completion states, mastery and custom camo tile groups, per-weapon percentages and native keyboard-accessible checkboxes. MW4 continues to use its existing workspace and save keys. Tile accents are decorative UI, not official camouflage textures. Unverified individual requirements remain unverified.

## Game-specific visual themes

All 24 catalog entries have a title-inspired accent. The accent controls header, navigation, focus, progress and earned indicators, including Weapon Lab controls. Named mastery tiles retain their own decorative color whether checked or unchecked; custom entries remain neutral. Palettes are editorial approximations, not official camouflage samples. No save data or progression rules changed.

## MW4-style compact arsenal cards

Every non-MW4 catalog uses compact weapon cards with a mode badge (weapon class and release season are not yet verified), saved level, camo count/progress, favorite and single focus pin per game/mode, and separate CAMOS and BUILD actions. CAMOS opens a full-width detail view; BUILD opens the selected Weapon Lab. Status and favorites filters apply to the arsenal. Favorites and pins are optional fields in existing v1 records and included in backups; local favorite choices win conflicts and only one pin survives per scope. The original MW4 workspace is untouched.

## Expanded camo progression

MWII/MWIII base slots, BO6/BO7 military and special slots, MWIII/BO7 weapon prestige tracks, and standard firearm category summaries for MW2019, Vanguard MP, Cold War MP and COD Mobile are supported. Selected MWII/MWIII weapons have named source-backed rows. Unverified names, requirements and individual legacy variants remain incomplete; category summaries are not individual camo counts. Stable slot identifiers preserve progression when names are filled in. Existing earned mastery implies known prerequisites only within the same game/mode. Prestige is independent of normal mastery. MW4 retains its original complete structure. Sources are maintained in universal-progression.js.

Additional named data: BO6 Zombies and Warzone military camo names, selected XM4 special challenges, BO7 MXR-17 special requirements, BO2 standard base camo names, Cold War Zombies category checklist, and selected MWIII mastery requirements. Sources: https://dotesports.com/call-of-duty/news/black-ops-6-zombies-camo-challenges-list and https://dotesports.com/call-of-duty/news/call-of-duty-warzone-camo-challenges-list-all-warzone-camos-and-how-to-get-them .

## MW4-style weapon picker

The universal arsenal has synchronized class chips and dropdown, live result count, search by weapon or class, completion/favorite filters and class badges. Classes are curated starter metadata, scoped by title and carry-forward mode; unknown/custom entries remain Unclassified. Category labels are normalized across titles where appropriate. No progress keys changed.

## Named camo catalog

MWII community-derived named camo challenges (Orion MIT data, pinned snapshot and attribution in THIRD_PARTY_CAMO_DATA.md) and STG44 Multiplayer/Zombies named challenges take precedence over placeholders. Slot IDs are preserved; imported base names are sorted by unlock level. Search includes names and requirements. BO7 special camo names are no longer copied from MXR-17 to unrelated weapons. Missing entries remain unverified.

MWIII source expansion: 58 weapons, 410 named base entries across Multiplayer and Zombies, 405 matched requirement definitions. Source-reported requirements are not publisher-certified; unmatched entries are explicitly labeled.

BO6 Nebula data: 177 weapon/mode records with 256 named special and 1611 military rows.

Added 15 missing MWII weapons to the MWII, MWIII carry-forward multiplayer and prestige rosters; 15 missing BO6 weapons added to its supported mode rosters. Added shared legacy camo names for BO3, BO4, COD4, MW2 (2009), MW3 (2011) and BO3 class-based challenge details where documented. Legacy shared rows are not a complete weapon-specific or seasonal catalog.

## Universal Loadout Lab

12 goal profiles (11 MW4 goals plus Meta), complete source examples for selected weapons in MWII, MWIII, BO6, BO7 and Cold War, with date and source. Source examples never transfer across game/mode/weapon and are not asserted to be current meta. Edited configurations become manual/unverified. Standard five-slot guard for MWII/MWIII/BO6 Multiplayer; BO6 Multiplayer Gunfighter supports eight (official launch guide https://www.callofduty.com/blog/2024/10/call-of-duty-black-ops-6-launch-comms-weapons-attachments-intel). Unknown rules are explicitly manual, not verified. User-entered theoretical TTK uses (shots-1)*60000/RPM, not a measured result. Drafts are retained in memory by scope and weapon. Legacy saved builds preserved. Quick Jump stays open during same-route refreshes; route changes still close it. Camo progression cache bounded at 2500 entries.

## Loadout refinement

19 dated or source-reported complete weapon examples across 9 titles. Exact configurations are scoped to original game/mode/weapon; no arbitrary attachment mixing, no measured statistics inferred. Replaced the older MORS and MWII M4 examples with directly checked published sets. Legacy Pick 10 examples cover weapon attachments only, not complete class budget. Added goal chips, structured attachment lists, saved-build review status and collapsible tracking details. Saves are keyed by goal and name within weapon/mode; old records remain compatible. Source lookup indexed by scope. Missing combinations remain manual/unverified. No Warzone transfer is implied.

COD Mobile now has separate build-only Multiplayer and Battle Royale scopes with source-reported CBR4 examples; existing shared camo tracks are untouched. Build cards display source coverage and saved counts, source attachment lists can be copied, and searches match source attachment names. Level updates refresh card metadata without rebuilding the arsenal. The browser suite covers CODM mode isolation.

Fixed specificity conflict between ui-v10.css and ui-v11.css for 44px saved blueprint action targets. The search hint now indicates weapon, camo and build lookup.

## MWII / MWIII attachment picker

MIT-licensed COD Armory October 14 2023 snapshot: 77 MWII weapon records and 7,116 weapon-to-attachment entries, plus 20 MWIII beta records (632 historical entries, not selectable). Release-era MWIII and MWII published configurations extend the scoped picker. The picker replaces one slot at a time and enforces five standard attachments. Mixed configurations are not certified; conversion kit combinations are guarded. No beta, carry-forward, or Zombies compatibility is inferred. Full final MWIII compatibility data remains incomplete. Source: THIRD_PARTY_CAMO_DATA.md and individual guide links in universal-builds.js.

## Universal attachment picker and shared Gunsmith references

All non-MW4 titles use the same picker and equipped-list controls. Personal options are saved by exact game/mode/weapon with backups and never promoted to sourced data. MWII historical compatibility is also exposed for original MWII weapons in MWIII carry-forward MP and Zombies, per Activision's carry-forward announcement; new MWIII weapon compatibility is not inferred. Shared MP attachment components appear as labeled references in MWIII Zombies and BO6 Zombies/Warzone, based on official shared Gunsmith documentation, without transferring recommended builds. The MWII Zombies roster now matches the 77-weapon original roster. Cached source catalogs and coverage counts distinguish historical snapshots, partial data, and missing data. No complete final-release compatibility catalog is claimed for other titles. Personal entries are not a substitute for verified compatibility.

## Attachment reliability follow-up

Scoped source cache keys now match the build index (case-insensitive exact names rather than punctuation-stripped collisions). Attachment coverage is cached independently. Arsenal search includes the actual source catalog and personal names. Equipped attachment rows display individual evidence, an attachment-count meter and inline errors, and refresh after editing saved builds or loading an example. Failed build saves preserve draft text; successful ones reset it. Catalog evidence is not full configuration verification. No new attachment compatibility data was inferred.

## Publisher and historical catalog expansion

BO7 roster: 57 weapons from the official weapon matrix and launch announcement (including Shadow SK from the launch list). All existing mode rosters expanded, with title-specific class badges. 26 publisher-listed prestige attachments are available in BO7 Multiplayer and Zombies. Six weapon-prestige milestones retain original 1/2/250 IDs. The MXR-17 names and MP/Zombies/Endgame requirements were checked against its official weapon matrix; other weapons still need weapon-specific research. MW2019: community-listed historical barrel options for 53 weapons (partial, not all slots). Sources: https://www.callofduty.com/au/en/blog/2025/11/call-of-duty-black-ops-7-ready-for-launch-weapons-equipment, https://www.callofduty.com/guides/blackops7/weapons/, https://www.callofduty.com/guides/blackops7/weapons/assault-rifle/mxr-17, https://callofduty.fandom.com/wiki/Attachment. No current meta rankings or full attachment compatibility are implied.

MW2019 roster expanded by 11 additional weapons to expose the imported barrel records. BO7 M15 MOD 0 and DS20 Mirage MP/Zombies/Endgame special requirements and prestige names imported from official weapon pages; shared BO7 special names are restored (requirements remain weapon-specific). Added external reference links in the attachment picker for additional research. No bulk mirroring of proprietary databases or inferred compatibility.

## Large roster and progression import

Vanguard 61 weapons and 284 source class/weapon category rules (MP/Zombies), Cold War 64 weapons and 169 class/weapon rules, with 70 named progression finishes across its two modes. Existing category IDs represent the final milestone and expand earlier milestones on load; intermediate numeric counts remain unverified. COD Mobile 149 weapons from the November 2026 community roster plus official Season 10 Signal 50 and Season 11 LM-S, excluding DMZ-only MicroMG. 60 named progression finishes for primary firearm classes, with old category saves retained. Secondary/launcher/melee exceptions and precise milestone counts still need verification. Sources: https://pickorban.com/games/codm/weapons ; https://www.callofduty.com/blog/2026/11/call-of-duty-mobile-season-10-7th-anniversary ; https://www.callofduty.com/blog/2026/12/call-of-duty-mobile-season-11-winter-wasteland ; https://callofduty.fandom.com/wiki/Weapon_Camouflage/Call_of_Duty%3A_Mobile . Roster inclusion does not certify each mode's live availability or event eligibility.

MW2019 historical attachment expansion: 2151 distinct weapon/slot/name records across 42 weapon names from https://github.com/mdhwang/Modern-Warfare-Weapon-Stats-Visualization/blob/46af7160ced645107f356106cc92c4f16ef275aa/attachment_data.csv. This source appears to contain transcription errors: known corrupted laser names and blank records excluded; remaining entries are historical community references, not current or independently verified compatibility. No copied stat-bar numbers are treated as measured damage or TTK. No upstream executable code or assets imported.

Corrected the R9-0 source alias to the existing R9-0 Shotgun record. Historical dataset now contains 2196 records on 43 weapons.

## MWIII targeted correction

Reclaimer 18 and Kastov LSW: named base challenges with unlock levels in MP/Zombies, weapon mastery challenges, source builds. All 60 existing native MWIII roster entries now have named base records for both modes (source-reported, not every requirement independently checked). M4 carry-forward Zombies names/levels corrected; Bioluminescent requires 51 Arachnida completions. Added 43 individual weapon attachment unlock rows on MORS/Reclaimer/Kastov plus 18 aftermarket weapon mappings and two published MP configurations. MWZ standard attachment limits now enforced. Shared Gunsmith references are not complete compatibility tables. Sources: CODMunity weapon pages, Boss weapon camo pages, Dot Esports MWIII camo and aftermarket guides, official MWIII weapon guide. Remaining MWII Zombies base catalog is partial.

MWIII carry-forward Zombies: 77 of 77 named base camo records, based on Twinfinite and WZHUB factual challenge listings. Missing exact unlock levels are not inferred. Four independent mastery reward modes follow Activision's official per-camo kill targets (100/200/300/400 MP, 300/600/900/1200 Zombies) and completionist charms. Existing camo/weapon prestige progress is not changed. Source: https://www.callofduty.com/blog/2023/11/call-of-duty-modern-warfare-III-launch-comms-challenges-weapon-camos .

MWIII follow-up: 986 historical MWII attachment-name/slot unlock references, 77 historical weapon maximum levels, 114 native MWIII barrel unlock rows on 42 weapons and 37 mapped aftermarket kit entries. Historical unlock references are not current Armory rules, nor a final compatibility matrix. Sources: COD Armory MIT snapshot, https://warzoneloadout.games/mw3/attachments, https://dotesports.com/call-of-duty/news/mw3-all-aftermarket-parts-weapons, https://www.callofduty.com/patchnotes/2024/09/call-of-duty-modern-warfare-iii-season-6-patch-notes .

Resolved all five previously unmatched native base camo challenge definitions and the RAAL MG Mangy Innards count using the MWIII camo catalog, FJX Horus/TAQ Evolvere/SOA Subverter/Rival-9 weapon guides and WZHUB. Added cross-mode roster coverage regression. Test contexts now isolate lexical declarations.

# Banner Season · A kingdom worth inheriting

Design review · 26 December 2026 · main 112cff9 · Proposed changes for playtesting

Make the fourth town the moment your family becomes political. Give the player a bargain worth taking, a promise worth keeping and a reason to break one for the other.

## The first twelve

1. **Choose a political marriage** (M01, medium) — Open the same match screen from Family and Diplomacy. Compare a named adult from each available house, the couple’s wishes, household, cost and exact change to peace. Start with incoming spouses so the existing family model still works.

2. **Let the other house make the first offer** (D01, medium) — At the fourth-town alarm, let Reed ask for two years of Rivergate tolls in return for peace. If Willow lacks Rivergate, request an escort instead. When no credible deal exists, the rival should explain why.

3. **Show who inherits before danger** (M02, small) — Beside a fatal forecast, name the eligible heir or say that defeat ends the dynasty. Link to the succession council. Recalculate after an envoy leaves, a command changes or the heir is wounded.

4. **Show the cost of the next year** (E01, small) — Tap Gold for a compact forecast of income, banner pay, expiring trade and expected net gold. On a proposed deal add the change and the first affected year. Include uncertain items separately.

5. **Give each rival a visible red line** (D02, medium) — Lady Mina wants the road to Reedmere kept open. Lord Toma wants Pinewatch returned. Show a current objective, one refusal and one way to change each mind. Refresh those goals when land changes hands.

6. **Allow one counteroffer** (D03, medium) — Present a short offer with a clear price. Substitute one clause, such as immediate gold for future tolls. The other side accepts, explains its refusal or walks. Charge court time only for a concluded deal.

7. **Ask who deserves the captured town** (C01, medium) — After a disputed capture, offer the relative promised land, the victorious commander and a local steward when eligible. Show who supports each and what is lost. Use a local caretaker until somebody can legally take office.

8. **Give the shrine one demand worth disobeying** (F01, medium) — A respected Keeper asks all houses to leave a threatened harvest town alone for one year. Obey for safe passage, finance an evacuation or attack and risk censure. Never block the attack button.

9. **Choose one plan before a close battle** (B01, medium) — Compare Hold and Press in the existing forecast. Hold protects the commander at the cost of taking the objective this turn. Press commits reserves at a known risk. Keep the last valid plan for routine fights.

10. **Make veteran promotion a spending decision** (B02, medium) — After a real victory, choose one specialisation per banner. A field surgeon protects survivors, an engineer tackles walls, a quartermaster improves distant recovery. Use gold and a visible trade-off. Keep the current strength cap for the first test.

11. **Give one villager two useful lives** (T01, medium) — A named fletcher earns more beside a workshop at home or travels with the bow line. Show both effects before departure. When the banner returns, show the same person back at work. Test with Mossfield first.

12. **Tell the story of the win or loss** (U01, medium) — Lead with the final valley, years played, previous rulers and decisive turning point. On defeat show the last avoidable risk and a concrete alternative. Keep the full log available below the story.

## The strongest part of the game

The first conquest tells you exactly what matters. On my phone-sized run, Hana could take Mossfield with zero battle losses, but 25 soldiers had to stay behind. Taking the town left her at 75 strength, unlocked better bows and pointed me towards building a market. I could understand the cost, the prize and my next move at a glance. [Opening guide](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/dist/guide.mjs) · [Town gifts and garrisons](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/dist/valley.mjs#L5-L39)

The political game deserves that same clarity. Right now the most consequential choice I found in testing is several taps away under More. A much smaller decision, placing a Market Hall, has a better preview than a dynastic marriage.

**Mossfield** — An excellent trade-off. The preview separates casualties from troops left to guard the town.

**Willow Home** — Every free spot here says +4. Where a future house could fit is the more valuable clue.

**Diplomacy** — Cedar wants territory. Reed wants trade. The two houses still offer the same menu of actions.

**Hana’s profile** — The price is visible, but the house, partner and effect on peace are missing at the point of choice.

## What is actually playable

### A race with a family inside it

Play starts a new, fog-covered valley. The first targets are Mossfield, a Market Hall, a landmark and Rivergate. The guided start provides an heir and three quieter years. Take six of eight towns before a rival does. Holding four at the annual check after the opening grace period alarms both houses, accelerates mustering and changes their behaviour. Reed normally starts at peace through Year 6. A house that reaches four also gives you advance warning of its own bid to win. [Game setup](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/dist/app.mjs#L1208) · [Rival response](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/dist/valley.mjs#L89-L166) · [Merged change](https://github.com/ch-leon/banner-season/pull/48)

### The planning layer is thinner than the spectacle

Spears, bows and horses counter each other. Players can pay to change the mix near home, set retreat at 0, 25 or 40 and build veterans. Terrain, gifts, leadership and wounds affect the result. Battle playback allocates the resolved losses across bow, horse and spear phases. Those are a way to tell the story of a fight. A tactical order needs to change the forecast and combat calculation before it appears in the scene. [Combat](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/dist/engine.mjs#L210-L255) · [Rearm and retreat](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/dist/engine.mjs#L397-L413) · [Playback](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/dist/battle-plan.mjs#L53-L79)

### Towns are worth fighting over

A 5 × 5 plot, neighbour effects, levels at 3, 7 and 12 buildings, a choice at each level, local specialities and gifts tied to ownership are already substantial. Preserving the layout after capture makes investment worth defending. A new building should create a different use for a site. Another source of gold alone has little value late in the race. [Town rules](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/dist/town-rules.mjs) · [Level rewards](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/dist/town-rewards.mjs)

### Family has more depth than the first campaign reveals

Hana starts at 42. Ren, 19, wants command. Aki, 16, hopes to govern. Yui, 10, wants renown. There are adult roles, education, personal goals, promises, heirlooms, stress, family claims, permanent deaths and a succession council. The game has a lasting card collection, three authored story arcs and custom goals for prosperity, stewardship and three generations. A short campaign can use those ambitions long before anyone dies. [Household](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/dist/family.mjs#L93-L123) · [Objectives](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/dist/campaign.mjs#L325-L348) · [Stories](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/dist/stories.mjs) · [Cards](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/dist/cards.mjs)

### The biggest gap is between Family and Diplomacy

The houses have rulers, heirs, traits and goals. Trade begins at 15 gold, peace at 25 and an alliance at 40, each using a court decision. Repeat non-trade deals here become dearer. An adult ward is another peace option. Rivals expand against the player and neutral towns, but they lack a full two-sided contest over each other’s territory. Paying a fixed price feels very different from getting Cedar to abandon a specific claim. [Diplomacy](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/dist/campaign.mjs#L73-L118) · [Rival targets](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/dist/valley.mjs#L97-L117)

### Exploration has just gained real choices

Two repeatable, five-chamber dungeons offer doors, withdrawal, hired healers, guardians and treasure. Six kinds of side mission start appearing from Year 5. A gatekeeper can already weaken walls, and sellswords already cost money. Use those as precedents for buying a new way through a problem. [Dungeons](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/dist/dungeon.mjs) · [Missions](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/dist/missions.mjs) · [Release](https://github.com/ch-leon/banner-season/pull/47)

### Keep Core and Classic separate

Core deliberately pauses independent appointments, delayed reports, strain illness, the separate political-threat system and adult initiatives. Family claims, ordinary governors, promises and succession remain. Classic retains deeper systems and uses the earlier expedition model. Child mentorship work is in [open PR #10](https://github.com/ch-leon/banner-season/pull/10). Landless careers and alternative origins appear in the [roadmap](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/DYNASTY_ROADMAP.md). I would keep the annual calendar, readable 3D map, flat fallback and optional playback while testing these ideas. [Rule switches](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/dist/rules.mjs) · [Why systems were paused](https://github.com/ch-leon/banner-season/issues/16)

## The deal that changed the race

I reran the game’s balance suite on 40 maps per difficulty and all eight of its targets passed. The Standard builder and adventurer each won 32 of 40. The game’s report gives Year 12 as the middle winning year for both. The builder won with a successor in 11 of its 32 wins. All eight builder losses ended with no available adult successor. Both staying home and rushing without recovery produced zero Standard victories.

### The same player with a different peace policy

I changed which house the script tries to pay for a truce after the alarm, when it has at least 80 gold and lacks peace with that house. I kept the engine unchanged. Each row uses the same 40 starting maps across its three columns. The numbers count wins in 40 starts, including campaigns that ended before a deal could be made.

| Standard · 40 starts per policy | Reed truce | No purchase | Cedar truce |
|---|---:|---:|---:|
| Builder · first maps | 32 | 12 | 10 |
| Builder · fresh maps | 35 | 12 | 10 |
| Adventurer · first maps | 32 | 9 | 9 |
| Favours neutral towns · first maps | 25 | 3 | 4 |

The Reed advantage survived a second set of maps, nearby missions and a stronger preference for neutral villages. On the first set, 21 maps changed from a loss to a win under the Reed policy and one went the other way compared with buying no truce. This makes diplomacy an excellent place to invest. It does not establish that human players should always choose Reed.

One plausible explanation is geography. Cedar starts with two towns and Reed with one. A treaty protects you and closes targets at the same time. Buying peace with the larger house can cut off the very places you need for six. The script also values nearby targets and does not plan a long diplomatic endgame. I would swap the starting seats in a controlled test before changing treaty prices.

### What to do with gold

The builder’s median opening purse was 98 gold in Year 6 across 40 campaigns, 162 in Year 10 across the 31 still playing and 210 in Year 12 across 19. These are different surviving groups. Victorious builders ended with a median of 223.5 gold. They do not use every spending option a human can. A separate [human playtest](https://github.com/ch-leon/banner-season/issues/44) found a similar surplus before the latest adventures arrived.

The paired level-two reward runs each won 33 of 40. The incentive still changes with time. A 5-gold Toll gate needs eight payments to match 40 immediately from a War chest, and the town must stay yours. Give cash a rival use at the fourth town. Let a player choose between a truce, an engineer for the siege or an emergency convoy to keep a town. Test those competing purchases before raising the 100-strength cap.

### Two rules worth correcting

Choosing War scrolls in a controlled dungeon test gave the heir skills, added zero heirlooms and completed the 20-gold quest for returning with an heirloom. The completion call runs after every treasure choice. A simple correction is to make the objective explicitly about bringing back a guardian’s treasure. [Quest](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/dist/campaign.mjs#L56-L60) · [Reward logic](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/dist/dungeon.mjs#L194-L208)

The alliance log promises expedition help. The Classic hazard calculation includes that help. I found no equivalent use of an alliance in Core dungeon resolution. Describe the current benefit precisely or implement one explicit allied service. [Agreement](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/dist/campaign.mjs#L109-L118) · [Classic hazard](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/dist/campaign.mjs#L152-L158) · [Core doors](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/dist/dungeon.mjs#L136-L180)

## The first playable change

### One wedding, two houses, a reason to wait

Today the marriage action sits near the end of Hana’s long profile. In my 390 × 664 capture its button started about 3,498 pixels down a 3,592-pixel dialog. It passes the first rival, Cedar. The game then generates a Thoughtful diplomat with the same base attributes, improves relations by 25 and guarantees peace through at least the current year plus three. In separate Year 1 engine checks, Cedar moved from −30 to −5 and peace through Year 4. Reed moved from +10 to +35, but its existing peace through Year 6 remained unchanged. Each match cost 20 gold and one court decision. [Button](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/dist/app.mjs#L892) · [Marriage resolution](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/dist/family.mjs#L519-L540)

Make two offers easy to compare. In a new game, an eligible Cedar match might avert a northern attack and bring a good officer. An eligible Reed match might bring a steward and preserve a valuable route, yet add no years of peace today. Waiting keeps the relative free and saves the court action. Show the exact gain over the current agreement and one future obligation. Candidate identities should persist when the player closes the sheet or reloads.

### A playable example · The price of Rivergate

The following is an invented scenario for testing. The places and starting family come from the game. The proposal, council confrontation and Keeper are new.

**1 · Year 3 · A promise**

Aki has reached 18 and asks for a town. You promise the next governorship. Ren is leading the army that will win it. The existing promise clock begins.

**2 · Year 5 · A wedding offer**

Willow holds Rivergate and three other towns. Reed offers a marriage to a consenting adult relative and peace through Year 10 in return for two years of Rivergate tolls. The candidate wants to oversee trade there. Choose the match, counter with an up-front payment or keep your word to Aki and walk away.

**3 · Year 6 · The council**

Aki expects the governorship, the new spouse wants the trade post and Ren’s veterans want their captain rewarded. You can separate the offices at a cost, disappoint one claimant or find another holding before the deadline. Show which promises each answer keeps.

**4 · Year 7 · The Keeper intervenes**

The Quiet Shrine asks both sides to leave a harvest town untouched for a year. Taking it would open the path to your sixth. Wait and earn safe conduct, finance an evacuation or defy the Keeper and lose mediation. Cedar is subject to the same rule.

**5 · At succession · Whose word was it?**

If Hana dies, Ren inherits the unpaid toll obligation and the living relationships. Honour her bargain, appeal for a new settlement or risk Reed withdrawing support. A later chronicle line names the person whose choice changed the outcome.

### Where I would stop the first build

Start with two stable adult candidates, the ability to decline, a visible peace calculation, one rival request, one counteroffer and one dated consequence. Use the existing gold, court action, promise, truce and notice systems. Keep anyone marrying into Willow in the first version. Foreign residence, shared children, claims on another throne, a full clergy and an election can wait. Treat an unavailable or unwilling person as unavailable and recheck eligibility when accepting.

## What the reference games contribute

### The Battle of Polytopia · a legible map

The compact exploration and expansion loop sits beside peace treaties and embassies. Bring the next political decision onto the map. Show one reachable objective and one threatened interest rather than another permanent panel. [Game overview](https://store.steampowered.com/app/874390/The_Battle_of_Polytopia/) · [City growth example](https://polytopia.io/news/strategy-tip-prevent-city-upgrade/)

### Ninja Village · workers you can recognise in combat

Kairosoft links production, equipment, training and military service. A villager moving between shop and army is much more memorable than a passive income bonus. Start with one worker and one visible absence. [Kairosoft overview](https://store.steampowered.com/app/1918520/_Ninja_Village/) · [Battle and village reference](https://kairosoft.wiki.gg/wiki/Ninja_Village)

### Hero’s Hour · automatic fighting with agency

The player can issue orders and cast spells while armies fight. Translate that agency into a plan and one triggered ability before battle. Let playback explain the decision while keeping the same outcome at every speed. [Developer overview](https://store.steampowered.com/app/1656780/Heros_Hour/)

### Heroes of Might and Magic III · destinations between towns

Resource sites, recruitable creatures and treasure make the journey compete with conquest. Put a useful watch post or remount pasture just off the road to Rivergate. Make the detour cost a real opportunity. [Original manual, adventure map](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/297000/manuals/BONUS_Heroes_of_Might_and_Magic_III_HDEdition_OldManual1999_EN.pdf?t=1699009789#page=13)

### Mount & Blade and Warband · advancement through service

Morale and companions give an army a social life. Granting land can turn a companion into a vassal. Let a veteran captain earn an office, with a family member who thinks it should have been theirs. [Warband overview](https://store.steampowered.com/app/48700/Mount__Blade_Warband/) · [Party morale manual](https://forumcontent.paradoxplaza.com/public/29550/Warband_Manual_English.pdf#page=36)

### Mount & Blade II: Bannerlord · winning land creates an argument

Clans can spend influence on the distribution of a captured holding and the ruler can face a cost for overruling them. Bring the argument down to two or three people already in the valley. Their preferences should follow visible deeds and promises. Save kingdom-wide voting for later. [TaleWorlds on decisions](https://www.taleworlds.com/en/Games/Bannerlord/Blog/132) · [Clan and settlement play](https://store.steampowered.com/app/261550/Mount__Blade_II_Bannerlord/)

### Total War · quick resolution

The battle option in Medieval II lets a player delegate a fight, potentially losing valuable troops or a general. Banner Season can make its own promise stronger. Identical orders and the same starting state should always yield the same underlying result whether watched or skipped. [Battle options in the manual](https://www.feralinteractive.com/en/manuals/medieval2/latest/steam/)

### Medieval II: Total War · family, faith and leverage

Princesses can negotiate, enter a marriage alliance or try to draw a foreign general into the family. Deals can bundle concessions. Catholic powers bargain over papal votes, risk excommunication and seek reconciliation. Cities and castles pull development in different directions. The transferable idea is that an authority outside the army can change the price of winning a war. Give the Quiet Shrine that role first, then see whether players care who its next Keeper will be. [Feral manual, diplomacy, religion and settlements](https://www.feralinteractive.com/en/manuals/medieval2/latest/steam/) · [Original Medieval II manual](https://steamcdn-a.akamaihd.net/steam/apps/4700/manuals/manual.pdf#page=19)

## How I would sequence it

**A · First playtest · Can I see the bargain?**

Fix the inaccurate rewards and confirm both house choices, current peace, eligibility, succession warnings and treasury preview. In a fresh phone session, ask a player to explain why they might wait before marrying into Reed. Keep the guided first conquest unchanged.

**B · Second playtest · Can a deal change my route?**

Add one incoming proposal, a counter and a contested governorship. Compare matched maps with Reed, Cedar and no deal. Record the offer taken and which settlement changed hands next. Seek maps where different deals are genuinely sensible.

**C · Third playtest · Will I disobey the Keeper?**

Add one symmetric decree, one bounded sanction and a repair. If players always accept, lower the penalty or make defiance more attractive. If they ignore it, make the protected place more valuable. Add elections only after someone cares who wins.

**D · Fourth playtest · Do I remember the banner?**

Try one worker, one veteran promotion, two battle plans and a short ending. Ask who made the difference and what the player gave up. Compare against the existing forecast, town build choices and skipping behaviour.

### Guardrails for a phone game

Keep years 1–3 simple. Put one urgent choice at a time on the map, allow deferral and show deadlines. Reuse the annual review for the rest. Test a crowded turn with a siege, card offer, wedding deadline and succession. Verify touch targets, no clipped actions, controller-free navigation, mute, 2D fallback and reduced motion. Preserve old saves and prevent reloads from rerolling candidates or paying out twice.

Retain [the current balance checks](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/tests/balance.mjs) and add policy comparisons, campaign duration, heir readiness, gold on hand and whether actual people can explain their choices. The existing script’s reward test only measures wins. A player who always takes the same reward may still be winning at the intended rate.

## Evidence & scope

The review covers [main at 112cff9](https://github.com/ch-leon/banner-season/commit/112cff9c3b17f6cf035a42ed404c3e20d7c9063a), the [original design brief](https://app.notion.com/p/3fd0870d4c448111ad2fcafd8b33e2a3), the [earlier roadmap](https://app.notion.com/p/3fe0870d4c4481aebb77d5ed7abcabbd), the [core loop issue](https://github.com/ch-leon/banner-season/issues/15) and the open playtest reports on [money](https://github.com/ch-leon/banner-season/issues/44) and [endings](https://github.com/ch-leon/banner-season/issues/45). The current code takes precedence over historical plans. The references were researched from manuals, publisher material and supporting guides. I did not play those commercial games for this review.

I ran the local game in an isolated Chromium phone viewport at 390 × 664 with touch, 3D, reduced motion and automatic moments off. I checked the guided first capture, placed a market and inspected the household, diplomacy and marriage screens. The screenshots come from this sequence. I did not play a complete manual campaign, judge the battle animation or audio, or test a physical phone. The local runner used Node 20 and cached Playwright Core 1.56.1, different from the project’s pinned test toolchain.

The [balance players](https://github.com/ch-leon/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/tests/balance-players.mjs) use Core, Standard for the policy trials, fresh maps, grace years, automatic heirs and fog disabled. They use the normal action rules and simplify player choices. Baseline sweep covers 720 starts, reward comparisons another 240 and the four policy rows 480 starts, including repeats. The first seed is 1000, step 7919. The extra set uses indices 40–79. The neutral strategy subtracts four from the targeting score for neutral towns. The rate calculations are descriptive. A campaign is one start, not an independent human subject. For the quest check I used a controlled fixture that guaranteed reaching the treasure room.

## 100 recommendations by area

First 12 is my suggested starting order. Next builds on those tests. Later adds broader systems. Experiments compare alternative designs. Effort is relative. Small covers a local rule or interface, medium touches connected systems, large changes campaign state, AI or progression.

### Diplomacy & rival houses

Trade, truces, alliances, wards, ruler temperaments and rising treaty prices already exist. The first job is to make the other side want something.

**D01 · Let the other house make the first offer**  
Priority 2 · Extend · Medium effort  
At the fourth-town alarm, let Reed ask for two years of Rivergate tolls in return for peace. If Willow lacks Rivergate, request an escort instead. When no credible deal exists, the rival should explain why.

**D02 · Give each rival a visible red line**  
Priority 5 · Extend · Medium effort  
Lady Mina wants the road to Reedmere kept open. Lord Toma wants Pinewatch returned. Show a current objective, one refusal and one way to change each mind. Refresh those goals when land changes hands.

**D03 · Allow one counteroffer**  
Priority 6 · New · Medium effort  
Present a short offer with a clear price. Substitute one clause, such as immediate gold for future tolls. The other side accepts, explains its refusal or walks. Charge court time only for a concluded deal.

**D04 · Make allies show up once**  
Next · Extend · Medium effort  
Call a sworn ally to hold a pass, send provisions or cover one named town for a year. Show the arrival date and the favour owed. Offer one limited intervention before building joint military AI.

**D05 · Let me nominate the court ward**  
Next · Improve · Small effort  
The game finds an eligible adult automatically. Let me choose a volunteer, see the office they leave empty and preview their return year. A former guest should be the natural envoy to that court.

**D06 · Keep a short memory of conduct**  
Next · New · Medium effort  
Use the last two relevant deeds in negotiations. A rescued merchant makes a council listen. Breaking safe conduct blocks a similar request until restitution. Avoid a second universal reputation score.

**D07 · Give peace a purpose**  
Next · New · Medium effort  
Distinguish a paid ceasefire from an open trade road and a guarantee of one settlement. One buys time, one earns income and one deters an assault. Preview what remains legal for both sides.

**D08 · Let Cedar and Reed deal with each other**  
Later · New · Large effort  
Start with one public bilateral agreement over one neutral town. The player can contest the agreement, bid to protect the town or exploit the undefended border. Add rival-on-rival sieges only after both houses can explain their actions.

**D09 · Negotiate an orderly surrender**  
Later · New · Medium effort  
A besieged town with low guard might open its gates in exchange for local rule. You save soldiers but accept its governor and forgo immediate spoils. The offer disappears if relief arrives.

**D10 · Try a protectorate instead of annexation**  
Experiment · Alternative · Large effort  
Leave a defeated one-town house alive in exchange for a levy and military access. It keeps its vote and succession. Do not count it as a sixth owned town in the standard race.

### Marriage & succession

Adults can marry, a spouse joins as a diplomat, and relatives already have ambitions, bonds, roles and grievances. Rival rulers and heirs currently have much smaller records.

**M01 · Choose a political marriage**  
Priority 1 · Extend · Medium effort  
Open the same match screen from Family and Diplomacy. Compare a named adult from each available house, the couple’s wishes, household, cost and exact change to peace. Start with incoming spouses so the existing family model still works.

**M02 · Show who inherits before danger**  
Priority 3 · Improve · Small effort  
Beside a fatal forecast, name the eligible heir or say that defeat ends the dynasty. Link to the succession council. Recalculate after an envoy leaves, a command changes or the heir is wounded.

**M03 · Let an adult relative bargain too**  
Next · New · Medium effort  
Aki wants a governorship. At adulthood Aki might agree to a match if promised a town, or prefer local office without marriage. Use the current promise deadline and refusal reasons. Declining a proposal should remain viable.

**M04 · Make the spouse a person with a job**  
Next · Extend · Medium effort  
A steward can put a damaged market back to work. A commander brings a veteran escort. A diplomat can reopen talks. Give each a personal goal and one drawback, with their first useful decision visible before the wedding.

**M05 · Offer a rival commander a home**  
Next · New · Medium effort  
An overlooked foreign captain and an interested adult relative propose marriage. Granting the captain a post transfers their service but creates a credible grievance with their old lord and the relative who expected that command.

**M06 · Carry one obligation through succession**  
Next · Extend · Medium effort  
When Hana dies, let Ren ratify, renegotiate or repudiate her most important outstanding treaty. The personal bond dies with Hana, but the obligation belongs to Willow. Preserve the existing term until the decision resolves.

**M07 · Make residence a real choice**  
Later · New · Large effort  
A spouse joining Willow is available locally. A willing relative residing abroad provides reports and mediation but loses local office. Show the precise effect on succession eligibility and provide a recall or reunion path.

**M08 · Create a contested inheritance**  
Later · New · Large effort  
If Reed loses its ruler and direct heir, a cross-house descendant can press a claim, ask for tribute or renounce it for lasting peace. Require a council ruling and local support. A wedding alone never transfers a town.

**M09 · Allow remarriage with political consequences**  
Later · New · Medium effort  
A surviving spouse can stay as guardian, return home as an envoy or consider a new match. Show which inherited promises, custody arrangements and property remain in force before committing.

**M10 · Test a fragile regency in Custom**  
Experiment · Alternative · Large effort  
A named guardian may buy a minor heir a short reprieve at the cost of one concession and restricted command. Keep permanent loss in the standard rules. Compare emotional recovery, exploits and campaign length.

### Faith & the Quiet Shrine

The Quiet Shrine is already a map destination. A spiritual authority is a proposal. Its job would be to complicate the use of force and give weaker houses leverage.

**F01 · Give the shrine one demand worth disobeying**  
Priority 8 · New · Medium effort  
A respected Keeper asks all houses to leave a threatened harvest town alone for one year. Obey for safe passage, finance an evacuation or attack and risk censure. Never block the attack button.

**F02 · Make censure specific and reversible**  
Next · New · Medium effort  
An oathbreaker loses the right to request shrine mediation. A family ally may publicly object. Publish the consequence before the breach and leave ordinary trade, defence and direct diplomacy available.

**F03 · Offer a road back to favour**  
Next · New · Medium effort  
Return a disputed relic, rebuild a granary or escort refugees to safety. Each repair should cost a real opportunity. On completion, reopen mediation immediately and record the reconciliation in the chronicle.

**F04 · Let the player petition for protection**  
Next · New · Medium effort  
When Cedar threatens a weak Willow settlement, ask the Keeper to witness a ceasefire. Cedar can decline at a diplomatic price. Give the same option to rival houses to avoid a protection button only one side can use.

**F05 · Give the Keeper a conviction**  
Next · New · Medium effort  
A healer protects civilians, a jurist defends sworn agreements and a pilgrim keeps roads open. Display the current conviction before the player chooses a treaty or campaign target. Trigger only one edict at a time.

**F06 · Hold one consequential election**  
Later · New · Medium effort  
As the Keeper retires, two candidates seek three public votes. Each house has a voice. A trade candidate wants roads protected, a peace candidate limits sieges. Show the likely result and the price of a swing vote.

**F07 · Let a younger relative serve at the shrine**  
Later · New · Medium effort  
An adult can become the household’s advocate. They gain influence over petitions and miss the chance to command or govern. Use the existing role slot and make leaving the post possible.

**F08 · Call an expedition all houses can join**  
Later · New · Medium effort  
A blocked pilgrim route creates a shared target. Contribute guards, feed the march or let someone else take the risk. The largest contributor chooses who controls the reopened crossing.

**F09 · Let a new Keeper reconsider an old sentence**  
Later · New · Medium effort  
Personal condemnation can lapse at a change of ruler or Keeper. Unpaid reparations survive. A succession preview names both, so a player can tell which debts death will settle.

**F10 · Try a secular assembly in the same role**  
Experiment · Alternative · Medium effort  
Three town elders arbitrate safe conduct and elect a speaker. Reuse the same demands and sanctions. Test this instead of a religious office if a secular valley fits the tone better.

### Court, clans & personal stories

Use current offices, petitions, three branching stories, role ambitions and due dates. Keep large court proceedings exceptional.

**C01 · Ask who deserves the captured town**  
Priority 7 · Extend · Medium effort  
After a disputed capture, offer the relative promised land, the victorious commander and a local steward when eligible. Show who supports each and what is lost. Use a local caretaker until somebody can legally take office.

**C02 · Put every live promise on one list**  
Next · Improve · Small effort  
Give each entry a person, due year, consequence and direct route to fulfil it. Put the next due promise beside the year review. Remove it from the list as soon as the game records fulfilment.

**C03 · Let a governor put forward one plan**  
Next · Extend · Medium effort  
Aki proposes opening a clinic beside a garden or strengthening a border instead. Show the site and price. Approval executes one legal action, with no recurring appointments or delayed messages in Core.

**C04 · Give each house a small inner circle**  
Next · New · Medium effort  
Name one captain and one adviser per rival. Their interests can diverge from the ruler’s. Reuse them in weddings, surrenders and crises, so the player sees familiar faces return.

**C05 · Build a feud out of an actual grievance**  
Next · Extend · Medium effort  
If a cousin loses a promised estate, they might sponsor a rival petitioner at the next council. A later act of generosity can settle the quarrel. Avoid manufacturing a feud for a satisfied family.

**C06 · Tie council support to a sacrifice**  
Later · New · Medium effort  
Get a decisive vote by promising command of the next levy. Failing to provide it gives the disappointed captain a public case against you. Never let the same favour be spent twice.

**C07 · Recognise a commoner for a real deed**  
Later · New · Medium effort  
A scout who warned of a siege or a merchant who saved the winter supplies can earn a place in court. The appointment adds expertise while an overlooked relative asks what family service is worth.

**C08 · Allow a cadet branch to form**  
Later · New · Large effort  
An adult who governs the same border town through a succession may request a hereditary charter. Grant autonomy for military help or deny it and take responsibility for the border yourself.

**C09 · Show grief through a decision**  
Later · Extend · Medium effort  
A commander wants to recover a fallen sibling’s standard. Permit the detour or insist the siege continues. The decision changes a bond, morale and the next family memorial.

**C10 · Offer a court-heavy campaign preset**  
Experiment · Alternative · Medium effort  
Enable one tested Classic system at a time, starting with a single mandate to defend a town. Measure interruptions and understanding before introducing remote accounts or local plots. Preserve existing Classic saves.

### Armies & battle plans

Counters, troop mixes, retreat thresholds, veterans, fighting terrain, visible risks and skippable 3D rounds exist. The missing part of the original pitch is a clear plan that changes a particular fight.

**B01 · Choose one plan before a close battle**  
Priority 9 · Extend · Medium effort  
Compare Hold and Press in the existing forecast. Hold protects the commander at the cost of taking the objective this turn. Press commits reserves at a known risk. Keep the last valid plan for routine fights.

**B02 · Make veteran promotion a spending decision**  
Priority 10 · Extend · Medium effort  
After a real victory, choose one specialisation per banner. A field surgeon protects survivors, an engineer tackles walls, a quartermaster improves distant recovery. Use gold and a visible trade-off. Keep the current strength cap for the first test.

**B03 · Explain the decisive exchange**  
Next · Improve · Small effort  
After a battle, show one verified cause, such as a spear-heavy line absorbing cavalry or a town gift increasing bow damage. If the outcome was already certain, say what cost was avoided. Use the actual resolver.

**B04 · Give one officer a standing order**  
Next · New · Medium effort  
Choose an adult officer before departure and one trigger, such as rally on the first retreat risk. Show when it fires in playback. Skipping must produce precisely the same casualties and wounds.

**B05 · Make scouting reveal a plan**  
Next · Extend · Medium effort  
The existing scout action can reveal an adjacent enemy’s stance or a reinforcing banner. The extra intelligence lets the player counter it, at the cost of movement that might have reached the walls.

**B06 · Give a siege three approaches**  
Next · New · Medium effort  
Storm now, invest for one year or pay for a breach. The slow approach invites relief and costs upkeep. The quick approach risks the commander. A gatekeeper mission should visibly improve the breach option.

**B07 · Create a small retinue**  
Next · Extend · Medium effort  
Let one named villager or household member leave a town and march beside the commander. Show the lost town output and the gained battlefield action. Start with one slot and give the retainer a visible place in the scene.

**B08 · Make morale depend on a recent event**  
Later · New · Medium effort  
Winning at home or keeping a pay promise steadies the banner. Abandoning an ally or losing its officer shakes it. Let morale shift withdrawal behaviour within the forecast. Avoid a hidden chance to lose a certain battle.

**B09 · Support one adjacent banner**  
Later · New · Large effort  
A nearby ally can spend its remaining action to reinforce a flank. Display both banners’ costs before committing. A supporting commander cannot defend another town with the same action or die off-screen without warning.

**B10 · Prototype formations in a battle lab**  
Experiment · Alternative · Large effort  
Try front, middle and rear assignments against the two-plan version on identical battles. Retain rows only if players can explain the difference quickly on a phone. Keep live skill tapping optional, if tested at all.

### Town building & villagers

The 5 × 5 plots, neighbour bonuses, level rewards, specialities and walking villagers give towns a good foundation. The next step is to give different places different jobs.

**T01 · Give one villager two useful lives**  
Priority 11 · Extend · Medium effort  
A named fletcher earns more beside a workshop at home or travels with the bow line. Show both effects before departure. When the banner returns, show the same person back at work. Test with Mossfield first.

**T02 · Preview the best neighbour**  
Next · Improve · Small effort  
While placing a market, show the best remaining spot for a future house and its additional earnings. Choosing a corner may be cheaper now but close off the strongest cluster later.

**T03 · Make specialisation change the plot**  
Next · Extend · Medium effort  
A fortress can place a mustering yard. A trading town can host a guild. A training town opens an officer school. Keep the current plot size and let the choice alter the useful layout.

**T04 · Give the same building different uses**  
Next · Extend · Medium effort  
A granary near a field earns income. Next to the gate it provisions a relief force instead. Offer one contextual effect on a few buildings before adding another page of structures.

**T05 · Create a decoration with a downside**  
Next · New · Medium effort  
A festival stage helps adjacent markets and attracts visiting performers, but nearby homes suffer noise. Colour and label both gains and losses in the existing tile preview. A quiet garden can offset the cost.

**T06 · Make the town remember a siege**  
Next · Extend · Medium effort  
Scorch one exposed building after a costly assault. Repair it, relocate its workers or preserve the ruin as a memorial. Keep the layout and earned level choices, with no repeat reward from rebuilding.

**T07 · Give each town a local request**  
Later · Extend · Medium effort  
Rivergate merchants want open tolls. Pinewatch breeders want their horses kept out of court wars. Meeting the request modifies the town’s gift for a limited time. Refusal should never erase its base identity.

**T08 · Tie a guild to the way a town grows**  
Later · New · Medium effort  
A workshop cluster attracts smiths. A garden and infirmary attract healers. One guild sets up shop and offers a specialist, preventing every mature town from converging on the same best layout.

**T09 · Celebrate a local tradition**  
Later · New · Medium effort  
After two seasons of peace or a rescue, the town holds an annual fair. The player can invite a rival, sell equipment or honour recovering troops. Reuse the festival action and show the event in the streets.

**T10 · Compare a charter town with a castle**  
Experiment · Alternative · Large effort  
Try a mutually exclusive civil or military path on one frontier settlement. Compare it against enriched specialities. Keep the simpler choice if both produce the same decisions.

### Gold, trade & logistics

Existing costs include reinforcements, banner upkeep, town works, diplomacy, dungeon healers, gatekeepers and sellswords. Spare money needs competing uses at the moment danger appears.

**E01 · Show the cost of the next year**  
Priority 4 · Improve · Small effort  
Tap Gold for a compact forecast of income, banner pay, expiring trade and expected net gold. On a proposed deal add the change and the first affected year. Include uncertain items separately.

**E02 · Explain the level-two payback**  
Next · Improve · Small effort  
A Toll gate brings 5 gold each year. A War chest pays 40 now. Show the eight-payment break-even point and remind the player who takes future tolls if the town falls. Do not call one reward superior on every map.

**E03 · Buy an emergency relief convoy**  
Next · New · Medium effort  
Spend a substantial amount now to dispatch supplies to one threatened town next year. The convoy follows a road, can be intercepted and cannot arrive if the town has already fallen. Preview the risk.

**E04 · Offer a limited mercenary contract**  
Next · New · Medium effort  
Expand the existing sellsword encounter into one short contract. Pay up front plus a final instalment for two campaigns. Renew, recruit the captain into court or part ways. Never create free permanent troops by waiting.

**E05 · Let wealth buy a political favour**  
Next · Extend · Medium effort  
Endow a clinic or repair a rival’s bridge in exchange for a named future concession. Spend the favour on one vote or one safe journey. Ground the gift in a settlement the player can see.

**E06 · Fund a shared road**  
Next · New · Medium effort  
Two houses split the price of a road connecting towns. Both armies travel faster, even after the treaty ends. A road built for trade may later become an invasion route.

**E07 · Give a caravan a named sponsor**  
Later · New · Medium effort  
Assign a trusted trader to shuttle goods between two safe markets. A raid creates a rescue request with a loss ceiling. Suspend the route or send an escort instead of managing every trip.

**E08 · Offer a short tax concession**  
Later · Extend · Medium effort  
Forego a captured town’s next two income payments for faster acceptance of its new governor. Compare it with an immediate levy that angers merchants. Show exactly when normal taxation resumes.

**E09 · Ask who pays for a muster**  
Later · New · Medium effort  
Finance the army from Willow’s purse, request a contribution from wealthy governors or borrow against next year’s tolls. The debt follows the house through succession and cannot be refinanced indefinitely.

**E10 · Test upkeep for elite service only**  
Experiment · Alternative · Medium effort  
If veterans overwhelm weaker houses, try paying for veteran retinues while ordinary banners retain current costs. Compare with a one-time promotion. Avoid raising all prices before testing who actually runs short.

### Map, missions & exploration

Scouting, shrines, roads, two recurring five-room dungeons, tiered treasure and six side mission types exist. Connect detours to a specific military or political problem.

**A01 · Show what a detour costs**  
Next · Improve · Small effort  
When a mission is selected, preview the earliest return to the previous destination, actions left and whether the escort could still arrive before expiry. Flag danger from known enemies only.

**A02 · Turn one ruin into a political discovery**  
Next · Extend · Medium effort  
Offer an ancient Rivergate charter alongside treasure. Use it to support a local claimant, sell it to Cedar or bring it to the Keeper. Its right should concern a town still in dispute.

**A03 · Put a useful site between two towns**  
Next · New · Medium effort  
A watch post spots approaching banners while held. A pasture provides one remount. Controlling either requires leaving soldiers behind. Start with a single post so there is a reason to fight away from walls.

**A04 · Rescue a person who returns later**  
Next · Extend · Medium effort  
The escorted merchant reappears at the next market fair. A saved scout reveals a pass before a siege. Use the original name, year and town. The reward becomes a future option, even when gold is abundant.

**A05 · Give a mission two interested patrons**  
Next · Extend · Medium effort  
Reed hires an escort. Cedar offers to redirect it. Show who will remember the choice. If the cargo is ordinary food, handing it to a starving village should be a credible third solution.

**A06 · Change the value of a crossing**  
Later · New · Medium effort  
A flood closes a ford for one year. Repair the bridge, negotiate passage or take the long way. Check that the map remains connected and no army is trapped irreversibly.

**A07 · Make the second visit answer the first**  
Later · Extend · Medium effort  
If you escaped a ruin empty-handed, leave a map fragment for the return. If you took its standard, the next guardian recognises it and offers a bargain. Respect the existing reopening dates.

**A08 · Let the watchtower host a warning network**  
Later · Extend · Medium effort  
After its first reveal, fund signal fires on a route to receive one extra turn of siege warning. Locate each warning on the map without exposing hidden enemy strength.

**A09 · Race another expedition to a prize**  
Later · New · Large effort  
A known rival announces an expedition into a ruin. Beat it there, cooperate for divided spoils or wait to trade for the item. Never allow an unseen party to take the player’s active dungeon reward.

**A10 · Test a valley shaped by a single obstacle**  
Experiment · Alternative · Medium effort  
Build one handcrafted map with a narrow pass and two trade routes. Compare the variety of decisions with the existing large map before expanding map size or adding another resource.

### Phone experience, feedback & endings

The first march, risk preview, town grid, audio, 3D map and 2D fallback already work. Give the same clarity to family decisions, threats and the end of a campaign.

**U01 · Tell the story of the win or loss**  
Priority 12 · Improve · Medium effort  
Lead with the final valley, years played, previous rulers and decisive turning point. On defeat show the last avoidable risk and a concrete alternative. Keep the full log available below the story.

**U02 · Make the first map frame count**  
Next · Improve · Small effort  
Fit the ruler and first target inside the visible space above the dock. Keep the goal pin off important names. Recheck after panning and at 390 × 664 where the map edge can dominate.

**U03 · Group a person’s actions by purpose**  
Next · Improve · Small effort  
Put Succession, Work and Marriage at the top, then fold education, memories and recovery under short headings. Return to the same person and scroll position after comparing proposals.

**U04 · Separate age from family relationship**  
Next · Improve · Small effort  
When Ren is 19, label the character as an adult heir and state the current office. Use the family tree for parentage. Tell me immediately who can lead an army or marry.

**U05 · Give urgent politics a direct route**  
Next · Improve · Small effort  
Place a one-line offer near its target or year review with a tap to compare. Keep the other messages in the Journal. A battle result, card reward and expiring treaty should never compete for the same screen.

**U06 · Give the map a quiet strategic view**  
Next · Improve · Small effort  
Toggle ownership, known active sieges and treaty expiry dates. Suppress decorative labels at distant zoom and show shapes as well as colours. Retain the same information in the flat map.

**U07 · Offer short battle highlights**  
Next · Extend · Medium effort  
Alongside speed, skip and moment preferences, add a short replay of the decisive exchange and named skill only. Use the same resolved record and show a quiet result with reduced motion.

**U08 · Make the important faces recognisable**  
Next · Extend · Medium effort  
Carry the same portrait, house crest, role symbol and distinctive colour from an offer into the battle, town and family tree. Change one visible detail after a promotion or injury.

**U09 · Use sound to identify events**  
Later · Extend · Small effort  
Give a rival envoy, a kept promise and a broken oath distinct short cues. Pair every cue with a visible label and respect mute, sound settings and reduced motion. Leave routine income quiet.

**U10 · Make returning to a save easy**  
Later · New · Medium effort  
Offer a dismissible recap with the last order, next expiring treaty and most exposed known town. Link straight back to that decision. Omit the recap when nothing consequential has changed.

### Replay, balance & long campaigns

Core already supports conquest, prosperity, stewardship and a three-generation ambition. Long-form experiments can live beside the short race without changing its victory condition.

**R01 · Correct the heirloom quest**  
Next · Improve · Small effort  
Require a real heirloom for Something worth inheriting, or rename the objective to cover every guardian reward. Verify War Scrolls, gold, training and relics separately. Keep existing completed quests credited.

**R02 · Make alliance rewards accurate in Core**  
Next · Improve · Small effort  
The alliance log promises expedition help. The danger reduction lives in Classic expedition logic. Show the benefits the active rules deliver, or give allied Core players one explicit dungeon benefit and test it.

**R03 · Measure choices beyond win rate**  
Next · Improve · Medium effort  
Track how often each reward was available and selected, unused treasury, successor eligibility, diplomatic terms, detours and time to the sixth town. Include strategies that ignore treaties or target the other house.

**R04 · Show the same family after the finish**  
Next · Extend · Medium effort  
The current Continue option can offer a suggested stewardship challenge based on towns already developed. Let the player decline. Preserve the original victory and distinguish any new achievement.

**R05 · Offer a replayable valley code**  
Next · New · Medium effort  
Share a map seed with the rules version and starting options. A rematch must start from a fresh save, preserving the existing chronicle and card collection. Separate equal-start challenges from collection play.

**R06 · Give cards sideways benefits**  
Later · Extend · Medium effort  
Add a mediator who can change one treaty clause or a surveyor who previews a second bridge location. Equip them instead of a strong existing teaching. Keep discovery useful without making veterans unbeatable.

**R07 · Try a diplomatic victory in Custom**  
Later · New · Large effort  
Hold three towns, gain backing from two independent powers and honour a public compact through succession. Rivals may contest it. Test against paying both houses to do nothing and keep standard conquest intact.

**R08 · Start as a dispossessed heir**  
Later · Roadmap · Large effort  
Use the existing roadmap origin. One named rival holds the ancestral town. Recover it by service, marriage-backed arbitration or a siege. Return to the normal game once secure. Begin with one authored scenario.

**R09 · Start with a landless company**  
Later · Roadmap · Large effort  
Fund a small party through escorts and mercenary jobs. Win a first holding by service or conquest. Solve recruitment, recovery and succession without a home town before extending this to a full campaign.

**R10 · Try the new sovereign’s first crisis**  
Experiment · Alternative · Medium effort  
Open with three inherited towns, one unpaid debt and a divided council. Choose which promise to honour before the first invasion. Compare with a separate long dynasty mode before building multiple new campaigns.

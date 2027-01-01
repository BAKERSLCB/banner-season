# Recommendation index

[Design index](README.md) · [Playtest briefs](Playtests.md) · [Political marriages](Banner-Season-political-marriages.md) · [Two allies at war](Alliances.md)

All 100 IDs retain their [original ranking](Banner-Season-recommendations.csv). Use the brief for the agreed behaviour and the check here for a concrete way to test it. A shared issue groups related work. Its Later and Experiment entries remain conditional. The order of implementation follows dependencies, so the two accuracy fixes can go first.

[Marriage and succession](#marriage-and-succession) · [Diplomacy and rival houses](#diplomacy-and-rival-houses) · [Court and personal stories](#court-and-personal-stories) · [Faith and the Quiet Shrine](#faith-and-the-quiet-shrine) · [Armies and battle plans](#armies-and-battle-plans) · [Town building and villagers](#town-building-and-villagers) · [Gold, trade and logistics](#gold-trade-and-logistics) · [Map, missions and exploration](#map-missions-and-exploration) · [Phone experience and endings](#phone-experience-and-endings) · [Replay, balance and long campaigns](#replay-balance-and-long-campaigns) · [Optional experiments](#optional-experiments)

The [GitHub roadmap](https://github.com/BAKERSLCB/banner-season/issues/80) lists delivery dependencies and the issue checklist.

## Work that spans recommendations

These tasks complete the marriage and diplomacy decisions. They expand M01, D04 and D08 without changing the original count.

| Work | Issue |
| --- | --- |
| Generate an extended family and let adult relatives bargain or refuse | [#54](https://github.com/BAKERSLCB/banner-season/issues/54) |
| Carry settlement payments and promises across death, default and succession | [#57](https://github.com/BAKERSLCB/banner-season/issues/57) |
| Transfer ownership, income rights and pledged property through a settlement | [#60](https://github.com/BAKERSLCB/banner-season/issues/60) |
| Handle residence abroad, court guests, children and disputed inheritance | [#61](https://github.com/BAKERSLCB/banner-season/issues/61) |
| Let Cedar and Reed contest one town and resolve a limited war | [#66](https://github.com/BAKERSLCB/banner-season/issues/66) |
| Choose a side or stay neutral when two allies go to war | [#67](https://github.com/BAKERSLCB/banner-season/issues/67) |
| Send secret funding or troops while publicly neutral | [#68](https://github.com/BAKERSLCB/banner-season/issues/68) |
| Let rulers investigate, confront or bluff before covert aid is proven | [#69](https://github.com/BAKERSLCB/banner-season/issues/69) |

## Marriage and succession

| ID | Review order | Recommendation and check | Issue |
| --- | --- | --- | --- |
| M01 | Rank 1 | **Choose a political marriage** — Compare named adults from Cedar and Reed. Reopening, waiting or a late refusal must never change identity or spend twice. | [#53](https://github.com/BAKERSLCB/banner-season/issues/53) |
| M02 | Rank 3 | **Show who inherits before danger** — The fatal forecast and actual inheritance agree for a ready adult, a minor and an absent successor. | [#51](https://github.com/BAKERSLCB/banner-season/issues/51) |
| M03 | Next | **Let an adult relative bargain too** — A relative can ask for a specific job or refuse. An unmet condition survives reopening. | [#54](https://github.com/BAKERSLCB/banner-season/issues/54) |
| M04 | Next | **Make the spouse a person with a job** — The proposed spouse has a usable role, one goal and a visible drawback. Check that the promised post is legal. | [#54](https://github.com/BAKERSLCB/banner-season/issues/54) |
| M05 | Next | **Offer a rival commander a home** — A willing foreign captain can change service once. Show the vacancy and the displaced claimant's grievance. | [#54](https://github.com/BAKERSLCB/banner-season/issues/54) |
| M06 | Next | **Carry one obligation through succession** — Preserve unpaid terms through succession. Ratification, one revision or repudiation settles the same obligation. | [#57](https://github.com/BAKERSLCB/banner-season/issues/57) |
| M07 | Later | **Make residence a real choice** — Show offices and inheritance lost abroad. Test return without restoring a vacant post automatically. | [#61](https://github.com/BAKERSLCB/banner-season/issues/61) |
| M08 | Later | **Create a contested inheritance** — Require a live claim, a trigger and a council ruling. A wedding or claim alone cannot transfer ownership. | [#61](https://github.com/BAKERSLCB/banner-season/issues/61) |
| M09 | Later | **Allow remarriage with political consequences** — Retain custody, property and survivor benefits across bereavement, return and a new wedding. | [#61](https://github.com/BAKERSLCB/banner-season/issues/61) |

## Diplomacy and rival houses

| ID | Review order | Recommendation and check | Issue |
| --- | --- | --- | --- |
| D01 | Rank 2 | **Let the other house make the first offer** — One credible proposal follows the fourth-town alarm. Use tolls, a possible escort or an honest reason for no deal. | [#58](https://github.com/BAKERSLCB/banner-season/issues/58) |
| D02 | Rank 5 | **Give each rival a visible red line** — Each house names a goal, a refusal and a remedy. Remove stale demands when control changes. | [#55](https://github.com/BAKERSLCB/banner-season/issues/55) |
| D03 | Rank 6 | **Allow one counteroffer** — Substitute one clause once. Reopening cannot reset a refusal or charge court time on an unsigned offer. | [#56](https://github.com/BAKERSLCB/banner-season/issues/56) |
| D04 | Next | **Make allies show up once** — Show a named contribution, arrival, cost and expiry. Replaying the call cannot send another detachment. | [#67](https://github.com/BAKERSLCB/banner-season/issues/67) |
| D05 | Next | **Let me nominate the court ward** — Nominate a willing adult guest, show the vacancy and return date and restore availability on actual return. | [#61](https://github.com/BAKERSLCB/banner-season/issues/61) |
| D06 | Next | **Keep a short memory of conduct** — Remember the last two relevant deeds with actors and dates. Repair can reopen the affected request. | [#56](https://github.com/BAKERSLCB/banner-season/issues/56) |
| D07 | Next | **Give peace a purpose** — Distinguish peace, a trade route and protection of a holding. Preview what expires and what remains legal. | [#56](https://github.com/BAKERSLCB/banner-season/issues/56) |
| D08 | Later | **Let Cedar and Reed deal with each other** — Start with one bilateral dispute. Test both directions of a real siege, relief and peace before allowing proxy aid. | [#66](https://github.com/BAKERSLCB/banner-season/issues/66) |
| D09 | Later | **Negotiate an orderly surrender** — Withdraw surrender terms when relief arrives. A peaceful transfer keeps the promised governor and grants no loot. | [#66](https://github.com/BAKERSLCB/banner-season/issues/66) |

## Court and personal stories

| ID | Review order | Recommendation and check | Issue |
| --- | --- | --- | --- |
| C01 | Rank 7 | **Ask who deserves the captured town** — Compare eligible claimants and use a caretaker if necessary. A promise closes only on lawful appointment. | [#59](https://github.com/BAKERSLCB/banner-season/issues/59) |
| C02 | Next | **Put every live promise on one list** — List each live promise once with person, year, consequence and route to fulfilment. Remove it on resolution. | [#59](https://github.com/BAKERSLCB/banner-season/issues/59) |
| C03 | Next | **Let a governor put forward one plan** — Approve a single affordable, legal governor proposal. Core must not start autonomous appointments. | [#70](https://github.com/BAKERSLCB/banner-season/issues/70) |
| C04 | Next | **Give each house a small inner circle** — Keep one adviser and captain per rival recognisable across offers, diplomacy and changes of office. | [#54](https://github.com/BAKERSLCB/banner-season/issues/54) |
| C05 | Next | **Build a feud out of an actual grievance** — Carry a named broken promise into a later council. Settle it through a relevant repair without inventing a feud. | [#70](https://github.com/BAKERSLCB/banner-season/issues/70) |
| C06 | Later | **Tie council support to a sacrifice** — Reserve one future command for a vote. Prevent duplicate use and surface a breach to the affected captain. | [#70](https://github.com/BAKERSLCB/banner-season/issues/70) |
| C07 | Later | **Recognise a commoner for a real deed** — Require a recorded deed to earn office. Explain the gain and the effect on a passed-over relative. | [#70](https://github.com/BAKERSLCB/banner-season/issues/70) |
| C08 | Later | **Allow a cadet branch to form** — After succession, grant or refuse a border charter. Show who controls, defends and earns from the town. | [#70](https://github.com/BAKERSLCB/banner-season/issues/70) |
| C09 | Later | **Show grief through a decision** — Tie one choice to a recorded loss. Verify the detour or refusal changes a bond and the memorial once. | [#70](https://github.com/BAKERSLCB/banner-season/issues/70) |

## Faith and the Quiet Shrine

| ID | Review order | Recommendation and check | Issue |
| --- | --- | --- | --- |
| F01 | Rank 8 | **Give the shrine one demand worth disobeying** — Ask every house to spare one harvest town for a year. Defiance remains possible and carries a visible cost. | [#62](https://github.com/BAKERSLCB/banner-season/issues/62) |
| F02 | Next | **Make censure specific and reversible** — Censure suspends shrine mediation only. Ordinary defence, trade and direct talks stay available. | [#62](https://github.com/BAKERSLCB/banner-season/issues/62) |
| F03 | Next | **Offer a road back to favour** — Complete one costly repair to restore mediation once. Record the reconciliation. | [#62](https://github.com/BAKERSLCB/banner-season/issues/62) |
| F04 | Next | **Let the player petition for protection** — Test a ceasefire petition by either side. The other house may decline at a stated cost. | [#62](https://github.com/BAKERSLCB/banner-season/issues/62) |
| F05 | Next | **Give the Keeper a conviction** — One visible conviction shapes the Keeper's next demand. Never run two decrees at once. | [#62](https://github.com/BAKERSLCB/banner-season/issues/62) |
| F06 | Later | **Hold one consequential election** — Resolve three public votes between two candidates. Show what each result would change before voting. | [#71](https://github.com/BAKERSLCB/banner-season/issues/71) |
| F07 | Later | **Let a younger relative serve at the shrine** — An adult advocate loses conflicting local roles. Test leaving the shrine and becoming available again. | [#71](https://github.com/BAKERSLCB/banner-season/issues/71) |
| F08 | Later | **Call an expedition all houses can join** — Track actual guards and supplies for one blocked route. Resolve ties openly and award control once. | [#71](https://github.com/BAKERSLCB/banner-season/issues/71) |
| F09 | Later | **Let a new Keeper reconsider an old sentence** — Reassess personal censure on a new ruler or Keeper. Show unpaid obligations that survive. | [#71](https://github.com/BAKERSLCB/banner-season/issues/71) |

## Armies and battle plans

| ID | Review order | Recommendation and check | Issue |
| --- | --- | --- | --- |
| B01 | Rank 9 | **Choose one plan before a close battle** — Compare Hold and Press on the same target. Forecast, resolver and skipped playback must agree on costs and capture. | [#63](https://github.com/BAKERSLCB/banner-season/issues/63) |
| B02 | Rank 10 | **Make veteran promotion a spending decision** — Buy one specialisation after an actual win. No repeat spending, free strength above 100 or restored dead leader. | [#64](https://github.com/BAKERSLCB/banner-season/issues/64) |
| B03 | Next | **Explain the decisive exchange** — Cite one verified cause from the resolved exchange. Avoid claiming a counter changed a result it did not affect. | [#63](https://github.com/BAKERSLCB/banner-season/issues/63) |
| B04 | Next | **Give one officer a standing order** — Spend one named officer's standing order at most once. Replay and skip cannot trigger it twice. | [#72](https://github.com/BAKERSLCB/banner-season/issues/72) |
| B05 | Next | **Make scouting reveal a plan** — Spend the scout action to reveal an adjacent plan. Respect movement cost and leave other hidden forces unknown. | [#72](https://github.com/BAKERSLCB/banner-season/issues/72) |
| B06 | Next | **Give a siege three approaches** — Compare storm, investment and paid breach. Relief, upkeep and a delivered gatekeeper change the quoted outcome. | [#72](https://github.com/BAKERSLCB/banner-season/issues/72) |
| B07 | Next | **Create a small retinue** — Give one retainer one slot. Their workplace and field contribution cannot be active together. | [#65](https://github.com/BAKERSLCB/banner-season/issues/65) |
| B08 | Later | **Make morale depend on a recent event** — Base morale on a dated event. Bound and display its effect on withdrawal before combat. | [#72](https://github.com/BAKERSLCB/banner-season/issues/72) |
| B09 | Later | **Support one adjacent banner** — Charge the adjacent supporter once. Warn about exposure and prevent reuse of the same action. | [#72](https://github.com/BAKERSLCB/banner-season/issues/72) |

## Town building and villagers

| ID | Review order | Recommendation and check | Issue |
| --- | --- | --- | --- |
| T01 | Rank 11 | **Give one villager two useful lives** — Move the same Mossfield worker between a Workshop and a bow line. Verify both outputs and a safe return. | [#65](https://github.com/BAKERSLCB/banner-season/issues/65) |
| T02 | Next | **Preview the best neighbour** — Preview the best legal tile for the next House and its marginal income. Compare against actual placement. | [#73](https://github.com/BAKERSLCB/banner-season/issues/73) |
| T03 | Next | **Make specialisation change the plot** — Unlock a distinct build option by speciality without enlarging the plot. Preserve earlier layouts. | [#73](https://github.com/BAKERSLCB/banner-season/issues/73) |
| T04 | Next | **Give the same building different uses** — Test one Granary by a field and by the gate. Show which effect wins when both apply. | [#73](https://github.com/BAKERSLCB/banner-season/issues/73) |
| T05 | Next | **Create a decoration with a downside** — Preview losses as well as gains around a festival stage. Use labels alongside colour and test a nearby Garden. | [#73](https://github.com/BAKERSLCB/banner-season/issues/73) |
| T06 | Next | **Make the town remember a siege** — Damage one exposed building. Repair or commemorate it without resetting peak level or paying another reward. | [#73](https://github.com/BAKERSLCB/banner-season/issues/73) |
| T07 | Later | **Give each town a local request** — A local request changes one town's gift temporarily. On expiry restore the base gift to its current owner. | [#73](https://github.com/BAKERSLCB/banner-season/issues/73) |
| T08 | Later | **Tie a guild to the way a town grows** — Let a qualifying cluster attract one guild. A tied layout gets an explicit choice without repeated recruitment. | [#73](https://github.com/BAKERSLCB/banner-season/issues/73) |
| T09 | Later | **Celebrate a local tradition** — Hold a fair after peace or a rescue. Check the visitor and one chosen benefit against the real town. | [#73](https://github.com/BAKERSLCB/banner-season/issues/73) |

## Gold, trade and logistics

| ID | Review order | Recommendation and check | Issue |
| --- | --- | --- | --- |
| E01 | Rank 4 | **Show the cost of the next year** — Compare next year's projected and actual treasury. Separate known changes, expiries and contingent receipts. | [#52](https://github.com/BAKERSLCB/banner-season/issues/52) |
| E02 | Next | **Explain the level-two payback** — Show 5 per payment versus 40 now. The eighth full payment breaks even only if the player keeps the income. | [#52](https://github.com/BAKERSLCB/banner-season/issues/52) |
| E03 | Next | **Buy an emergency relief convoy** — Fund one threatened town by road. Test interception, arrival and loss of the town before delivery. | [#74](https://github.com/BAKERSLCB/banner-season/issues/74) |
| E04 | Next | **Offer a limited mercenary contract** — Track a short contract and final payment. Expiry cannot turn mercenaries into free permanent troops. | [#74](https://github.com/BAKERSLCB/banner-season/issues/74) |
| E05 | Next | **Let wealth buy a political favour** — Link a visible civic gift to one specific concession. A vote or passage consumes it only once. | [#74](https://github.com/BAKERSLCB/banner-season/issues/74) |
| E06 | Next | **Fund a shared road** — Split a road's price between real treasuries. Verify both armies can use the route after peace expires. | [#74](https://github.com/BAKERSLCB/banner-season/issues/74) |
| E07 | Later | **Give a caravan a named sponsor** — Give a safe route a named sponsor. Cap losses on a raid and support suspension or an escort. | [#74](https://github.com/BAKERSLCB/banner-season/issues/74) |
| E08 | Later | **Offer a short tax concession** — Compare a two-payment tax concession with a levy. Display the exact return to normal taxation. | [#74](https://github.com/BAKERSLCB/banner-season/issues/74) |
| E09 | Later | **Ask who pays for a muster** — Show the cost of house funds, a governor's contribution or borrowing against tolls. Prevent debt rollover loops. | [#57](https://github.com/BAKERSLCB/banner-season/issues/57) |

## Map, missions and exploration

| ID | Review order | Recommendation and check | Issue |
| --- | --- | --- | --- |
| A01 | Next | **Show what a detour costs** — Compare a mission detour to the original route. Show actions left, earliest return and expiry using known hazards. | [#75](https://github.com/BAKERSLCB/banner-season/issues/75) |
| A02 | Next | **Turn one ruin into a political discovery** — Tie a recovered charter to a live dispute. Using, selling or submitting it removes the other choices. | [#75](https://github.com/BAKERSLCB/banner-season/issues/75) |
| A03 | Next | **Put a useful site between two towns** — Hold a watch post with a real garrison. Verify the sight benefit ends on withdrawal or capture. | [#75](https://github.com/BAKERSLCB/banner-season/issues/75) |
| A04 | Next | **Rescue a person who returns later** — Let a rescued merchant or scout return once under the same identity, with a useful option tied to the rescue. | [#75](https://github.com/BAKERSLCB/banner-season/issues/75) |
| A05 | Next | **Give a mission two interested patrons** — Name the patrons affected by delivery, redirection or relief. Resolve one cargo exactly once. | [#75](https://github.com/BAKERSLCB/banner-season/issues/75) |
| A06 | Later | **Change the value of a crossing** — Close one ford for a year only if a legal route remains. Test repair, passage and automatic reopening. | [#75](https://github.com/BAKERSLCB/banner-season/issues/75) |
| A07 | Later | **Make the second visit answer the first** — Revisit a ruin with an earlier outcome recorded. Keep its cooldown and block duplicate first-visit rewards. | [#75](https://github.com/BAKERSLCB/banner-season/issues/75) |
| A08 | Later | **Let the watchtower host a warning network** — Pay for a signal route to gain one extra warning turn without exposing hidden enemy strength. | [#75](https://github.com/BAKERSLCB/banner-season/issues/75) |
| A09 | Later | **Race another expedition to a prize** — Announce a rival expedition before it can win. Never take treasure from an active player dungeon. | [#75](https://github.com/BAKERSLCB/banner-season/issues/75) |

## Phone experience and endings

| ID | Review order | Recommendation and check | Issue |
| --- | --- | --- | --- |
| U01 | Rank 12 | **Tell the story of the win or loss** — Start with the final valley, rulers and decisive moment. Offer evidence-based advice and preserve the chronicle. | [#45](https://github.com/BAKERSLCB/banner-season/issues/45) |
| U02 | Next | **Make the first map frame count** — Keep the ruler, target and legible pin clear of the dock on first load and after a pan at 390 × 664. | [#76](https://github.com/BAKERSLCB/banner-season/issues/76) |
| U03 | Next | **Group a person’s actions by purpose** — Put succession, work and marriage first. Returning from a comparison restores the same person and position. | [#53](https://github.com/BAKERSLCB/banner-season/issues/53) |
| U04 | Next | **Separate age from family relationship** — Separate kinship, age and office. An adult son or daughter must read as an adult with actual eligibility. | [#54](https://github.com/BAKERSLCB/banner-season/issues/54) |
| U05 | Next | **Give urgent politics a direct route** — Surface one urgent political choice and deadline. Keep queued decisions reachable after a battle and a card offer. | [#76](https://github.com/BAKERSLCB/banner-season/issues/76) |
| U06 | Next | **Give the map a quiet strategic view** — Show known ownership, sieges and treaty dates in both maps. Use shapes and labels and respect fog. | [#76](https://github.com/BAKERSLCB/banner-season/issues/76) |
| U07 | Next | **Offer short battle highlights** — Offer one decisive exchange from an existing record. Honour skip, mute and reduced motion without resolving again. | [#76](https://github.com/BAKERSLCB/banner-season/issues/76) |
| U08 | Next | **Make the important faces recognisable** — Reuse a person's portrait, crest and role across surfaces. A promotion or injury updates the same identity. | [#76](https://github.com/BAKERSLCB/banner-season/issues/76) |
| U09 | Later | **Use sound to identify events** — Pair short diplomatic cues with text, respect mute and keep routine income silent. | [#76](https://github.com/BAKERSLCB/banner-season/issues/76) |
| U10 | Later | **Make returning to a save easy** — Restore context using the last order, a known threat and expiring terms. Omit an empty recap and allow dismissal. | [#76](https://github.com/BAKERSLCB/banner-season/issues/76) |

## Replay, balance and long campaigns

| ID | Review order | Recommendation and check | Issue |
| --- | --- | --- | --- |
| R01 | Next | **Correct the heirloom quest** — In Core credit any guardian treasure once. In Classic keep the real heirloom condition and preserve completed saves. | [#49](https://github.com/BAKERSLCB/banner-season/issues/49) |
| R02 | Next | **Make alliance rewards accurate in Core** — Advertise only active alliance benefits. Compare a Core dungeon with Classic expedition danger before and after expiry. | [#50](https://github.com/BAKERSLCB/banner-season/issues/50) |
| R03 | Next | **Measure choices beyond win rate** — Record offers shown, choices, money, heir readiness and end year. Compare both rival policies and no deal by seed. | [#77](https://github.com/BAKERSLCB/banner-season/issues/77) |
| R04 | Next | **Show the same family after the finish** — Offer an optional stewardship goal after a win. Declining or continuing must preserve the original achievement. | [#78](https://github.com/BAKERSLCB/banner-season/issues/78) |
| R05 | Next | **Offer a replayable valley code** — Reproduce a fresh map from seed, rules version and starting options without replacing the previous history or cards. | [#77](https://github.com/BAKERSLCB/banner-season/issues/77) |
| R06 | Later | **Give cards sideways benefits** — Test a clause change or an alternate bridge preview against an existing card. Do not add raw starting power. | [#78](https://github.com/BAKERSLCB/banner-season/issues/78) |
| R07 | Later | **Try a diplomatic victory in Custom** — In Custom, require support through succession. Two bought truces alone cannot win. Retain standard conquest. | [#78](https://github.com/BAKERSLCB/banner-season/issues/78) |
| R08 | Later | **Start as a dispossessed heir** — Recover one named ancestral town by service, arbitration or siege. Resume ordinary play once control is secure. | [#78](https://github.com/BAKERSLCB/banner-season/issues/78) |
| R09 | Later | **Start with a landless company** — Test recruitment, supplies, recovery and succession with no holdings before earning a first settlement. | [#78](https://github.com/BAKERSLCB/banner-season/issues/78) |

## Optional experiments

Run each as an isolated comparison. Record a reason to keep, revise or drop it before expanding it.

| ID | Review order | Recommendation and check | Issue |
| --- | --- | --- | --- |
| A10 | Experiment | **Test a valley shaped by a single obstacle** — Test one narrow pass and two trade routes against a matched open valley. Compare route variety and travel time. | [#79](https://github.com/BAKERSLCB/banner-season/issues/79) |
| B10 | Experiment | **Prototype formations in a battle lab** — Compare formations against two plans on identical battles. Keep them only if phone testers can explain the gain. | [#79](https://github.com/BAKERSLCB/banner-season/issues/79) |
| C10 | Experiment | **Offer a court-heavy campaign preset** — Trial one optional defence appointment in Custom. Measure interruptions before enabling further systems. | [#79](https://github.com/BAKERSLCB/banner-season/issues/79) |
| D10 | Experiment | **Try a protectorate instead of annexation** — Compare a levy and access with annexation. A protectorate retains its own vote and never counts as the sixth town. | [#79](https://github.com/BAKERSLCB/banner-season/issues/79) |
| E10 | Experiment | **Test upkeep for elite service only** — Only test elite upkeep if promotions dominate. Compare against a one-off fee with ordinary upkeep unchanged. | [#79](https://github.com/BAKERSLCB/banner-season/issues/79) |
| F10 | Experiment | **Try a secular assembly in the same role** — Compare the same dispute under three town elders. Retain only one institution in a campaign. | [#79](https://github.com/BAKERSLCB/banner-season/issues/79) |
| M10 | Experiment | **Test a fragile regency in Custom** — In Custom, compare a short regency with permanent loss. Reject indefinite extensions and keep standard mortality. | [#79](https://github.com/BAKERSLCB/banner-season/issues/79) |
| R10 | Experiment | **Try the new sovereign’s first crisis** — Compare one inherited debt and divided council against a long opening. Measure time to a meaningful choice. | [#79](https://github.com/BAKERSLCB/banner-season/issues/79) |
| T10 | Experiment | **Compare a charter town with a castle** — Compare civil and military charters on a matched frontier plot. Keep the simpler design if choices converge. | [#79](https://github.com/BAKERSLCB/banner-season/issues/79) |

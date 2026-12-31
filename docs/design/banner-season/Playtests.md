# What to build and how to tell whether it works

[Design index](README.md) · [All recommendations and issues](Backlog.md) · [Marriage rules](Banner-Season-political-marriages.md) · [Alliances](Alliances.md)

Start by giving the player a reason to **wait**. In Year 1, a Reed wedding can improve relations without buying a single extra year of peace. If a player can see that before spending anything, the first change has done useful work.

These are design targets. The game at [112cff9](https://github.com/BAKERSLCB/banner-season/tree/112cff9c3b17f6cf035a42ed404c3e20d7c9063a) is the reference build. The original review ranks the first twelve by value. The order below follows dependencies. The first playable wedding does not require a complete war simulator.

## How to use the issues

Treat each pass as a player question. A pass can contain several independently testable changes. The [GitHub roadmap](https://github.com/BAKERSLCB/banner-season/issues/80) tracks progress, and the [index](Backlog.md) links every review ID to its issue. Record baseline and outcome evidence under [#77](https://github.com/BAKERSLCB/banner-season/issues/77).

## A. See the bargain

### R01 and R02 · Correct two descriptions

[Guardian treasure #49](https://github.com/BAKERSLCB/banner-season/issues/49) · [Alliance benefits #50](https://github.com/BAKERSLCB/banner-season/issues/50)

In Core, change the quest to **Bring back a guardian's treasure**. Retain its saved ID, completion and single 20-gold reward. Test War Scrolls, hoard, drill and a relic, plus leaving early and a previously completed save. Keep Classic's actual heirloom condition. The current [guardian reward](../../../dist/dungeon.mjs) completes the same quest for every treasure.

Describe only the benefits that work in the current [campaign rules](../../../dist/campaign.mjs). In Core show peace, the final protected year and three gold per paid year. In Classic also explain the expedition danger reduction. Check the last active year and the first expired one. Add a Core military benefit to this text only when a real call is available.

### M02 · Who inherits if I lose?

[Succession preview #51](https://github.com/BAKERSLCB/banner-season/issues/51)

Put the heir's name and readiness beside a fatal ruler forecast and before a dangerous year transition. If nobody can inherit, say the dynasty ends. Offer the succession council without issuing the original order. Reopen the same target and recompute. For another commander, describe their own risk. Losing them is consequential but cannot by itself end a dynasty led by somebody else.

Use the same eligibility and automatic replacement rules as [family.mjs](../../../dist/family.mjs) and the same fatal risk as [mortality.mjs](../../../dist/mortality.mjs). Read-only previews must leave the random sequence intact. Compare guided and manual succession, a named 16-year-old, an adult abroad, a returning envoy, an injured ruler and a non-ruler commander. A nonfatal injury alone must never invent a disqualification.

### E01 · What can I afford next year?

[Treasury preview #52](https://github.com/BAKERSLCB/banner-season/issues/52)

Tap Gold to see opening cash, fixed receipts and costs, expiring agreements, net change and projected balance. Mark contingent receipts separately. Use current ownership and the correct paid year. Include town output, governors, realm effects, gifts, relics, trade, pact income, banner upkeep and signed obligations exactly once. If a payment cannot be covered, show when and why. A proposal shows **pay now**, **first affected year** and the change to this same forecast.

Compare the forecast to the actual [annual transition](../../../dist/engine.mjs) with no intervening events. Repeat with two banners, expiring trade, a lost toll source, a changed governor and a succession that interrupts the transition. Explain differences when the forecast assumptions change. Contrast Rivergate's four gold with the separate five-gold Toll gate. Eight full gate payments equal the level-two War chest of 40 today.

### M01 · Choose a political marriage

[Offers #53](https://github.com/BAKERSLCB/banner-season/issues/53) · [Family and consent #54](https://github.com/BAKERSLCB/banner-season/issues/54) · [Contracts #57](https://github.com/BAKERSLCB/banner-season/issues/57) · [Transfers #60](https://github.com/BAKERSLCB/banner-season/issues/60) · [Residence #61](https://github.com/BAKERSLCB/banner-season/issues/61)

Open the same comparison from Family or Diplomacy. From an adult's profile, tap **Find a match**, a named adult and **Agree**. Compare the person, wishes, residence, job, immediate cost, peace gained and any heir or promise at risk. Waiting is free. Keep the candidates stable and recheck all terms on confirmation. The [full brief](Banner-Season-political-marriages.md) governs where it differs from the older review.

Test an eligible adult from Cedar and Reed, no eligible match, a refusal, a material counteroffer and a candidate who becomes unavailable before signing. For the Year 1 fixture with 60 gold and three court decisions, a base marriage leaves 40 and two. Cedar moves from −30 to −5 with peace through Year 4. Reed moves from +10 to +35 with peace still through Year 6. A marriage alone never creates an alliance. The new household generator belongs in a separate change so old families remain recognisable.

**Watch a player.** Ask which wedding buys extra peace, why they might wait and who inherits if the ruler dies. Observe the actual taps on a phone. The three-tap target applies to a willing, uncontested match.

## B. Make a deal change the route

[Goals #55](https://github.com/BAKERSLCB/banner-season/issues/55) · [Counteroffers #56](https://github.com/BAKERSLCB/banner-season/issues/56) · [Rival initiative #58](https://github.com/BAKERSLCB/banner-season/issues/58) · [Governorship #59](https://github.com/BAKERSLCB/banner-season/issues/59)

### D02 · What does the other house want?

Give each known rival one visible objective, one unacceptable condition and one practical remedy. Cedar might want Pinewatch back. Reed might insist on passage to its seat. Derive these from the named ruler, the current holdings and known agreements. Recompute on ownership, succession or treaty changes. A house that regains its town must stop asking for its return. A refusal must explain the actual obstacle without leaking activity under fog.

### D03 · One counteroffer

Use the same terms for the card, AI evaluation and execution. Show the original offer, one negotiable clause and up to two distinct adviser replacements. A player submits one replacement, keeps the other clauses and receives acceptance, a specific refusal or withdrawal. Looking, declining, losing eligibility or running out of time costs nothing. Pay once on conclusion. Returning to the sheet cannot reset the attempt. Try an up-front payment in place of two dated toll payments, then lose the source before confirming.

### D01 · An offer at the fourth town

At the [annual alarm](../../../dist/valley.mjs) after the grace years, allow one credible rival to initiate talks. When both qualify, lead with the more urgent live interest and use a stable tie-break. Do not interrupt the opening capture. Show a deadline, the affected route and what can still be attacked. Keep the offer in the Journal until answered or expired. Dropping to three towns and returning to four must not regenerate the same bargain.

**Rivergate fixture.** In Year 5, Willow holds Rivergate and three other towns. Reed asks for the next two years of its four-gold tolls for peace through Year 10. Preview eight gold at risk and the actual extension over current peace. If Willow lacks Rivergate, try a feasible escort on a real route. If neither is possible, state the obstacle. Recheck the route, control, balance and prior treaty before accepting. Peace still lets rivals expand into villages.

### C01 · Who gets the captured town?

When a governorship is disputed, compare a promised relative, the victorious commander and a local steward. Show backers, opportunity cost, deadline and displaced obligations. An active commander must lawfully stand down first. If nobody can take office, leave an interim caretaker without a second income bonus. Keep a direct return from the promise list. Resolve a promise only when the named recipient takes office.

Test a town captured before the promised date, recaptured during a delay, or granted outright under a settlement. A late claimant cannot displace a lawful holder silently. Do not turn on the independent appointment system in Core.

**Watch a player.** Ask which town they intended to take before the offer and which they chose next. Record why. Compare a truce with each rival and no purchase on identical starts. The original Reed advantage is a reason to measure geography and target access before raising prices.

## C. Make defiance worth considering

[First decree #62](https://github.com/BAKERSLCB/banner-season/issues/62) · [Later succession #71](https://github.com/BAKERSLCB/banner-season/issues/71)

### F01 · One request from the Quiet Shrine

The Keeper identifies a threatened harvest town and requests one year without an assault. Show a single expiry date to every house. Respect it to gain safe passage on a named route, fund a real evacuation with a quoted cost, or attack and lose access to shrine mediation. Keep the normal attack available wherever ordinary rules permit it. Evacuation protects residents but grants no right to attack with impunity.

Start with a usable mediation request and one repair, such as a refugee escort. Reconciliation restores access once. Never remove ordinary diplomacy or self-defence. Do not issue another decree while one is active. Test player and rival defiance, town loss and expiry. If every tester obeys, make defiance more attractive before adding elections. If nobody cares, revisit the town and the value of passage.

## D. Remember who made the difference

[Battle plans #63](https://github.com/BAKERSLCB/banner-season/issues/63) · [Promotions #64](https://github.com/BAKERSLCB/banner-season/issues/64) · [Fletcher #65](https://github.com/BAKERSLCB/banner-season/issues/65) · [Endings #45](https://github.com/BAKERSLCB/banner-season/issues/45)

### B01 · Hold or Press

Use the existing forecast for close fights. Present **Hold** to preserve strength and limit retaliation at the cost of taking the objective this exchange, or **Press** to commit reserves with a visible downside if defenders survive. Show changes to both losses, commander risk, withdrawal and garrison left behind. Keep the ordinary default for routine battles and remember only a valid preference. No new compulsory stop on the guided first capture.

Use one calculation for preview and [combat resolution](../../../dist/engine.mjs). An order that cannot capture must not quietly get the no-retaliation bonus for destroying the last defender. Recalculate after wounds, reinforcements or changing targets. Standard playback, fast playback, reduced motion and skip consume one [resolved record](../../../dist/battle-record.mjs). Compare identical saves around the 25-strength boundary, a lethal case, a field banner on a town and an exposed wall.

### B02 · Spend veteran gold

After a credited battlefield victory, let the player buy one specialisation for that banner. Test a common starting price of 60 gold alongside a treaty or a relief convoy. A surgeon improves recovery for survivors, an engineer helps against walls, and a quartermaster improves recovery away from friendly towns. Show the actual affected value before paying. Keep the 100-strength cap and make the decision deferrable. Equipment, a town reward and repeated playback cannot manufacture a victory.

Measure use and gold left against [the surplus report](https://github.com/BAKERSLCB/banner-season/issues/44). No resurrection, double purchase or duplicate effect after succession. Keep the surviving banner's speciality on a merge. A disbanded banner loses its slot. Test a commander change, an inherited banner and a missed offer. Compare the three uses before considering upkeep or a higher cap.

### T01 · A fletcher in two places

Start with one named Mossfield fletcher. At home they increase output beside a Workshop. With a visiting banner they give a small visible benefit to its bows. Show the loss of town output and expected field effect before departure. Use one retinue slot, one location and the same person in the town and the battle. Keep Mossfield's ordinary ownership gift separate.

When the banner returns, show the worker at home again. Test a banner with no bows, destruction of the Workshop, loss of Mossfield and a disbanded banner. Use an available friendly refuge if home is occupied. No phantom worker, simultaneous production or repeated enlistment on reload.

### U01 · Tell the ending

Lead with the final valley, elapsed years, rulers, the result and one decisive recorded choice. For a lost dynasty, connect the final cause to the last **known, preventable** risk and a legal alternative at the time. If no such choice was recorded, state the outcome plainly. Never claim that an alternative guaranteed victory.

Test a sixth town gained through settlement, a rival's warned win, no adult heir, a successful succession and an old save with sparse history. Keep the full chronicle and download available. Continue only from an eligible win. Reopening the summary cannot award a second victory or revive a defeat.

**Watch a player.** Ask them to name the person or action that changed the outcome and one opportunity they gave up. Compare answers after playback and after skipping it.

## E. Test two allied houses at war

[Rival conflict #66](https://github.com/BAKERSLCB/banner-season/issues/66) · [Public choice #67](https://github.com/BAKERSLCB/banner-season/issues/67) · [Covert aid #68](https://github.com/BAKERSLCB/banner-season/issues/68) · [Suspicion and proof #69](https://github.com/BAKERSLCB/banner-season/issues/69)

Work through [the alliance scenarios](Alliances.md#acceptance-scenarios) in order. A limited two-sided dispute precedes public calls. Public neutrality and independent pact reactions precede the optional secret transfer. Ship no covert option without a working discovery path. Test a false accusation against a genuinely neutral house as well as proof against a donor.

## Reference results before implementation

These checks used the unchanged game at 112cff9 on Node 24.22.3. They establish a comparison point for future work.

| Run | Observed result |
| --- | --- |
| `npm test` | 940 passed, none failed or skipped. |
| `npm run balance -- 40` | All eight targets passed. The Standard builder and adventurer each won 32 of 40 starts. Both had a median winning year of 12. |
| `npm run balance -- 40 rewards` | All three pairs passed. The level-two choices both showed 83% wins after rounding. A separate preference test is still needed. |
| Year 1 weddings | With [the balance player's settings](../../../tests/balance-players.mjs) and seed 4242, separate calls to marry the ruler into Cedar or Reed matched the treasury and peace dates in M01. The current UI still selects the first rival. |
| Quest reproduction | With the same settings, remove enemies in a fixture and top up the first army before each door of the first ruin. Choosing War Scrolls after the guardian completed the 20-gold heirloom quest with zero new heirlooms. |

The scripted results cover the current build. The proposed phone flows, treaty choices and AI behaviour still need implementation and playtesting.

## Checks shared by all stages

- Preserve a known Core and Classic save, including family identity, loaded rights, original rule selection, achievements and the card collection. Round-trip the new state before and after each consequence. Reject dangling references, duplicate charges and impossible transfers.
- At 390 × 664 compare the leading choices without scrolling. At 320 pixels wide check wrapping and reachable controls. Combine a wedding deadline, siege, card reward and succession. Surface one urgent choice at a time and keep the others reachable. Reopen the same person or map target. Check touch, keyboard, mute, 2D fallback and reduced motion. Record viewport tests and physical-device tests separately.
- Keep previews free of writes and random draws. Rival actions use their own information. Classic's delayed knowledge cannot be bypassed through costs, map markers, notices or endings.
- Run `npm test`, the relevant browser suite and the existing balance comparisons. Start with `npm run balance -- 40` and `npm run balance -- 40 rewards`. Keep the eight baseline targets visible. For strategy comparisons hold the seed and policy constant except for the decision under test. Retain losses, expired offers and games in which an option never appeared in the denominator.
- Record the seed, settings, eligibility, presentation, choice, reason, next capture, treasury, heir readiness, ending year and cause in local test output. Use the same 40 seeds beginning at 1000 with steps of 7919, then a fresh block. Separate synthetic policy outcomes from the answers of real players.

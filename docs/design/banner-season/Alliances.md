# Two allies at war

[Design index](README.md) · [Political marriages §5.2.4](Banner-Season-political-marriages.md) · [Playtest order](Playtests.md)

Cedar attacks Reed at Rivergate. Both houses are your allies. Reed holds five towns. Cedar has your daughter at court. Defending Reed could put the valley within its reach. Staying out could cost you both alliances.

This is the playtest design for Core. The public choices, separate reactions to neutrality, secret gold and troops, immediate enmity on discovery and two routes to discovery are settled. Use the following defaults for the remaining decisions, including how suspicious rulers behave. The numbers are starting values for balance tests. The current game does not yet simulate this war.

[Rival conflict #66](https://github.com/BAKERSLCB/banner-season/issues/66) · [Public choice #67](https://github.com/BAKERSLCB/banner-season/issues/67) · [Covert aid #68](https://github.com/BAKERSLCB/banner-season/issues/68) · [Suspicion and proof #69](https://github.com/BAKERSLCB/banner-season/issues/69)

## Before a call for help

1. **Give the rivals a real dispute.** Start with one named town and a public agreement over it. If talks fail, let a house declare a limited war over that objective. Give the other side a chance to answer before the first contested attack. A counterattack never changes who started the war. A declaration names the aggressor, defender, objective, start year and existing protections.
2. **Use real forces.** Both sides use their own banners, movement, guard, damage and recovery. Test Cedar attacking a Reed town and the reverse. A valid target needs a route. End the contest on capture, peace, elimination or after two annual transitions without a decision. A draw leaves the town in its current hands. Recheck town gifts and the race, including the existing rival warning period. No instant extra muster or attack when a sheet closes.
3. **Make the promise explicit.** A formal alliance lasts ten years by default and survives succession. Show the last covered year. Offer renewal in its final year without spending anything automatically. One call per ally per conflict covers one defined contribution, such as relief at a named town. Defence has the stronger claim to aid. An aggressor can ask, but only a prior, specific offensive commitment creates a duty. Aid never calls in a second chain of allies.
4. **Keep the cause visible.** Record each signed promise separately from the pact. Show the source, troops or gold, arrival, expiry and effect on other terms. A failed defence still honours a promise if the promised force arrived. Credit a matching deployment once. Apply the same rules to rivals.

The engine currently selects targets in [valley.mjs](../../../dist/valley.mjs) and resolves actions in [engine.mjs](../../../dist/engine.mjs). A rival walking toward a town is insufficient evidence of a working war. Exercise both capture and relief before enabling the call.

## One public decision

Combine both requests into one sheet. Show the threatened town, who started the war, affected relatives, victory stakes and the last chance to respond. A deferred call remains reachable from the map. Confirm before advancing past the deadline, showing the neutral result. A shortage of court decisions, money or troops must never prevent neutrality.

| Choice | What happens now | What the player gives up |
| --- | --- | --- |
| Defend Reed | Send the named defensive contribution. Reed credits the service. | Cedar ends its pact and becomes hostile. A separate wedding truce can still block direct attacks. |
| Back Cedar | Commit the advertised force or payment to the aggressor. | Reed ends its pact and becomes hostile. Record any broken defensive promise. |
| Stay neutral | Send no public help. Apply a loss to **each** relationship. | Either, both or neither pact may survive. Each house can seek new terms. |

Offer a legal form of assistance on either side. If no contribution is possible, show why and keep the other choices reachable. Merely having an alliance never selects a side. Promises constrain the cost of breaking one's word. They cannot disable the neutral choice.

**Treaties and war.** A house that becomes an enemy immediately ends its alliance with you, including gifts and access granted by that pact. A wedding, an independently signed peace and outstanding debts retain their own terms. Show both facts, for example **Enemy · peace through Year 8 · attacks possible in Year 9**. The alliance's own peace expires with the pact. Keep independent dates separately so cancelling one agreement cannot erase a longer one. For older saves with ambiguous provenance, preserve the recorded peace. Enemy status makes future targeting possible once peace allows. It never grants a free attack, overrides a victory or orders an invasion automatically.

## How each house reacts to neutrality

Evaluate the two responses independently against the same pre-choice state. The older pact has no automatic priority. Use the circumstances each ruler actually knows. Preview the expected change and its strongest reason for each house, including any uncertainty.

**First tuning pass.** Start at a loss of 8. Add 4 if defending, 6 if the last seat is at risk, 6 for a specific unfulfilled commitment and 3 for a close tie such as strong existing relations, an immediate family link or a recent rescue. Reduce the loss by 3 for a house that agreed in advance to your neutrality. Limit the loss to 3–25 and respect the existing relationship floor. At the floor still record the slight. A breach and a close tie each count at most once.

In a separate example, Reed is down to its last town and was promised relief. It loses 24. Cedar has an immediate family tie and loses 11. A desperately exposed attacker with a specific promise can take a refusal harder than a well-supplied defender. Never force equal losses or a fixed ordering.

- **Keep.** The ally still values mutual protection. Trust remains lower.
- **Renegotiate.** The ally can name a concrete concession that would repair the problem. Offer up to three choices such as paying now, an affordable replacement guarantee or refusing. State the consequence of refusing and the deadline. Preserve existing terms while the offer is live. Allow one counter. Never collect twice.
- **End.** A broken guarantee or a history of refusals outweighs the pact's future value. Explain the decision and preserve independent treaties.

Compare future protection and trade against the known grievance and credible alternatives. Let a dependent house keep a costly relationship while a well-protected one walks away. A fixed relationship threshold alone cannot decide. A willing court may mediate a ceasefire without waiving either loss. Resolve one actor's response at a time in the UI, without letting the first response rewrite the facts used for the second.

## Quietly helping one side

Keep the first sheet at three choices. After public neutrality, **Secret aid** is an optional action on either belligerent's diplomacy page while the conflict is live. The player can remain genuinely neutral. Choosing a recipient opens a second comparison.

| Adviser option | Concrete benefit | Risk and cost |
| --- | --- | --- |
| Fund the defence or assault | Transfer a quoted amount to pay for one named repair or muster | Debit the payer once. An intercepted order may expose the sender. |
| Lend troops | A detachment from one available banner joins the named operation under local colours | Remove them from the source. Captures can identify them. Only survivors return. |
| Walk away | Keep the treasury and soldiers | The beneficiary fights without help. No exposure check for an order never given. |

Only offer useful, affordable help. Keep one active recipient per player per war. Show the source, arrival date, projected strength, return conditions, current exposure risk, any breached neutrality clause and exactly what the other side could discover. A public declaration of neutrality still costs both relationships. The recipient knows who helped. The opponent gets no knowledge from the hidden state.

A funding order must reserve a legal use. If the destination falls before delivery, return undelivered funds once and report the failure. Delivered money cannot be recalled. A detachment cannot empty its source, fight at home, earn a second salary or return dead soldiers. Recall stops future service after the current resolved exchange. On peace or recall, send survivors to their original banner up to its cap, then an eligible friendly garrison with room. Account for any demobilised excess. Never resurrect a destroyed banner. Recheck ownership and the terminal campaign state before giving orders.

## From a rumour to proof

**Use both a yearly risk and concrete incidents.** At the annual transition check each active operation once. A payment stays exposed through the first review after delivery. A loan of troops stays exposed through the review of the year they return. A war ending before that review does not erase the final check. Also check each distinct relevant incident once, such as an intercepted payment or captured detachment. Keep the event identity, source, year, affected operation and result. Reading a forecast, autosaving, reloading, skipping a scene and reopening the same notice cannot draw another result.

| What the house knows | What it can do | What must stay hidden |
| --- | --- | --- |
| Unaware | Follow ordinary policy | No reaction to secret aid it has never detected |
| Suspicious | Weigh investigation, confrontation, bluff or misleading information | A rumour alone cannot identify the sender or break the pact |
| Confirmed | Immediately treat the sender as an enemy, end any pact and explain the evidence | No delay for the next year, no second penalty from duplicate evidence |

A lead might be extra pay at Reed's camp. Proof might be a signed order naming Willow as the payer or testimony verified against the actual detachment. A conclusive incident can skip suspicion. A bluff cannot create real evidence. A confession counts as confirmation. Apply the same transition for money and troops, whether the pact survived the original refusal or not.

**Risk calibration.** As a starting experiment, use 5% per active year, plus 5 percentage points per additional year up to 15 extra, 5 for a large payment or detachment, 5 for troops and up to 10 either way for the two courts' intelligence capabilities. Bound the annual risk at 1–60%. Use the quoted package sizes to distinguish small from large. An annual check can find proof even in the first year. For the first test, use a single roll from 1 to 100. A result at or below the quoted risk confirms involvement. The next ten values create a lead. Higher values reveal nothing. A documented incident can prove involvement between checks. Incident risk is additional. Label the annual figure separately and give a range when the opponent's capability is unknown. Avoid leaking hidden attributes through a precise probability.

## A suspicious ruler has a choice

Use **Option C**. A ruler considers personality, intelligence, available people and funds, the strength of the lead and the relationship with the suspected house. Reuse existing ruler traits and a limited court budget. A new spy management screen is unnecessary for the first playtest.

| Circumstance | Plausible response | Limit |
| --- | --- | --- |
| A careful ruler with a capable adviser can afford to wait | Investigate privately, for example by tracing the next payment | Spend a real opportunity. A failed search adds no proof. |
| A valued ally might still be persuaded | Confront the player with the known discrepancy | Reveal the claim and source only if the ruler chooses to share it. |
| A bold ruler has a weak lead and little time | Bluff about a witness and invite an admission | Present this as reported speech. A denial is not evidence. |
| A calculating ruler can observe a route | Circulate a false departure time and watch for a response | The rumour never changes the real map, battle forecast or ledger. Only a witnessed action adds evidence. |

A credible but inconclusive lead lowers trust once while a case is open. Restore that temporary loss if the lead expires without proof. Keep any original neutrality penalty. Allow at most one investigation move per house per conflict per year. If no move is credible, let the lead rest. Resolve the first confrontation with up to three adviser responses, such as deny, produce a truthful account where possible, or admit involvement. Show the risk of a lie and the immediate consequence of admitting. Stop new annual rolls after the final check. Existing evidence may still be resolved. Retire an uncorroborated lead after one further annual review. Persist source, recipient, years, prior actions and knowledge across succession without revealing secret facts to a new ruler for free.

**Example with controlled results.** Willow lends a small detachment for two years. With evenly matched courts, the starting annual chance of proof is 10% and the second year’s is 15%. In the first year, a roll of 14 creates a weak lead. Cedar asks about it in private. If a patrol then captures a soldier carrying signed orders, Cedar has proof immediately. Close the case, cancel future checks against that same house for this operation and record why relations changed. A separately signed truce still blocks direct attacks.

## Acceptance scenarios

1. Cedar and Reed contest Rivergate. Swap the aggressor and map side. Test a defender holding five towns, a blocked route and peace before relief arrives. No second attack or invisible ownership change.
2. Try all three public choices with and without a dated guarantee. Neutrality remains possible with zero treasury, zero free troops and no court action. Each relation falls once. Exercise keep/keep, keep/end, renegotiate/end and two simultaneous demands.
3. Pay, counter and refuse. Change ownership or available gold before confirmation. Reject stale terms without taking payment. Verify the same outcome after reload and succession.
4. Send money, send troops, send nothing. Account for gold, survivors, casualties, overflow and recall. Test the fall of the source and destination and a second attempted contribution to the other house.
5. With controlled draws, cover a quiet year, an annual lead, proof from an annual check alone, intercepted proof, a bluff against an innocent player and an actual confession. Run all four AI responses. The simulated court and the UI must each see only information they possess.
6. Confirm exposure twice in the same year, once by incident and once by reviewing the save. Expect exactly one transition to enemy status, no extra charges, no attack through independent peace and no peaceful-alliance benefits. Check with music muted, reduced motion and both maps.

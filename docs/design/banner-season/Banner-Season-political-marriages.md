# Banner Season | Political marriages

Recommendation 1 of 12 · M01 · [Design index and implementation issues](README.md)

This is the design for future playtests. The decisions through §5.2.4.6 came from the planning sessions. From §5.2.4.7 onward, use the recommended defaults below. Where the original review differs, this brief takes precedence. Examples and tuning values are provisional.

[Two allies at war](Alliances.md) · [Playtests](Playtests.md) · [Implementation issues](Backlog.md)

[Match cards #53](https://github.com/BAKERSLCB/banner-season/issues/53) · [Household #54](https://github.com/BAKERSLCB/banner-season/issues/54) · [Payments #57](https://github.com/BAKERSLCB/banner-season/issues/57) · [Property #60](https://github.com/BAKERSLCB/banner-season/issues/60) · [Residence #61](https://github.com/BAKERSLCB/banner-season/issues/61) · [Alliance calls #67](https://github.com/BAKERSLCB/banner-season/issues/67)

## Design decisions

### Game-wide design principle

Across Banner Season, advisers present up to three ready-to-choose options for a decision. Each should offer a different strategy and show its main benefit and drawback at a glance. Show fewer when only one or two make sense. The game works out the details and handles routine follow-through automatically.

Use this approach for decisions such as choosing a spouse, appointing a governor, upgrading a town, choosing battle tactics and agreeing peace terms. The player should be able to make a choice quickly and return to the map.

### 1. Where the couple lives

Either household can receive the couple. Residence is part of the marriage negotiation. The player can propose either arrangement, and the other family can accept, refuse or ask for compensation.

Family standing shapes the terms. Rank, wealth, influence, military strength, each person's place in the succession and the couple's own preferences affect what each side will accept. A higher rank gives leverage without deciding the outcome automatically.

For example, House Cedar might insist that its heir remain at home. If House Willow wants the couple to live at Willow's court, Cedar may ask for a significant concession.

Section 5.2.8 covers offices, children, inheritance and return. Decision 4 covers how relatives respond to proposed matches.

### 2. Finding potential matches

Agreed on Option C, active matchmaking and organic encounters. The player can approach eligible adults in known families, receive proposals from other houses and seek introductions through a matchmaker. Relatives can also meet people through social events, military service, travel and visits to foreign courts, or bring a relationship to the ruler for their blessing.

Candidates are persistent people with lives of their own. A person the player met earlier can marry someone else, inherit land, be injured or die. The player may decline or wait, with no guarantee that a particular match will remain available.

### 2.1. Starting household

Agreed on Option D. In a standard campaign, the ruler starts unmarried and without children. Each campaign generates an extended family that can include surviving parents, siblings, aunts, uncles and cousins. The mix of relatives varies from one campaign to the next.

Use the [starting household defaults](#generate-a-household-once) below. The current rules require an available adult to inherit. A child born in Year 1 reaches 18 in Year 19, later than many current conquest campaigns end.

### 3. The role of romance

Marriage primarily serves succession, diplomacy, territorial claims, wealth and bringing talent into the family. A character's personality, ambitions and existing relationships shape how they view a proposed match.

Use existing family bonds, loyalty and resentment to express the personal consequences of a match. There is no separate attraction score, set of romance meters, elaborate courtship or recurring relationship maintenance. Occasional love stories and affairs can create political dilemmas through events.

### 4. Can a family member refuse an arranged marriage?

Agreed on Option C. A ruler can insist on a match, but a sufficiently defiant adult relative can still refuse. If they stand by their refusal, the marriage does not proceed. Agreement between the houses alone cannot guarantee a wedding.

Responses range from enthusiasm and willing acceptance to reluctance, conditions, opposition and outright defiance. Personality, loyalty, resentment, personal power, existing commitments, family interests and the proposed terms all matter. A ruler can respect an objection, appeal to duty, offer a concession, renegotiate, threaten disinheritance or insist. Pressure can damage relationships even if the relative ultimately complies.

Use the [consent and pressure rules](#consent-and-pressure) below. A change to the contract can address a concrete objection, such as losing a promised office by moving abroad.

### 5.1. Who pays whom?

Agreed on Option C, fully negotiable marriage settlements. Either house can offer or request compensation, and a match can proceed with no payment when both sides value the arrangement. The parties negotiate the amount and direction alongside residence and the other terms. Neither gender nor the couple's destination automatically determines who pays.

### 5.2.1. Financial agreements

All seven financial terms are in scope. A contract can use any relevant combination. None is mandatory.

1. Immediate gold payments between houses.
2. Instalments with agreed amounts and payment dates.
3. Recurring allowances, including support for a surviving spouse.
4. A share of revenue from a specified source for an agreed period.
5. Forgiveness of an existing debt once borrowing is available.
6. Conditional payments when a specified event occurs.
7. Financial gifts to individuals or the couple as part of a wider personal wealth system.

See [settlement, default and succession](#make-the-settlement-last) for how these promises survive a change of ruler.

### Marriage negotiations on a phone

Agreed on Option C. The player can accept the proposed settlement, send one of up to two counteroffers prepared by the adviser, or walk away. There is no manual contract editor. The seven financial mechanisms give advisers ways to build offers without requiring seven separate player decisions.

From an adult relative’s profile, tap **Find a match**, choose one of up to three candidate cards, then review the settlement and tap **Agree**. Each card pairs a person with a complete proposed settlement. An incoming offer opens directly on its terms. Waiting is always possible.

- Select genuinely different trade-offs from known, eligible candidates. Show fewer cards if fewer matches exist. Existing contacts, matchmakers and encounters change the shortlist over time. Reopening it keeps the same candidates while circumstances are unchanged.
- Show the main gain, the main sacrifice and the relative’s position on each card. If a match removes the only eligible heir or costs a town, flag that immediately. Give one short reason for the adviser’s preferred match.
- State all binding costs, deadlines and succession effects before commitment. A relative who still refuses can stop the match. Only ask for another decision if there is a real obstacle or the player wants different terms.
- Tailor each counteroffer to a specific concern. For example, **Offer 20 gold so Emi can stay at home**. The other house can still refuse.
- Handle routine payments automatically, summarise them at year end and surface problems that need the player's judgement.

### 5.2.2. Land and property

Agreed on Option C. A town acquired through marriage counts fully towards victory under the same rules as a conquered town. A player who holds five of the eight towns can win the standard campaign by acquiring the sixth through marriage.

All five property agreements are in scope.

1. **Private estate.** The couple receives personal income from an estate within a town.
2. **Income rights.** Another house collects specified revenue while the owner keeps the town.
3. **Governorship.** The appointee administers the town while the ruling house retains ownership.
4. **Outright ownership.** Control of the town, its gift and its contribution to the victory count pass to the receiving house.
5. **Future claim.** A house gains a claim it can press when an agreed condition is met. The town only counts towards victory when ownership changes. Section 5.2.8 covers succession and inheritance.

Show the change in ownership, income, town gift and victory implications before signing. For example, an adviser could suggest keeping Rivergate by offering three years of tolls instead.

### 5.2.3. Military commitments

Agreed on Option B. Either house can offer or request any of the four commitments below. Offensive assistance must identify the enemy or objective, the promised force and when the commitment expires. A marriage alone gives neither house a right to call the other into unspecified future wars.

| Term | What the house promises | What it costs |
| --- | --- | --- |
| Soldiers | Transfer a specified number of troops permanently at the wedding | The sending house loses those troops immediately |
| Military assistance | Send an agreed force for a specific operation, such as the first assault on Rivergate within two years | Those troops are committed elsewhere and casualties are permanent |
| Protection | Defend a named town for an agreed period | The house may need to divert soldiers from its own defence |
| Neutrality | Stay out of a named conflict for an agreed period | The house gives up the chance to intervene for either side |

Show the target, force, expiry and diplomatic consequences on the offer. The game handles routine fulfilment automatically. Any broader duty to answer calls for help belongs in the terms of a formal alliance.

For example, Cedar wants help taking Rivergate from Ash. The adviser could offer support for the first assault within two years, suggest defending a Cedar border town instead, or propose staying neutral in that conflict. The other house must agree to any counteroffer.

### 5.2.4. Diplomacy and trade

Agreed on Option B. A marriage between houses improves relations and guarantees three years of peace. Keep any longer truce already in force. A formal alliance requires an explicit agreement.

All four diplomatic agreements are available as part of a settlement. Advisers can combine them with other terms and show what the agreement adds to existing treaties.

| Agreed term | What it offers | What to show on the card |
| --- | --- | --- |
| Peace treaty | End hostilities or extend a truce | How many extra years of peace the deal buys and when the player can attack again |
| Trade agreement | Earn income for an agreed period | Annual income, duration and the concession required in return |
| Military access | Allow an army to cross a specified route through the other house's territory | Which side can pass, the route and when access ends |
| Formal alliance | Give both houses a continuing right to call for help | Which wars qualify, what help is owed and when the pact ends |

For example, if Cedar has the only road to Rivergate, a wedding could buy peace with Cedar while a separate passage clause lets the player's army use the road. Cedar would only owe troops if the terms also promised military support.

### 5.2.4.1. When two allies go to war

The player can support either house or stay neutral. If Cedar attacks Reed, advisers always offer three choices together — **Back Cedar**, **Defend Reed** and **Stay neutral**. Show the main benefit and risk of each choice, including any promises at stake.

**Staying neutral always lowers relations with both houses.** Show the effect on each relationship before the player decides.

### 5.2.4.2. How much does neutrality hurt relations?

**Agreed on Option C.** Determine the loss separately for each house based on the circumstances of the conflict and the player's existing relationship with that house. Both houses lose trust. Either house may react more strongly.

For example, Reed might have relied on a promise of help to save its last town, while Cedar expected to win without assistance. In that case, Reed could take the refusal harder. The [suggested weights](Alliances.md#how-each-house-reacts-to-neutrality) are provisional.

### 5.2.4.3. Can staying neutral cost the player an alliance?

**Agreed on Option C.** After the player stays neutral, each house independently decides whether to keep its alliance with the player, seek new terms or end it. Both houses lose trust even if both keep their pacts.

For example, Reed might still need the player's protection and keep the alliance, while Cedar seeks new terms. See [the separate reactions](Alliances.md#how-each-house-reacts-to-neutrality).

### 5.2.4.4. How can the player respond when an ally proposes new terms?

**Agreed on Option C.** Advisers present up to three distinct responses suited to the player's circumstances and the other house's interests. They can offer an alternative concession alongside accepting or refusing the demand. Show the main benefit and risk of each response.

For example, if Reed demands 500 gold, advisers might suggest paying, promising troops for Reed's next defensive war or refusing and risking the pact. The amount, the promise and the outcome are illustrative.

### 5.2.4.5. Covert aid between allies at war

The player can secretly fund either side or send troops in secret. If the opposing house discovers that the player supported its enemy, it immediately becomes the player's enemy. This applies to both money and troops.

For example, the player secretly pays Reed's soldiers. If Cedar discovers who paid them, Cedar becomes the player's enemy immediately.

### 5.2.4.6. How can a house discover covert aid?

**Agreed on Option C.** Covert aid carries an annual chance of discovery. Events during play can also expose it, for example when a house captures soldiers or intercepts a payment. The amount of aid, the duration of the player's involvement and the houses' espionage capabilities affect the risk. See [the risk model for testing](Alliances.md#from-a-rumour-to-proof).

### 5.2.4.7. Suspicion and investigation

**Option C, selected for playtesting.** A suspicious ruler may investigate privately, confront the player, bluff or plant misleading information. Personality, intelligence, resources, evidence and the ruler's relationship with the player determine the response. Keep suspicion, a ruler's claims and verified facts separate. A bluff cannot create proof. Confirmation immediately makes the opposing house an enemy.

### 5.2.4.8. Public obligations and secret intervention

Use a mutual defence pact with one bounded call per ally per war. The defender has a stronger claim to help. The player still chooses. Supporting the aggressor requires an explicit decision or a named commitment. A public intervention breaks the opposing pact and immediately makes the other house an enemy. An independent wedding truce still protects the couple's houses from direct attack through its stated date.

Keep the three public answers in §5.2.4.1. A player who declares neutrality can later offer covert aid from Diplomacy. Both original losses of trust still apply. Discovery ends any surviving opposing pact immediately. The marriage and independent treaties have their own terms. The first possible attack date must be visible.

See [Two allies at war](Alliances.md) for the two-sided conflict, separate house decisions, costs of aid, the path from suspicion to proof and the Rivergate scenarios. The same rules apply to alliances made inside and outside marriage.

### 5.2.5. Personal guarantees

Start with one promise the game can actually check, such as an eligible family member receiving the next available governorship by Year 7. Name the beneficiary, slot, deadline, competing claim and consequence. A caretaker does not satisfy the promise. An existing post can be guaranteed only while the holder remains eligible. No simultaneous command and governorship.

Let the person bargain for a different legal opportunity. If the named town falls or the beneficiary becomes unavailable, offer a substitute, a negotiated release or a recorded breach. A substitute replaces the original duty only if the beneficiary agrees. The original deadline survives a change of ruler.

### 5.2.6. Valuables and pledges

Use an existing transferable heirloom first. Name its holder and show the exact talent or bonus that moves with it. A gift changes custody once. A pledge locks the item to one obligation until the displayed return or forfeiture event. Do not offer equipped, unavailable or already pledged property that cannot legally move. Do not duplicate an item or its bonus on death, succession or reload. Defer new treasure classes until an item can be identified, held and returned.

### 5.2.7. Peace guarantees

Let the player nominate a willing, eligible adult as a court guest with a host, purpose and return year. Show any office vacated and the effect on succession before agreement. No automatic substitution, no minors and no implied custody of children. If the host falls or the agreement ends, arrange safe return and update eligibility on arrival. A promise to free a captive requires a real captive and a supported release action. Until then, omit that term.

### 5.2.8. Children, residence and succession

- **Home.** Offer residence with either house when legal. A reigning ruler remains at their seat unless an explicit succession has already happened. Confirm the loss of a local office or command before departure. A banner needs a lawful replacement or must stand down. Someone living abroad cannot govern, command or immediately inherit at home. They can supply dated family news or mediate with the host. An agreed return clause or a negotiated reunion restores availability on arrival, never the old office automatically.
- **Children.** Suggest the resident house for the child's name and membership. The settlement can name the other house instead. Record each parent and exactly one household for each child. Preserve adoption and existing family history. Household, title claim and eligibility to rule are separate. A move cannot silently change an existing child's home.
- **Heirs.** Keep adult succession. In the existing ruthless rules a direct child may be designated at 16 but cannot inherit before 18. Other household members must be eligible adults. A named foreign claim needs a documented basis, a trigger, local support and a council decision. Recognise, settle or renounce it. A renunciation binds only the named person unless the settlement expressly covers descendants. No dual rule or automatic capture at death.
- **Bereavement.** A surviving spouse can remain, return under agreed terms or consider remarriage. Preview custody, support, property, pending claims and the current succession before any move. End personal office guarantees on the holder's death. Preserve specified survivor benefits, settled transfers and house debts. A new wedding never pays out an old clause again.

## Defaults for the first playable version

These complete the earlier decisions. Tune numbers after playtesting. Preserve existing saves and Classic campaigns under their original rules.

### Generate a household once

For a new standard Core campaign, keep the existing adult ruler, unmarried and childless. Generate three to five relatives from a small set of valid family trees. Include at least one available adult sibling or cousin aged 18–35 and vary the other generations. Vary skills, ambitions and roles without putting the only adult heir away from court. Keep at least one candidate for a useful early responsibility. In guided play name an eligible adult using the automatic-heir setting. Respect a strict custom game's manual designation rule. Show anyone without a ready heir the reason and a direct way to prepare.

Generate known rival adults once per campaign. Keep stable identities through meetings, court visits, marriage, command, death and succession. Use one record per person even across courts. Reuse the rival heirs where appropriate. Exclude minors, close kin, existing spouses, ineligible roles and people who cannot consent. Check both family lines, including adoption. Do not rewrite an imported family, infer new parents or change the map seed stream to create new candidates.

### Consent and pressure

A willing adult may accept. A conditional adult identifies one unmet concern. An opposed adult may hear one appeal, receive a revised offer or be left alone. If the ruler insists, record a relationship cost and resolve the adult's decision once against their known interests, bonds, resentment, standing and commitments. An outright refusal ends the attempt. No spending on a failed wedding. Reopening a card must not repeat pressure or reroll a refusal. A material change, such as releasing the person from a conflicting command, can justify a fresh proposal.

### The offer on a phone

The shortlist holds up to three candidate cards. Each decision on a settlement has at most three actions. Start with **Agree**, **Counter** and **Walk away**. Counter opens up to two complete alternatives and **Back**. Submit one counter per offer. A refusal names the obstacle and ends this exchange. Keep the other house's response and deadline visible. Waiting, closing and inspecting cost nothing. A typical uncontested marriage still takes three taps from an adult's profile.

Use the same preview from Family and Diplomacy. Here is a controlled Year 1 example using the current base terms and two eligible adults. Names and jobs illustrate the proposed cards. Peace dates and relation changes match the current engine.

| Choice | Gain | Cost or drawback |
| --- | --- | --- |
| Cedar · Kaede | A willing diplomat. Relations −30 → −5. Peace through Year 4. | 20 gold and one court decision. No formal alliance. |
| Reed · Itsuki | A willing steward. Relations +10 → +35. | Same price. Peace already lasts through Year 6, so zero extra years. |
| Wait | Keep the money, decision and relative available. | Either candidate may accept another proposal. |

When a card would remove the last eligible heir or hand someone a sixth town, put that consequence above **Agree**. List all binding terms, donor and recipient, due year, expiry and remedy on the detail sheet. On a crowded sheet, keep the comparison readable and the controls reachable. Recheck both houses, both adults, court time, money, offices, current ownership and promises on confirmation. If anything material changed, show a revised preview and spend nothing until accepted.

### Make the settlement last

| Stage | Rule | Failure to test |
| --- | --- | --- |
| Sign | One stable offer produces one agreement. Spend one court decision only on conclusion. Apply agreed immediate transfers together, then update the couple, relations and peace. | Two taps, a stale counter or a reload cannot charge twice or create a second spouse. |
| Schedule | Give each clause a payer, recipient, source, due year or trigger, end condition and remedy. House obligations survive a succession. Personal terms follow the named beneficiary and stated survivor clause. | A dead person cannot collect a new salary. A house cannot erase its debt by changing rulers. |
| Collect | Process each due payment once from actual receipts. An income share cannot exceed its source. Reserve nothing twice. Stop after the last due year. | Two claims on the same tolls must never distribute more than the available revenue. |
| Default | A missed fixed payment records arrears and one opportunity to cure by the next review, substitute a legal concession or accept breach. A variable share of zero income is zero unless guaranteed. | No negative treasury, silent debt forgiveness, compounding loop or repeated annual penalty for the same missed payment. |
| Inherit | Show the most consequential live obligation. Let the successor honour, seek one revision or repudiate it with visible consequences. Original terms stand until replaced or broken. | Reloading a transition cannot issue a fresh deadline or pay a second instalment. |

**Example.** A Year 5 agreement assigns four gold per year from Rivergate’s tolls for Years 6 and 7. With uninterrupted ownership, Willow keeps the town and sends eight gold in total. If the ruler dies after the first payment, the successor owes the second. If the source is lost before Year 7, the unguaranteed share pays zero and the named fallback applies. A fixed four-gold instalment would still be owed.

For a negotiated town transfer, move ownership, plots, earned rewards and future gift income together. The outgoing governor vacates office. Keep the town guard in place under the new owner. Move field armies to distinct legal friendly or open tiles before sealing terms, or reject the deal if no safe move exists. Keep named debts with their signatories. Identify blocked promises before agreement. A caretaker holds the seat while a legal appointment is pending. No battle loot, combat experience, duplicate level reward or free soldiers. Check the player's conquest goal immediately after the entire exchange and keep the normal rival warning window.

### Order of delivery

1. Offer real, stable adults from both rival houses, with a willing incoming spouse as the shortest test. Display the extra years of peace and heir warning. Preserve the opening conquest.
2. Add the generated extended family, objections, jobs and offers in both directions. Test a refusal and an offer that becomes invalid after save and reload.
3. Add the dated toll agreement, one counter, a disputed governorship and inherited obligations. Only offer clauses with working fulfilment, default and return paths. Rival treasuries, personal wealth, borrowing and captives each need an actual model before the corresponding terms appear.
4. Exercise foreign residence, contested succession and an outright sixth-town transfer. Test the final town changing hands through marriage and verify that an income right alone cannot win.
5. Introduce limited rival wars, calls for aid, covert support and discovery in that order. A single public stand-off can test the first rivalry before full war is possible.

### Contract terms at a glance

Use this as a coverage checklist. A straightforward wedding needs no optional clauses.

| Area | Terms | Consequence to show before agreement |
| --- | --- | --- |
| Residence | Choose the couple's household and any right to return after bereavement | Who leaves, which positions become vacant and who remains available to inherit |
| Children | Choose the house and name of future children, with a suggested default based on residence | Which family gains a new branch, separately from eligibility to inherit |
| Succession | Retain or renounce a named claim, or recognise another heir | Who moves up the line and whether a concession also binds descendants |
| Wealth (agreed) | Seven financial options listed in 5.2.1 | Who pays whom, total due, payment dates and what happens if income stops |
| Towns and estates (agreed) | Five property agreements listed in 5.2.2 | Effects on the treasury, current governor, town gift, garrison and victory race |
| Personal guarantees | Keep an existing office, grant a governorship, promise a command or provide a surviving spouse with an income | Named beneficiary, deadline, conflicts with existing promises and remedy if unfulfilled |
| Diplomacy and trade (agreed) | Four diplomatic agreements listed in 5.2.4 | Exact duration and additional benefits beyond existing treaties |
| Military commitments (agreed) | Four specific commitments listed in 5.2.3 | Who can call for aid, the trigger, the commitment and expiry |
| Valuables | Transfer a named heirloom, pledged treasure or ceremonial standard | Current and future holder, lost bonuses and any right of return |
| Peace guarantees | Return a court ward, release a captive or restore a disputed holding where applicable | Identify the people or property affected and when they return |

Show what each house gives and any personal conditions. Distinguish immediate transfers from dated promises. For a promise, specify who owes what to whom, when it comes due and what happens if it is broken. Recheck both houses’ positions and the couple’s willingness after a material change.

Only offer terms the campaign can honour. Keep unsupported terms out of the adviser’s offers until the game can represent the underlying claims, rival treasuries or captives.

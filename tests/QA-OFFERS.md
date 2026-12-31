# Playtest A · What does this marriage buy?

The first check is whether a player can tell which house offers more peace before spending anything. Open **Family → Hana → Find a match**. Read the two offers, review one and wait. Then try **More → Diplomacy → Find a match**. The same people and terms should be there. No year, money, decision or random draw should be used.

## The first year

Use the guided Core fixture in [marriage-browser.mjs](marriage-browser.mjs), seed 4242. Start **each** row from the same save with 60 gold and three decisions. The named adults below are candidates, separate from the heirs of the rival houses.

| Choice | Relations with that house | Peace | Cash now | Decisions left | Year 2 gold |
| --- | --- | --- | ---: | ---: | ---: |
| Aoi, Cedar commander | −30 → −5 | Three extra years, through Year 4 | 40 | 2 | 48 |
| Natsu, Reed diplomat | +10 → +35 | No extra years, still through Year 6 | 40 | 2 | 48 |
| Wait | Unchanged | Unchanged | 60 | 3 | 68 |

The last column assumes the same ruler, towns and banners and no further spending. In all three cases Ren can inherit. The [model tests](marriage-offers.test.mjs) check an agreement against the actual annual transition. Neither spouse grants an alliance.

## Try to change the outcome

- On a 390 × 664 phone, tap **Find a match**, a candidate, then **Agree**. At 320 px, check the council link, keyboard navigation and the return to an unfinished appointment. The back button, Escape, close and **Wait for free** must leave the wedding unsigned.
- Import an older Core save, close the list and reload. Check the identities again. Decline a proposal, remove a candidate or change a promise between review and agreement in a model fixture. The stale offer should fail without spending. Submitting a second time must never charge twice.
- Compare a guided household with a manual heir abroad, a minor and a ready adult. Open the council before an attack and return without issuing the order. In a disposable copy, resolve the attack to compare the prediction. Check a non-ruler commander too.
- Tap **Gold** and compare the projected balance to the next year. Repeat with a second banner, a changing governor, an expiring treaty and a loss of Rivergate. Its four-gold gift and the five-gold Toll gate are separate. Eight full gate payments equal the 40-gold War chest.
- Check both rule sets at alliance expiry. Only Classic grants expedition relief. In Core, choose different guardian treasures and check that only a relic creates an heirloom. Each save can earn the 20-gold ruin quest reward once.

## Run the checks

Use the [CI setup](QA-CI.md). The browser suites expect a local game at `http://127.0.0.1:4173`. Set `BANNER_QA_URL` to use a different local server for these three suites.

```sh
npm run test:offers
node --test tests/adventures.test.mjs
npm run test:browser:heir
npm run test:browser:treasury
npm run test:browser:marriage
```

The core browser job saves phone screenshots with the test logs in its `browser-evidence-core` artifact. The checks use controlled saves and scripted actions. They establish the arithmetic, input paths and save behaviour. For a human playtest, ask the player which offer buys more peace, who would inherit, and why they might wait. Record their answers before explaining the rules.

The first wedding has fixed terms and an incoming spouse. Negotiation, enforceable future payments and moving to the other court are later work. A risk preview uses current reports and known adjacent threats. Later movement and hidden events can change what happens.

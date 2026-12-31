# Banner Season design and delivery plan

[Playtest briefs](Playtests.md) · [All 100 recommendations](Backlog.md)

**First goal.** From an adult's profile, compare a Cedar wedding with a Reed wedding and explain why waiting might be better. Show the extra years of peace, who would inherit and the price before the player commits. Keep the guided first conquest intact.

This is planning work for the game at [112cff9](https://github.com/BAKERSLCB/banner-season/tree/112cff9c3b17f6cf035a42ed404c3e20d7c9063a). The documents describe future behaviour. The existing Core and Classic rules still govern the playable build.

## Where to start

1. Correct the guardian treasure quest (Pass A) and the description of alliance benefits (Pass A). Establish the [matched-map baseline](https://github.com/BAKERSLCB/banner-season/blob/112cff9c3b17f6cf035a42ed404c3e20d7c9063a/tests/balance.mjs) before changing policy.
2. Build the heir warning and treasury preview together with the first comparison of two eligible adults. Test the three-tap path and a marriage that adds no peace.
3. Move to the Rivergate offer, one counter and a disputed office. Check whether the deal actually changes the player's next destination.
4. Test the Keeper, combat plans and endings independently. Build two-sided rival conflict before exposing covert aid. Use the [playtest order](Playtests.md) for prerequisites and acceptance cases.

## The first twelve

Rank follows the review. Letters refer to the playtest passes. Linked follow-ups split out the larger changes.

| Rank | ID | Player decision | Pass | Track |
| --- | --- | --- | --- | --- |
| 1 | M01 | Choose a political marriage | A | Pass A |
| 2 | D01 | Let the other house make the first offer | B | Pass B |
| 3 | M02 | Show who inherits before danger | A | Pass A |
| 4 | E01 | Show the cost of the next year | A | Pass A |
| 5 | D02 | Give each rival a visible red line | B | Pass B |
| 6 | D03 | Allow one counteroffer | B | Pass B |
| 7 | C01 | Ask who deserves the captured town | B | Pass B |
| 8 | F01 | Give the shrine one demand worth disobeying | C | Pass C |
| 9 | B01 | Choose one plan before a close battle | D | Pass D |
| 10 | B02 | Make veteran promotion a spending decision | D | Pass D |
| 11 | T01 | Give one villager two useful lives | D | Pass D |
| 12 | U01 | Tell the story of the win or loss | D | [#45](https://github.com/BAKERSLCB/banner-season/issues/45) |

## Marriage and alliances

The [political marriage brief](Banner-Season-political-marriages.md) supersedes the review where the two differ. It preserves the session decisions through §5.2.4.6 and specifies recommended defaults for the remaining choices. Examples and amounts are playtest values.

- The ruler starts single and childless with extended kin. Adults have their own ambitions and can refuse. Either household can receive the couple. Advisers offer at most three distinct choices at a time.
- A wedding improves relations and guarantees three years of peace without shortening a longer truce. An alliance is a separate agreement. Only an actual ownership transfer counts towards the sixth town.
- When two allies fight, the player may back either house or remain neutral. Neutrality always hurts both relationships. Each house separately decides whether to keep, renegotiate or end the pact.
- Public neutrality can conceal gold or troops sent to one side. Annual checks and events can expose the aid. A suspicious ruler may investigate, confront, bluff or plant false information. Proof immediately turns the opposing house into an enemy. Independent truce dates still govern direct attacks.

See [Two allies at war](Alliances.md) for the Rivergate case, risk model and acceptance scenarios. Use [the work spanning recommendations](Backlog.md#work-that-spans-recommendations) to find the related issues.

## How the rest fits

The [recommendation index](Backlog.md) covers the 12 priorities, 48 next steps, 31 later ideas and 9 experiments. Related follow-ups share an issue with separate checks. Preserve the original scope of [late-game spending #44](https://github.com/BAKERSLCB/banner-season/issues/44) and [endings #45](https://github.com/BAKERSLCB/banner-season/issues/45). Veteran spending tests one solution to the surplus. A higher strength cap is not assumed.

The [dynasty roadmap](../../../DYNASTY_ROADMAP.md) remains useful for historical tasks and alternative starts. Keep independent appointments, delayed reports, illness, plots and autonomous adult initiatives off in Core. [Mentored childhood PR #10](https://github.com/BAKERSLCB/banner-season/pull/10) is separate work.

## Original review

The review documents the December build and its evidence. These four files are preserved as supplied. Their original recommendations predate the decisions above.

- [Read on GitHub](Banner-Season-review.md) or [download the PDF](Banner-Season-review.pdf).
- [Download the interactive HTML](Banner-Season-review.html) and open it locally for search, filters and priority view.
- [Browse the original CSV](Banner-Season-recommendations.csv) for rank, area, scope and estimated effort.

The original handover checked the four review files against the originals, found 100 distinct IDs and 34 PDF pages, and tested the HTML at 1140, 390 and 320 pixels. Those checks concern the review. A physical phone playtest of the proposed mechanics is still needed.

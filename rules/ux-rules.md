# UX Rules

The psychology every rule in this Bible derives from. Two of these are equations you can measure in your own browser, on this page.

## Sizes

| Size | Height | Min width | Use |
| --- | --- | --- | --- |
| Touch target | 44px | — | Fitts. The fingertip contact patch plus margin for a moving hand. |
| Pointer target | 32px | — | Fitts, with a precise pointer. Still not 16px. |
| Menu items | — | 5–9 items | Hick. Past nine, group them rather than deleting. |
| Fields per group | — | 5–7 | Miller. Then split into a new fieldset. |
| Nav destinations | — | 3–5 | Hick and the thumb arc agreeing. |
| Chunk size | — | 3–4 characters | Miller. Card numbers, codes, phone numbers. |
| Response budget | < 400ms | — | Doherty. Past it, show progress. |
| Feedback | < 100ms | — | Perceived as instant. Every press needs it. |

## Parts

- **Title largest** (visual hierarchy): Size, weight and color all point the same way, so the eye lands on the title first without being told to. Emphasis is relative — if everything is emphasized, nothing is.
- **Three groups** (Gestalt proximity): Title block, warning, actions. Spacing alone did the grouping — no borders, no boxes, no lines.
- **Two choices** (Hick’s law): log2(2 + 1) is about 1.6 bits. A dialog with five buttons is not slightly worse, it is a measurably different kind of decision.
- **Primary bottom-right** (serial position + Fitts): Where the eye finishes reading, and where the cursor already is after scanning the text. The last item in a sequence is also the best remembered.
- **Danger styled apart** (Von Restorff): The destructive action differs from everything around it, so it cannot be pressed inattentively.
- **Consequence stated** (error prevention): "14 projects" is specific. A generic "this cannot be undone" is read as boilerplate and skipped.
- **Cancel is quiet** (visual weight): Present and reachable, but not competing. Two equally weighted buttons make a decision out of something that already had one.
- **Familiar shape** (Jakob’s law): Title, body, actions bottom-right. Users have seen this dialog a thousand times, and that recognition is free.

## Do

- **Make the important target big and close.** Fitts’s law is nearly physics. Doubling the width buys back the same time as halving the distance, and screen edges are effectively infinite targets because the pointer stops there.
- **Group before you delete.** Hick’s law is logarithmic and applies to undifferentiated lists. Sixteen items in four labeled groups is two cheap decisions, and nobody loses a feature.
- **Be conventional where it does not matter.** Jakob’s law: users spend nearly all their time on other products, so their expectations were formed elsewhere. Spend your novelty budget on what makes your product different, not on the logout menu.
- **Answer within 400ms, or show progress.** The Doherty threshold: below it attention holds and the tool feels like an extension of the hand. Above it, the mind starts to wander and the return trip is expensive.
- **Emphasize exactly one thing.** Von Restorff works by contrast, so it works once. Two highlighted plans on a pricing page is the same as none, plus the noise.
- **Recognition over recall.** Showing the options costs screen space; remembering them costs the user working memory they need for the actual task. A visible label beats a memorized shortcut for everyone except the daily user — who gets both.
- **Bring people back to where they were.** After a reload or a restart, restore the page, the scroll position, open panes and unsent text.

## Don’t

- **Do not put a small target far away.** It is the one combination Fitts’s law punishes twice. A 16px close button in the opposite corner of a large dialog is the canonical example.
- **Do not present twenty flat options.** Hick’s law with no grouping, and it is the shape most "advanced settings" pages take. Every choice is paid for by every user, including the ones who wanted the default.
- **Do not be novel where users are on autopilot.** Jakob’s law again. A creative checkout flow, an unconventional scrollbar or a reinvented date picker spends the user’s patience on something that was never the point.
- **Do not push complexity onto the user.** Tesler’s law: every system has a level of complexity that cannot be removed, only moved. The question is who absorbs it — and it should be you, once, rather than every user, every time.
- **Do not hide the primary path behind disclosure.** Progressive disclosure is for the rare case. Hiding the common one behind "Advanced" trades a small gain in tidiness for a large loss in usability.
- **Do not end on the worst moment.** The peak-end rule: an experience is remembered by its most intense point and its ending. A flawless flow that finishes with a raw error message is remembered as a bad flow.

## Accessibility

- Visual hierarchy is built from contrast, and de-emphasis has a floor. Secondary text still needs 4.5:1 — "quieter" must never mean "harder to read".
- Von Restorff by color alone excludes anyone who cannot see that color. Pair it with size, weight, a border or a label.
- Gestalt grouping by proximity works at any contrast, which is exactly why it is the more robust technique.
- Key Tab order: Must follow the visual hierarchy. If the eye goes title → body → primary action, so should focus.
- Key Shortcuts: Recognition over recall — show them beside the action rather than expecting them to be memorized.
- Key Escape: Consistent identification: the same key dismisses the topmost layer everywhere, every time.
- `Semantic grouping` on Visual groups: Gestalt proximity is invisible to a screen reader. A group that exists only as whitespace needs a fieldset, a list or a region to exist at all.
- `Heading levels` on Hierarchy: The visual hierarchy needs a programmatic twin. Font size is not a heading level.
- `Emphasis` on The isolated item: Von Restorff must be in the accessible name — "Pro, most popular" — not conveyed only by a border and a shadow.
- `aria-live` on Anything past 400ms: The Doherty threshold applies to assistive tech too. Silence during a wait is worse than a spinner, because there is not even a spinner.
- Focus: Focus order is the hierarchy, expressed for people who are not looking. Where the eye is meant to go first, focus goes first. A layout that reads correctly but tabs in a scrambled order has a hierarchy that only exists visually.
- Every Gestalt grouping needs a semantic equivalent. Whitespace conveys nothing to a screen reader, so proximity alone is a group only sighted users can see.
- Miller’s law applies harder without vision: a list of twelve unchunked items read aloud is far heavier than the same list scanned. Group and label.
- Recognition over recall matters most here. Announce state — "selected", "expanded", "3 of 12" — rather than expecting it to be tracked in memory.
- The peak-end rule holds for audio too. An error announced as a raw exception is the ending a screen-reader user is left with.
- Touch: Fitts’s law is why 44px exists: a fingertip is roughly 8–10mm and the hand is moving. Hick’s law is why bottom navigation caps at five. The thumb arc is Fitts applied to a hand that cannot reach the whole screen.

## Notes

- Citing Hick’s law to justify removing a feature, when grouping would have solved it without the loss.
- Applying "seven plus or minus two" as a hard limit. It was never that, and the number is closer to four.
- Emphasizing several things at once, which is the same as emphasizing none.
- Being novel in the places users are on autopilot, and conventional in the place your product is actually different.
- Treating these as rules rather than priors, and overriding evidence from your own users with a citation.
- Forgetting that visual grouping is invisible to assistive technology unless it is also semantic.
- When two designs both seem fine, find the law that distinguishes them. There usually is one, and it turns a taste argument into a decision.
- Fitts’s law has a corollary worth remembering: screen edges and corners are infinitely large targets, because the pointer cannot overshoot them. That is why the macOS menu bar sits flush at the top.
- Hick’s law applies to undifferentiated lists. Grouping is the cheap fix, and it is almost always better than removing a feature someone depends on.
- Miller’s "seven plus or minus two" is widely misquoted. Later work puts working memory nearer four chunks, and chunk size matters more than item count either way.
- The peak-end rule means error states deserve disproportionate care. They are the peak, and too often the end.
- The aesthetic-usability effect is real but double-edged: a beautiful interface is rated as more usable, and it also hides genuine usability problems from your own testing.
- The Doherty threshold is a performance budget written as psychology. 400ms is not a nice-to-have; it is where attention measurably breaks.
- Perceived performance is the one that counts. Optimistic updates, skeletons and prefetching move the perceived number without moving the real one — and the perceived one is what the user has.
- Feedback under 100ms is cheap and non-negotiable. Even when the work takes two seconds, the press must acknowledge itself immediately.
- Animation eats the same budget. A 300ms transition on a 200ms request produces a 500ms interaction, and the animation was your choice.

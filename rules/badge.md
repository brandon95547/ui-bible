# Badge

A read-only label that states a status. Never clickable, never the only carrier of meaning, and always paired with a word.

Also called: Tag, Pill, Label, Status Indicator, Counter, Dot.

## Sizes

| Size | Height | Padding | Radius | Type | Min width | Use |
| --- | --- | --- | --- | --- | --- | --- |
| Small | 18px | 0 6px | full | 13px / 500 | 18px | Inside table cells, next to a title, in dense toolbars. |
| Medium | 22px | 0 8px | full | 13px / 500 | 22px | The default. List rows, cards, page headers. |
| Count | 18px | 0 4px | full | 13px tabular | 18px | Navigation items and tabs. Caps at 99+. |
| Dot only | 8px | — | full | — | — | A presence indicator with no number. Needs an accessible name. |

## Parts

- **Height** (22px (md), 18px (sm)): Below a chip (28px) and well below a button (36px). The size difference is itself a signal that this is not pressable.
- **Shape** (Fully rounded): Pills are labels; 8px radius is interactive. Users read the shape before the word.
- **Padding** (8px horizontal): Roughly 0.36× the height. Tighter and the text touches the curve; looser and short labels float in an oversized pill.
- **Status dot** (6px, 6px gap): The redundant encoding. It carries the tone at full saturation while the text stays legible against a soft tint.
- **Fill and ring** (14% tint + 1px inset ring): An inset ring rather than a border, so the badge does not grow by 2px and break the alignment of a row of them.
- **Type** (12px / 500, tabular): Tabular figures so a count badge does not change width as the number changes.

## Do

- **Pair the tone with a word.** The word is what survives grayscale, color blindness and high-contrast mode. The color makes it faster to find; it should never be what makes it understandable.
- **Keep the vocabulary closed.** Live, Degraded, Failed, Draft, Queued. Five words used consistently across the whole product beat twenty synonyms that all mean roughly the same thing.
- **Cap counts and use tabular figures.** A badge that grows from 9 to 100 pushes the layout around. Capping at 99+ fixes the width, and tabular figures stop the digits jittering as the value updates.
- **Prefer subtle when several badges share a screen.** A table with fifty solid badges is a mosaic. Subtle keeps the row readable and lets the one solid badge on the page actually mean something.

## Don’t

- **Do not make a badge clickable.** The pill shape and the small size say "label". A badge that navigates or filters is a chip, and pretending otherwise means users never discover the interaction.
- **Do not rely on color alone.** These three are indistinguishable in grayscale, to a deuteranope, and in Windows High Contrast Mode. There is simply no information present.
- **Do not put a sentence in a badge.** Past about three words the pill stops being scannable and starts being a paragraph with rounded corners. Long status messages belong in an alert.
- **Do not stack more than two badges on one item.** Three or more competing labels means none of them is read. Pick the one that changes what the user does next.
- **Do not repeat a status in color, icon and text around it.** One badge says it. More than five or six in view and none stands out. A group takes the color of its worst member.

## Accessibility

- The label must reach 4.5:1 against the fill. That is why -text exists as a separate token from the base color.
- The status dot is a meaningful graphic and must reach 3:1 against the fill it sits on.
- Solid badges use the -fg token, which is verified against the solid fill. Using -text there would fail.
- Key Tab: Skips badges entirely — they are not interactive and must never be focusable.
- `No role` on Static badges: A badge is text. Adding role="status" to a static label makes screen readers announce it on every re-render.
- `aria-label` on CountBadge: "3 unread notifications" rather than the bare number, which announces as a meaningless "3".
- `aria-live="polite"` on A badge that changes: Only when the change is important and the user did not cause it — a build going from Queued to Failed.
- `sr-only text` on Dot-only indicators: A colored dot with no text is invisible to assistive tech. Add a visually hidden word.
- Focus: Badges are never focusable. If it needs focus, it is a chip or a button.
- A badge is read as part of its surrounding content: "api-gateway, Live". That is why the word matters more than the color.
- Do not put a badge before the thing it describes in the DOM — it will be announced before the user knows what it applies to.
- For a count badge, the accessible name should include the noun. "12" alone is meaningless out of context.
- Touch: Badges are not touch targets. If a badge is inside a clickable row, the row is the target and the badge must not intercept the tap.

## Notes

- Making a badge clickable, so the only people who discover the interaction are the ones who click everything.
- Using tone="danger" for a category that just happens to be red in the brand palette. Red means failed.
- Announcing every badge change with aria-live, so a table of statuses reads itself aloud continuously.
- Placing a badge before its subject in the DOM, so screen readers announce "Live, api-gateway".
- Letting a count badge grow unbounded, so a four-digit number pushes the navigation label out of the sidebar.
- Define the status vocabulary in one file and map it to tones there. The alternative is discovering that three teams have three different words for "broken".
- A count of zero should render nothing, not a badge with a 0 in it. An empty badge is visual noise that says "no news".
- When a badge appears in a list, put it at the end of the row with a shared right edge. A ragged column of badges is much harder to scan.
- For "New" and "Beta" markers, add an expiry. A badge that says New for eight months is worse than no badge at all.
- Badges are cheap, but a table with a thousand of them is a thousand extra DOM nodes. In a virtualized list, that cost only applies to visible rows — make sure the virtualizer knows about them.
- Avoid animating badge appearance in a list. Fifty badges animating in on filter change is a strobe.
- A count badge that updates from a websocket should batch. One re-render per event on a busy stream is a common source of dropped frames.

## Sources

- [Carbon: status indicators](https://carbondesignsystem.com/patterns/status-indicator-pattern/)

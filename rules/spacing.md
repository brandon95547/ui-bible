# Spacing

A 4px grid, fifteen steps, and one job: make the relationship between two things visible before either of them is read.

## Gaps between neighbors

Take the gap from the pair, not by eye.

| Between | Gap | Because |
| --- | --- | --- |
| Icon and its label | 6 to 8px | They are one thing. |
| Label and its field | 6px | The field belongs to it. |
| Button and button | 8px | Alternatives, side by side. |
| A delete button and its neighbor | 24px | A slip should land on nothing. |
| Field and field | 20px | Clearly more than the label gap. |
| Heading and its text | 8 to 12px | It has to belong to what follows. |
| Card and card | 16px, 24px on wide screens | Peers in one group. |
| Group and group | 32px | At least twice the gap inside a group. |
| Page header and content | 24 to 32px | The header covers all of it. |
| Section and section | 64px, 96px on a website | A new subject. |

## Sizes

| Size | Gap | Use |
| --- | --- | --- |
| Inline (xs) | 4–6px | Inside a single control: icon to label, label to badge. |
| Tight (sm) | 8px | Between siblings that form one visual object — a row of chips or buttons. |
| Related (md) | 12–16px | Between elements in the same group. The default. |
| Grouped (lg) | 20–24px | Between groups inside one section. Also standard card padding. |
| Section (xl) | 32–48px | Between distinct sections of a page. |
| Page (2xl) | 56–96px | Between major page regions, and above the footer. |

## Parts

- **Container padding** (20px): Larger than any internal gap, so the content reads as sitting inside the card rather than being clipped by it. 20px is the sweet spot for a 16px-radius card.
- **Title → subtitle** (4px): The tightest gap in the card, because these two strings are one unit. Anything larger and the subtitle starts to read as separate metadata.
- **Header → list** (16px): 4× the title gap. That ratio is what makes the header a header rather than the first list item.
- **Between list rows** (8px): Half the header gap. Rows are more related to each other than they are to the header, and the spacing says so.
- **Footer separation** (20px + 1px rule + 16px): The divider gets more space above than below because the eye reads the rule as belonging to the content beneath it.

## Do

- **Put every label 6px above the thing it names.** A field label over its input, a small caps heading over a list or a panel, a caption over a read-only value: they all have the same job, so they all get the same gap, on every page. A heading that introduces a whole group is a different job and takes the header gap of 16px. The gap should come from which job the text is doing, never from whichever utility was nearest to hand.
- **Keep the group gap at least 2× the item gap.** This single ratio is what makes grouping unambiguous. At 1.5× the eye hesitates; at 2× or more it does not have to think about it at all.
- **Use gap, not margins on children.** gap belongs to the container, so it cannot collapse, cannot leak past the last child, and cannot be accidentally doubled by a sibling’s margin. It also survives reordering.
- **Give the container more padding than its contents have gap.** If a card has 16px padding and 16px internal gaps, the content looks like it is trying to escape. Padding one step above the largest internal gap reads as deliberate containment.
- **Offer density as a user preference in data-heavy products.** An analyst on a 32-inch monitor and a manager on a laptop want different row heights. One toggle that swaps a padding token satisfies both without a second design.
- **Line up edges before adjusting gaps.** Even gaps still look wrong when the left edges differ by 6px. Peers share an edge, and only what is subordinate is indented.
- **Give borderless controls more room.** A button with no edge has nothing showing where it ends. About 12px around one with an edge, 24px around one without.

## Don’t

- **Do not space an inline label with margin.** A <label> or <span> is inline, and vertical margin on an inline element does nothing. So space-y or mb-* on it gives 0px, and the label touches the field while the one next to it sits 8px clear. Put the gap on a flex column around the pair, or make the label display: block.
- **Do not use one gap for everything.** Uniform spacing means no grouping information at all. The user has to read every label to work out the structure, which is exactly the work spacing exists to remove.
- **Do not fix alignment with a one-off negative margin.** A −3px nudge is a symptom: something upstream has the wrong padding or the wrong line-height. The nudge will break the moment the font size, the icon or the container changes.
- **Do not stack margin and gap on the same axis.** The two add up and you get 28px where you designed 16px. Worse, it only shows up between certain siblings, so it reads as a random inconsistency.
- **Do not remove whitespace to fit more in.** Cramming raises the perceived complexity of a screen far faster than it raises the amount of information on it. If everything must be visible at once, the answer is a different layout, not smaller gaps.

## Accessibility

- Whitespace is not subject to contrast rules, but it is the cheapest way to improve legibility for low-vision users — more space around a block raises comprehension more than raising contrast past AA does.
- Where a divider would need to meet 3:1, extra spacing achieves the same separation with no contrast obligation at all.
- Key Tab: Spacing does not affect focus order, but visual grouping must match DOM order or keyboard users get a different structure than sighted users.
- `Text spacing override` on User stylesheet: WCAG 1.4.12 requires the layout to survive line-height 1.5, paragraph spacing 2em, letter-spacing 0.12em and word-spacing 0.16em. Fixed-height containers are the usual failure.
- `role="group" + aria-labelledby` on Visual groups: Spacing conveys grouping visually. Assistive tech needs the grouping expressed structurally as well — a fieldset, a list, or a labeled group.
- Focus: Focus rings sit at 2px offset, so any element needs at least 4px of clear space around it or the ring is clipped by a neighbor. This is a real constraint on tight layouts.
- Spacing is invisible to screen readers. Every group the eye sees must also exist as a list, a fieldset, a section, or a labeled region.
- Do not use empty elements or non-breaking spaces to create space — they are announced and they pollute the reading experience.
- Touch: Adjacent touch targets need at least 8px of clear space between them, and 44 × 44 each. Two 36px buttons 4px apart is the most common target-size failure in real products.

## Notes

- Using margin-bottom on list items, then fighting the extra space after the last one with :last-child. gap solves this by construction.
- Setting a fixed height on a container with text inside. It fails WCAG 1.4.12 the moment a user increases line-height, and it fails localization immediately.
- Collapsing margins between adjacent block elements producing a gap that is neither value. Flex and grid containers do not collapse margins, which is another reason to prefer gap.
- Treating padding as a way to hit a target size. Padding that only exists to reach 44px is invisible and inconsistent — use a pseudo-element overlay instead.
- When a layout feels wrong but you cannot name why, measure the gaps. Nine times out of ten two things that belong together are further apart than two things that do not.
- Squint at the screen. Whitespace should resolve into clean rectangular groups. If you see one undifferentiated gray field, the gaps are uniform and the structure is invisible.
- Space is cheaper than borders. Before adding a divider, try doubling the gap — you usually get the same separation with less visual noise.
- Vertical rhythm matters more than horizontal. Users scroll, so an irregular vertical cadence is felt on every screen; an irregular horizontal one is often never noticed.
- gap on flex and grid is resolved during layout with no extra boxes. Spacer divs cost DOM nodes, layout time, and are announced by screen readers.
- Avoid animating padding or margin — both trigger layout on every frame. Animate transform: translate() instead, which stays on the compositor.
- In a virtualized list, put the gap in the item height calculation rather than as a CSS gap, or the virtualizer will mis-measure and rows will jitter during fast scroll.

## Sources

- [Windows: spacing between elements](https://learn.microsoft.com/en-us/windows/apps/design/basics/content-basics)
- [Atlassian: spacing](https://atlassian.design/foundations/spacing)
- [Apple: accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)

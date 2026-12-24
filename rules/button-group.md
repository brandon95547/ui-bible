# Button Group

Two to five related buttons rendered as one unit. The shared border is a claim that these actions belong together — if they do not, it is a lie the user has to work around.

Also called: Joined Buttons, Segmented Button, Action Group.

## Sizes

| Size | Height | Padding | Radius | Icon | Type | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Small | 32px | 0 10px | 6px outer | 15px | 15px | — | Table toolbars, card headers, anywhere beside a small input. |
| Medium | 36px | 0 14px | 8px outer | 16px | 15px | — | The default. Page-level controls and filter bars. |
| Large | 44px | 0 18px | 10px outer | 18px | 17px | — | Touch-first layouts and marketing surfaces. |
| Icon only | Matches size | Square | — | — | — | 44px on coarse pointers | Formatting bars. Every member still needs an accessible name. |

## Parts

- **Shared border** (1px, collapsed between members): Adjacent borders overlap rather than stack. Two abutting 1px borders read as a 2px seam, which makes the group look like it has been assembled badly.
- **Corner radius** (Outer only): The first member keeps its left corners, the last keeps its right, and everything between is square. Rounded inner corners leave visible notches at the seams.
- **Member height** (32 / 36 / 44px): Identical to a standalone button at the same size, so a group aligns with the inputs and selects beside it.
- **Gap** (0px inside, 12px outside): Zero within the group is what makes it one object. The gap to the next control must be at least 12px or the boundary of the group disappears.
- **Pressed state** (Standard fill): The fill arrives and nothing else moves. A group where the pressed member also changes size or weight reflows the whole row on every press.
- **Focus ring** (2px, offset 2px, above siblings): The focused member is raised in z-order so its ring is not clipped by the neighbor’s border. This is the detail everyone forgets and it looks broken immediately.

## Do

- **Keep every member the same size and variant.** The group is one object. A single primary member among secondary ones creates a primary action, and a group with a primary action should have been a split button.
- **Label the group, not just the buttons.** <code>aria-label="Export format"</code> on the container turns three unrelated announcements into one coherent set. Without it a screen-reader user hears "CSV, button" with no idea what CSV applies to.
- **Raise the focused member above its neighbors.** A focus ring drawn under the adjacent border is clipped on one side and reads as a rendering bug. One line of z-index fixes it permanently.
- **Use pressed state, not selected, for independent toggles.** <code>aria-pressed</code> says "this is on". <code>aria-selected</code> says "this is the chosen one of several", which is a different and usually wrong promise.

## Don’t

- **Do not join unrelated actions.** The shared border claims these belong together. Joining Save to Delete removes the gap that stops a mis-click and puts a destructive action inside a routine group.
- **Do not give one member emphasis.** A primary member inside a secondary group is a primary action, and the joined border then tells the user the alternatives are the same weight as the recommendation. That is a split button.
- **Do not exceed five members.** Past five the group stops reading as a set of alternatives. Hick’s law applies: six equally weighted, equally styled options with no headings is a menu without a label.
- **Do not use a group where only one can be active.** Exclusive choice is a value, and values are radios. Announcing "Left, toggle button, pressed" instead of "Left, radio button, selected, 1 of 3" hides the exclusivity from anyone not looking at the screen.

## Accessibility

- The shared border must reach 3:1 against the surface behind it — it is the only thing showing where one target ends and the next begins.
- The pressed member changes fill and text color together, so the state survives grayscale and Windows High Contrast Mode.
- The seam between two members must stay visible on hover. If the hover wash covers the divider the group momentarily reads as one wide button.
- Key Tab: Enters the group and stops on each member. A group is not a composite widget, so every button is its own tab stop.
- Key Space / Enter: Activates or toggles the focused member.
- Key ← / →: Only in a segmented control, where the group is a radiogroup. In a plain button group arrows do nothing, and adding them surprises people.
- Key Shift + Tab: Leaves the group backward, member by member.
- `role="group"` on The container: Plus aria-label naming what the members have in common. Without it the buttons announce as three unrelated controls.
- `aria-pressed` on Each independent toggle: Only on toggles. A group of plain command buttons must not have it — it would claim a state that does not exist.
- `aria-label` on Icon-only members: Required. A tooltip is not an accessible name; it is a supplement to one.
- `aria-disabled` on A member that is temporarily unavailable: Prefer this to the disabled attribute when the reason is explainable, so the button stays focusable and can announce why.
- Focus: The focused member must be raised above its siblings so the ring is drawn complete on all four sides. Focus order follows DOM order, which must follow visual order — never reorder a group with CSS.
- A labeled group announces as "Export format, group" then "CSV, button, 1 of 3".
- A toggle inside the group announces "Bold, toggle button, pressed" — the word "pressed" is the entire payload of aria-pressed.
- Never rely on the visual seam to communicate grouping. It is invisible to assistive tech; role and label are what carry it.
- Touch: Members share edges, so a mis-tap lands on a neighbor rather than on nothing. Keep icon-only members at 44px on coarse pointers, and prefer two or three members on touch — a five-member group on a phone is five 60px targets in a row and the middle three are hard to hit accurately.

## Notes

- Using role="group" for exclusive choice, so screen readers never learn that only one option can be active.
- Forgetting the negative margin, leaving a 2px double border between every member.
- Rounding every member’s corners, which leaves a visible notch at each seam.
- Omitting the container label, so "CSV, button" is announced with no indication of what it applies to.
- Letting the focus ring be clipped by the adjacent border because the focused member was not raised.
- Putting a destructive action in a group with routine ones, removing the spacing that would otherwise prevent the mis-click.
- Order members by frequency, not alphabetically, and never reorder them at runtime. A group whose buttons move is a group nobody can build muscle memory for.
- Give members equal widths when the labels are close in length. Ragged widths in a three-member group look like a rendering accident rather than a design.
- If one member is used ten times more than the others, that is the signal to convert the group into a split button.
- When the group controls a view, echo the current state somewhere in the content — a pressed button in the corner is easy to miss on a full screen.
- Do not animate the width of a member on press. In a joined group every neighbor reflows, and the seam visibly jitters.
- For toggles, keep the pressed state in one piece of state and derive each member from it. Per-button state drifts the moment someone adds a "clear all".
- Icon-only groups are the one place where rendering an SVG per member per row of a table becomes measurable — hoist the icons out of the map.

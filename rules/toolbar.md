# Toolbar

The action strip for a region. One tab stop, arrow keys inside, dividers that group, and overflow that degrades in a published order.

Also called: Action Bar, Bulk Action Bar, Editor Toolbar, Formatting Bar.

## Sizes

| Size | Height | Padding | Icon | Gap | Min width | Max width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Compact | 36px | 4px | 15px | 2px | — | — | — | Inside a card header or a table header, where the strip must not out-weigh the content. |
| Default | 44px | 6px | 15px | 4px | — | — | — | Editors and page-level regions. |
| Touch | 52px | 4px | 18px | 4px | — | — | 44px per control | Coarse pointers. Controls grow to 44px; the strip scrolls horizontally rather than wrapping. |
| Divider | 20px | — | — | — | — | — | — | 1px wide, 8px margins. Shorter than the strip so it separates rather than encloses. |
| Overflow menu | — | — | — | — | 12rem | 18rem | — | Holds the collapsed controls in their original order, with their labels spelled out. |

## Parts

- **Strip height** (44px (36px compact)): 32px controls plus 6px of padding. Compact drops the padding, not the control, so the touch target never falls below its minimum.
- **Control size** (32 × 32px): One step below the default button. A toolbar is dense by nature and full-size buttons make the strip dominate the region it belongs to.
- **Gap** (4px inside a group): Tight enough that a group reads as one unit, wide enough that two adjacent focus rings never touch.
- **Divider** (1px × 20px, 8px margins): Shorter than the strip so it reads as a separator rather than a border. The 8px margins are double the intra-group gap — that ratio is what makes the grouping legible.
- **Overflow trigger** (Last position, always): Fixed at the end. If it moves as the window resizes, the one control users need to find under pressure is the one that will not stay still.
- **Roving tabindex** (One 0, rest −1): The defining property. Tab enters once and leaves once; arrows move inside. It also remembers the last-focused control, so returning to the toolbar does not reset to the start.

## Do

- **Give the strip one tab stop.** This is the whole pattern. Roving tabindex means Tab crosses twelve controls in one press; without it a keyboard user pays twelve presses every time they pass the toolbar.
- **Group with dividers, and use role="separator".** The line does the work for sighted users; the role does it for everyone else. Four groups of three is four decisions, and twelve loose icons is a wall.
- **Decide the overflow order before you build it.** Controls must collapse into "⋯" in a published order, least-used first. A flex-wrap accident rearranges the strip on every resize and destroys spatial memory.
- **Name every icon-only control.** A tooltip is a supplement to an accessible name, not a substitute. It never appears for a screen reader and it never appears on touch.
- **Lay it out in three zones.** Left: back and title. Middle: the common tools. Right: search, More, then the one main action. The right side is what stays when space runs out.

## Don’t

- **Do not make every control a tab stop.** Then it is a row of buttons that announces itself as a toolbar — the worst combination, because the user is told to expect arrow keys and does not get them.
- **Do not put a destructive action mid-strip.** The pointer travels across the whole strip. Delete belongs at the far end past a divider, where nothing safe sits beyond it to travel toward.
- **Do not let controls reorder on resize.** A toolbar is used by muscle memory. If Bold is third at 1440px and fifth at 1100px, that memory is worthless and every action becomes a visual search.
- **Do not hide the only copy of an action in overflow.** Anything used more than occasionally must be visible at the default width. Overflow is for the tail, not for whatever happened not to fit.

## Accessibility

- Idle glyphs must reach 4.5:1 — they are the label. A toolbar of 3:1 icons is unreadable for anyone in bright light.
- The pressed state changes fill and glyph color together, so which controls are active survives grayscale.
- Dividers are decorative only if the grouping is also carried by role="separator". If the line is the only grouping signal, it owes 3:1.
- Key Tab: Enters the toolbar once, landing on the last-focused control, and leaves it once.
- Key ← / →: Moves between controls, wrapping at both ends. This is what makes it a toolbar.
- Key Home / End: Jumps to the first or last control.
- Key Space / Enter: Activates or toggles the focused control.
- Key ↓: On the overflow trigger, opens the menu and focuses its first item.
- Key Esc: Closes the overflow menu and returns focus to its trigger.
- `role="toolbar"` on The container: Promises arrow-key navigation. Do not use it unless roving tabindex is actually implemented.
- `aria-label` on The container: Names what the strip acts on: "Formatting", "Actions for 4 selected deployments".
- `aria-orientation` on The container: Horizontal by default. A vertical toolbar must say so, or arrow keys are announced wrongly.
- `aria-pressed` on Toggle controls: For state. Command buttons — Undo, Export — must not have it.
- `role="separator"` on Dividers: With aria-orientation="vertical". This is how the grouping reaches anyone not looking at the line.
- `aria-disabled` on Temporarily unavailable controls: Preferred over the disabled attribute, so the control stays in the roving order and its position never shifts.
- Focus: The toolbar remembers which control had focus and returns there on re-entry — resetting to the first control every time makes the pattern slower than plain tab stops. Disabled controls are skipped by the arrow keys but keep their position, so nothing moves when a control becomes available.
- Announces as "Formatting, toolbar" then the focused control: "Bold, toggle button, pressed".
- A bulk-action bar should name its scope in the toolbar label — "Actions for 4 selected deployments" — so the count is heard before any action.
- When controls collapse into overflow, they must keep their full text labels in the menu. An icon-only overflow menu is unusable.
- Touch: Controls grow to 44px on coarse pointers and the strip scrolls horizontally rather than wrapping — a toolbar that wraps to three rows takes over the screen. Keep the first control flush to the edge and let the last one be partially cut off; that overflow cue is what tells a touch user the strip scrolls.

## Notes

- Using role="toolbar" without roving tabindex, promising arrow keys that do nothing.
- Resetting focus to the first control every time the toolbar is re-entered, which makes the pattern slower than plain tab stops.
- Removing a disabled control from the DOM, so everything after it shifts position while the user is aiming.
- Relying on tooltips as accessible names for icon-only controls.
- Letting flex-wrap decide the overflow, so controls reorder at every breakpoint.
- Placing Delete in the middle of the strip, directly on the path to something safe.
- Show the keyboard shortcut in each control’s tooltip. A toolbar is used by people who repeat actions, and repetition is exactly who shortcuts are for.
- Keep the overflow trigger in a fixed final position at every width. It is the control people reach for when they cannot find something, so it must never be the thing that moved.
- A bulk-action bar should state its count first and clear its selection last, with the destructive action past a divider between them.
- Vertical toolbars are legitimate for canvas tools, but flip aria-orientation and the arrow keys together — one without the other is worse than neither.
- Query the toolbar’s items once per render, not per keystroke. A querySelectorAll in a keydown handler on a twenty-control strip is measurable during key repeat.
- Use a ResizeObserver on the strip to drive overflow, not a window resize listener — the toolbar can narrow when a side panel opens without the window changing at all.
- Do not mount the overflow menu until it opens. Twenty toolbars in a table each holding a hidden popover is twenty panels of layout nobody sees.

## Sources

- [Apple: toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars)

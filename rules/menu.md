# Menu

A transient list of commands raised by a trigger. Everything the industry calls a "dropdown" that runs an action rather than setting a value is this component.

Also called: Dropdown Menu, Overflow Menu, Kebab Menu, Context Menu, Action Menu, More Menu.

## Sizes

| Size | Height | Padding | Radius | Icon | Gap | Type | Min width | Max width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Panel | — | 4px | 12px | — | — | — | 11rem | 18rem | — | Sized to the longest label, capped so nothing stretches the layout. |
| Row | 30px | 0 8px | — | — | 10px | 15px | — | — | 44px on coarse pointers | The default. |
| Row with description | 44px | 6px 8px | — | — | — | — | — | — | — | Two lines. Use sparingly — a menu of descriptions is a list, not a menu. |
| Icon | — | — | — | 14px | — | — | — | — | — | One step below body. Reserved as a gutter even on items without one. |
| Separator | 1px | — | — | — | 4px | — | — | — | — | Full panel width, inside the padding. |
| Submenu | — | — | — | — | — | — | 10rem | — | — | Opens on the trigger’s inline edge, flipping when it would leave the viewport. |

## Parts

- **Panel width** (min 11rem, max 18rem): Sized to the longest label. Capped so a stray long item wraps rather than stretching the panel across the viewport.
- **Row height** (30px (44px on touch)): Dense, because the panel is transient and scanned as a list. Two-line rows with descriptions go to 44px everywhere.
- **Icon gutter** (14px icon, fixed column): The gutter is reserved even for items with no icon, so labels stay on one left edge. A ragged label column is the fastest way to make a menu feel unfinished.
- **Separator** (1px, 4px margins): role="separator". It is the grouping, and it is what puts a stop in front of the destructive row.
- **Shortcut** (Right-aligned, muted): Never the only documentation of the shortcut, but the place most people learn it.
- **Offset** (6px from the trigger): Close enough to read as attached; far enough that the trigger’s focus ring is not clipped by the panel.
- **Elevation** (--shadow-e4): Above the page, below a dialog. A menu is transient, and a dialog opened from one must clearly sit above it.

## Do

- **Name the trigger after what it acts on.** "More actions for api-gateway" is navigable in a forty-row table. Forty buttons called "More options" are forty identical announcements with no way to tell them apart.
- **Put the destructive item last, past a separator.** The pointer never crosses Delete on the way to something safe, and the separator gives the eye a stop before the most consequential row.
- **Keep the menu open for checkable items.** Configuring four columns should cost four clicks, not four clicks plus four reopenings. Closing on select is right for commands and wrong for toggles.
- **Return focus to the trigger on close.** A keyboard user who presses Esc must land back on the button they opened. Dropping focus to the body sends them to the top of the page.
- **Keep right-click menus short and never essential.** Show only what applies to this item, the likeliest first and Delete last. Every action in it also exists somewhere people can see.

## Don’t

- **Do not put inputs or links in a role="menu".** The role promises arrow-key navigation and command items. A text field inside it swallows the arrow keys and a link changes what Enter means. That panel is a Popover.
- **Do not nest more than one level.** A second-level submenu is a diagonal pointer path across two panels. It fails on touch entirely and it fails on a trackpad often enough to be a running joke.
- **Do not hide the only path to an action.** A menu is an accelerator for actions that already have a home. If deleting a project is only possible behind a "⋯", most users will never find it.
- **Do not mix commands and values.** "Rename" and "Sort by date" in one panel asks the user to hold two mental models at once. One runs something, the other changes a setting they cannot see the state of.

## Accessibility

- Item labels owe 4.5:1 — the label is the content. Icons and shortcuts are supplementary and may sit lower, but not below 3:1.
- The active row must be distinguishable from idle rows without relying on color alone at a 30px row height, where a faint wash disappears in daylight.
- The destructive item carries both the danger color and its own icon, so the severity survives grayscale.
- The panel edge must reach 3:1 against the page behind it. On an overlay surface in dark mode this is easy to lose.
- Key Enter / Space / ↓: On the trigger, opens the menu and focuses the first item.
- Key ↑: On the trigger, opens the menu and focuses the last item.
- Key ↑ / ↓: Moves between items, wrapping at both ends. Disabled items are skipped.
- Key Home / End: Jumps to the first or last item.
- Key A–Z: Typeahead — jumps to the next item starting with that letter. Free with role="menu" and worth wiring up.
- Key →: Opens a submenu and focuses its first item. ← closes it and returns.
- Key Enter: Runs the item. Commands close the menu; checkable items leave it open.
- Key Esc: Closes and returns focus to the trigger.
- Key Tab: Closes the menu and moves on. A menu is never tabbed through — that is what the arrows are for.
- `aria-haspopup="menu"` on The trigger: Announces that this button opens something rather than doing something.
- `aria-expanded` on The trigger: Must track the real state. Hardcoded false is a silent, common bug.
- `role="menu"` on The panel: A contract: arrow navigation, Tab exits, commands only. Do not use it for a panel with mixed content.
- `role="menuitem"` on Command rows: menuitemcheckbox with aria-checked for toggles; menuitemradio for a single-choice group.
- `role="separator"` on Dividers: So the grouping reaches anyone who cannot see the hairline.
- `aria-label` on The panel: Names its scope: "Actions for api-gateway". Otherwise the panel is anonymous.
- Focus: Opening moves focus into the menu; closing returns it to the trigger, always. Focus is managed with roving tabindex rather than by making every item tabbable — Tab must exit the menu entirely, not walk through it.
- The trigger announces as "More actions for api-gateway, menu button, collapsed".
- Announce the item count when the menu opens: "menu, 7 items". Without it a user has to arrow to the end to learn the length.
- A checkable item announces its state: "Status, menu item checkbox, checked". If the check mark is the only signal, that state does not exist for a screen-reader user.
- Touch: Rows grow to 44px and submenus are replaced entirely — nest nothing on touch, because there is no hover and no diagonal path. On a phone, a menu with more than about six items should become a Drawer from the bottom edge, which is reachable and scrollable in a way a floating panel is not.

## Notes

- role="menu" on a panel containing inputs or links, breaking arrow navigation and the meaning of Enter.
- A trigger named "More options" repeated on every row, leaving assistive tech with dozens of identical controls.
- aria-expanded hardcoded to false, so the open state is never announced.
- Focus dropped to the body on close instead of returning to the trigger.
- Closing on every click in a checkable menu, so configuring four columns takes eight interactions.
- Destructive items in the middle of the list, directly on the pointer’s path to something safe.
- Two levels of submenu, which fails on touch and on trackpads with acceleration.
- Cap a menu at about eight items. Past that it is a list that needs search, or a panel that needs sections with headings.
- Lead every label with a verb. "Delete project" scans and sorts better than "Project deletion", and it reads correctly when announced.
- Keep the item order stable across rows and states. Users learn "Delete is at the bottom" in one session and rely on it forever.
- Disable rather than remove unavailable items, and explain why in the row. An item that vanishes moves everything below it while the pointer is in flight. A right-click menu is the exception: leave out what does not apply.
- On mobile, promote a long menu into a bottom Drawer. A floating panel near the top of a phone screen is outside the thumb zone entirely.
- Do not mount a menu until it opens. A table of two hundred rows each holding a hidden panel is two hundred popovers of layout work nobody sees.
- Compute placement on open, not on every scroll frame. Anchoring math in a scroll listener is the classic cause of jank in long tables.
- Share one menu instance across a table and re-point it at the active row. Two hundred identical panels is two hundred times the memory for one visible thing.
- Animate the panel with transform and opacity only. Animating height re-lays-out the panel and the rows visibly jump.

## Sources

- [Apple: context menus](https://developer.apple.com/design/human-interface-guidelines/context-menus)

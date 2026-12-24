# Split Button

One obvious default plus a menu of alternatives, in a single control. It exists because the fifth button in a toolbar is always the one nobody uses.

Also called: Menu Button, Dropdown Button.

## Sizes

| Size | Height | Padding | Icon | Type | Min width | Max width | Use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Small | 32px | 0 10px primary | 15px | 15px | 28px chevron | — | Table toolbars and card headers. |
| Medium | 36px | 0 14px primary | 16px | 15px | 32px chevron | — | The default. Page-level primary actions. |
| Large | 44px | 0 18px primary | 18px | 17px | 40px chevron | — | Touch-first layouts and empty-state calls to action. |
| Menu | — | — | — | — | 13rem | 20rem | Wide enough for the longest option without truncation; capped so a long label wraps instead of stretching the panel. |
| Menu row | 30px | 0 10px | — | — | — | — | 44px on coarse pointers. Two-line rows go to 44px everywhere. |

## Parts

- **Primary half** (Sized by its label): Runs the default immediately. Its label must name that specific action — "Deploy to production", not "Deploy" — because the menu underneath contains the other deploys.
- **Divider** (1px at 24% alpha): Full height, inset by 6px top and bottom on a primary control. It is the only thing telling the user there are two targets here, so it must never be decorative-only contrast.
- **Chevron half** (32px (44px on touch)): Sized by the touch target rather than by the icon. This is the narrowest target in the system that still triggers something consequential next to it.
- **Chevron** (14px, rotates 180°): Rotation on open is what confirms the click landed on the menu half rather than the action half. Without it a slow menu feels like a missed click.
- **Menu offset** (6px below, right-aligned): Aligned to the control’s right edge rather than the chevron’s, so a wide menu does not hang off the layout. Far enough down that the focus ring is not clipped.
- **Radius** (Outer corners only): Left corners on the primary, right corners on the chevron, square at the seam — exactly the button-group rule, for exactly the same reason.

## Do

- **Make the primary label name the exact default.** "Deploy" beside a menu containing three deploys tells the user nothing about what the wide half will do. "Deploy to production" removes the guess entirely.
- **Give the chevron half its own accessible name.** "More deploy options" ties the two halves together for a screen-reader user. A bare "Toggle" or an unnamed button leaves them with an unexplained control immediately after the action.
- **Promote the last-used option to the default.** If someone deploys to staging three times running, the fourth click should not need the menu. Persist the choice per user and per surface, and label the primary with whatever it now runs.
- **Keep destructive items inside the menu, marked.** A danger item in the menu is fine — it takes two deliberate actions to reach. The same item as the default is one mis-tap away.

## Don’t

- **Do not use one when there is no real default.** The control invents a winner. If four export formats are used evenly, three users out of four now click twice and the fourth exports the wrong format by accident.
- **Do not make the default destructive.** The chevron is 32px wide and flush against the primary. Every mis-aimed tap on a phone runs the default, and "Delete" is not something to run on a mis-aim.
- **Do not open the menu from the primary half.** Then it is a menu button with a decorative label, and a user who wanted the default action gets a menu they have to read. The two halves must do two different things.
- **Do not put unrelated actions in the menu.** The menu holds variants of the primary verb. "Deploy" next to "Delete branch" and "Invite teammate" is a kebab menu that has been welded onto an action for no reason.

## Accessibility

- The seam between the halves must reach 3:1 against the fill. It is the only visual signal that two targets exist, so it is a meaningful boundary under 1.4.11.
- The chevron must reach 3:1 against the fill it sits on. At 14px inside a filled button this is easy to get wrong with a low-alpha tint of the label.
- Hover must affect only the half under the pointer. A wash across both halves erases the seam at the exact moment the user is deciding which one to hit.
- Key Tab: Stops on the primary half, then on the chevron half. Two controls, two stops — never collapse them into one.
- Key Enter / Space: On the primary, runs the default. On the chevron, opens the menu and focuses its first item.
- Key ↓: On the chevron, opens the menu and moves to the first item. On the primary, does nothing.
- Key ↑ / ↓: Moves between menu items, wrapping at the ends.
- Key Esc: Closes the menu and returns focus to the chevron half — never to the body, and never to the primary.
- Key Home / End: Jumps to the first or last menu item.
- `aria-haspopup="menu"` on The chevron half: Announces that this half opens something rather than doing something.
- `aria-expanded` on The chevron half: Tracks the menu’s open state. Static "false" is a common and silent bug.
- `aria-label` on The chevron half: Must reference the primary: "More deploy options". Without it the second control is anonymous.
- `role="menu" / "menuitem"` on The panel and its rows: Only if arrow keys move focus between items. If the panel holds arbitrary interactive content, it is a Popover, not a menu.
- `aria-controls` on The chevron half: Points at the menu’s id, so assistive tech can associate the two.
- Focus: Opening the menu moves focus into it. Closing returns focus to the chevron half. Selecting an item closes the menu, runs the action, and returns focus to the chevron — from where Tab continues naturally rather than restarting at the top of the page.
- The pair announces as "Deploy to production, button" then "More deploy options, menu button, collapsed".
- When the menu opens, announce the item count: "menu, 3 items". Without it a user has to arrow to the end to learn how long the list is.
- If the default is remembered from last time, say so in the accessible name or a nearby live region — a label that silently changed between visits is disorienting.
- Touch: The chevron half must be at least 44px wide on coarse pointers, which usually means the whole control grows rather than the primary shrinking. On narrow phones, prefer a full-width primary button with a separate "More options" row underneath — a 32px chevron beside a destructive-adjacent action is the worst target in any mobile layout.

## Notes

- Labeling the primary with the family verb ("Deploy") so nobody can tell what the wide half will actually do.
- Leaving aria-expanded hardcoded to false, so assistive tech never learns the menu opened.
- Giving the chevron half no accessible name, producing an anonymous button immediately after the action.
- Making the whole control open the menu, which turns a split button into a mislabeled Menu.
- Returning focus to the body after the menu closes, dropping a keyboard user back at the top of the page.
- A 32px chevron on touch, where every miss runs the primary action.
- Cap the menu at six items. Past that the control is a toolbar overflow wearing a default, and the default is usually wrong for most of the list.
- Show the keyboard shortcut for the default in the menu row that matches it, so the user learns they never needed the control at all.
- If the primary half is disabled for a reason, put the reason in a tooltip on the wrapper. A disabled split button with no explanation is two dead targets.
- Do not animate the primary label when the remembered default changes — swap it on open, not while the pointer is over it, or the user clicks something they did not read.
- Render the menu only when open. A page with twenty split buttons in a table that each mount a hidden panel is twenty popovers of layout work nobody sees.
- Compute the menu’s placement on open, not on every scroll frame. Anchoring math in a scroll handler is the classic cause of jank in dense toolbars.
- Keep the chevron rotation on transform. Animating anything that affects layout inside a joined control makes the seam visibly shift.

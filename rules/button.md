# Button

The element users press to make something happen. Nine variants, four sizes, three shapes, and one rule: only one of them can be the most important thing on the screen.

Also called: CTA, Icon Button, FAB, Floating Action Button, Link Button.

## Sizes

| Size | Height | Padding | Radius | Icon | Gap | Type | Min width | Max width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Extra small | 28px | 0 12px | pill | 13px | 6px | 14px / 500 | 56px | — | 44px (padded) | Inside table rows, chips and dense toolbars. Never as a form’s primary action. |
| Small | 32px | 0 14px | pill | 14px | 6px | 15px / 500 | 64px | — | 44px (padded) | Card footers, panel headers, secondary toolbars, filter bars. |
| Medium | 36px | 0 16px | pill | 16px | 8px | 15px / 500 | 72px | 20rem | 44px (padded) | The default. Forms, dialogs, page headers — reach for anything else only with a reason. |
| Large | 44px | 0 24px | pill | 18px | 8px | 17px / 500 | 96px | 24rem | 44px (native) | Marketing pages, mobile primary actions, checkout. One per screen at most. |

## Parts

- **Horizontal padding** (16px (md, pill)): Twice the 8px icon–label gap. A pill’s ends are round, so it takes 2px more than the squarer shapes do at the same size: the label has to clear the curve, not just the edge.
- **Shape** (pill · rounded · rectangle): Pill is the default: a fully rounded end is the one silhouette on a page that is unmistakably pressable. Rounded takes the radius inputs use (8px at md), for a button in a row of fields; rectangle is for a button set flush into an edge.
- **Icon** (16px, 1.75 stroke): Sub-linear scaling: a 1.5× taller button gets a 1.2× larger icon. Matching the icon to the cap height rather than the line height keeps it optically aligned with the text.
- **Height** (36px = 9 × 4px): On the 4px grid, so a button aligns with an input, a select and a segmented control without any per-component nudging.
- **Hover wash** (--btn-wash, 0 → 100% in 120ms): One translucent layer over whatever the fill is, so hover is the same small step on a clear button, a filled one and a gradient. There is no shadow: these buttons are flat, and the wash is the whole of the feedback.

## Do

- **Give every view exactly one primary button.** The primary variant is the answer to "what did you bring me here to do?". Two answers is the same as none — users fall back to reading every label, which is the cost the emphasis ladder exists to avoid.
- **Label with a verb the user would say out loud.** "Delete 3 projects" tells the user what will happen and how much of it. "OK" and "Submit" force them to re-read the dialog to reconstruct the consequence.
- **Keep the width fixed while loading.** The spinner is overlaid and the label is hidden, not removed. A button that shrinks mid-click moves the target out from under the pointer and invites a second, accidental click elsewhere.
- **Put destructive actions behind a different color and a confirmation.** Red is the only place color alone is allowed to change meaning, and even then it is paired with an explicit verb. Users have learned red = irreversible; borrowing it for "clear filters" spends that trust.

## Don’t

- **Do not stack multiple primary buttons.** Every button becomes the primary button, so none of them is. This is the single most common cause of "the app feels cluttered" feedback that gets misdiagnosed as a spacing problem.
- **Do not disable a button without saying why.** A grayed-out button is a dead end: it fails contrast, it usually cannot receive focus, and it never explains itself. Keep it enabled and explain the problem on submit, or show the blocking reason next to it.
- **Do not use an icon-only button for an ambiguous action.** Icons are recognized, not read. Outside a tiny set of universals (close, search, add, more) an unlabeled glyph is a guessing game, and a tooltip does not help on touch.
- **Do not invent a height.** A 38px button next to a 36px input is not "close enough" — the misalignment is visible even to people who cannot name it, and it multiplies across every screen that copies the pattern.

## Accessibility

- Label against the button fill must reach 4.5:1. Primary is #101010 on #E5E4E3 → 15.0:1 in dark, white on #171A20 → 17.4:1 in light. Aura takes a white label at 4.7:1 on both of its stops.
- The button’s own edge against the page must reach 3:1 for the secondary and tertiary variants, or the control is invisible to low-vision users until hovered.
- Glass has no ground of its own, so it has no fixed ratio: the label sits on whatever is behind it, blurred and tinted. Check a glass button against the actual picture, at its brightest point, and switch from frosted to smoked when it fails.
- An inactive button is still pressable, so its label still clears 4.5:1. Only disabled gives contrast up.
- The focus ring must reach 3:1 against both the button and the surrounding surface — this is why the ring sits at 2px offset rather than flush.
- Disabled controls are exempt from contrast requirements, which is exactly why "disable it" is not an accessibility solution.
- Key Tab: Moves focus to the button in DOM order.
- Key Enter: Activates. On a <button type="submit"> also submits the form.
- Key Space: Activates on key-up, so the user can slide off to cancel.
- Key ↓ / Alt+↓: On a split button, opens the options menu.
- Key Esc: Closes an open split-button menu and returns focus to the trigger.
- `aria-label` on IconButton: Required. Without it the button announces as "button" and is unusable by name.
- `aria-busy="true"` on button: Set while loading so assistive tech knows the action is in flight rather than ignored.
- `aria-disabled` on button: Prefer over the disabled attribute when the button must stay focusable and explain itself.
- `aria-expanded / aria-haspopup` on Split button trigger: On the disclosure half only. The primary half stays a plain button.
- `aria-pressed` on Toggle buttons: Only for buttons that stay pressed. A button that fires and returns must not use it. The `active` prop only changes the look — the caller sets this, because only the caller knows whether the button is a toggle.
- `aria-current="page"` on Nav button: Marks the pill for the page you are on, and is also what gives it the primary look. There is no separate prop, so the look and the announcement cannot disagree.
- Focus: A 2px solid ring in --ds-focus-ring at 2px offset, applied with :focus-visible so pointer users never see it and keyboard users always do. The ring is never removed — if it clashes with a layout, the layout is wrong.
- The accessible name comes from the visible label. Do not add an aria-label that differs from it — voice-control users say what they see.
- Loading and success states expose a visually hidden "Loading" / "Done" string so the change is announced, not just drawn.
- Icons inside buttons are aria-hidden. Announcing "save icon Save changes button" is noise.
- Never nest a button inside an anchor or vice versa: the accessibility tree becomes ambiguous and activation behavior differs per browser.
- Touch: Every size renders a 44 × 44 pointer target via an ::after overlay applied on coarse pointers, so a 28px toolbar button is still thumb-safe on a tablet without inflating the desktop layout. Adjacent targets keep at least 8px of clear space.

## Notes

- Using a <div> with onClick. It is not focusable, it does not fire on Enter or Space, and it announces as nothing. If it presses, it is a <button>.
- Forgetting type="button" inside a form. The default is "submit", so an innocuous "Add row" button reloads the page.
- Removing outline on :focus instead of restyling it. This is the single most common accessibility regression in production code.
- Putting the loading spinner beside the label instead of over it. The button grows, the layout jumps, and the user clicks the wrong thing.
- Coloring a non-destructive action red because it "feels important". Red means irreversible; spending it elsewhere means users stop trusting it where it matters.
- In a right-aligned group, such as a dialog footer, order actions Cancel → Secondary → Primary. In a left-aligned group, under a form, put the primary first. Windows does it the other way around; do not copy it here. On mobile, stack them with the primary on top and full width.
- Sentence case, not Title Case. "Save changes" reads faster than "Save Changes" because lowercase word shapes are more distinctive.
- Cap a label at three words. If you need more, the button is doing a job that belongs to a heading or an inline description.
- For "Copy", swap the icon to a check for 1.5s instead of firing a toast. The feedback should appear where the user is looking.
- End a label with an ellipsis only when more input comes first ("Invite people…"). A plain confirmation, such as Delete, does not get one.
- Transition only background-color, color, box-shadow, transform and the wash’s opacity. Adding `all` forces the browser to watch every property and drops frames on hover-heavy toolbars.
- Prefer transform: scale() over changing width or padding for the pressed state — transform is composited and never triggers layout.
- In long lists, one delegated click handler on the container beats one closure per row; a 500-row table saves 500 function allocations per render.
- Icon imports must be named (`import { Save } from "lucide-react"`), never a namespace import — the latter defeats tree-shaking and adds ~600 kB.

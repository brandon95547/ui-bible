# Switch

A binary setting that saves the instant it is flipped. If it needs a Save button, it is a checkbox wearing a costume.

Also called: Toggle, On/Off, Toggle Switch.

## Sizes

| Size | Height | Padding | Gap | Min width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- |
| Small | 18px | — | 10px | 32px | 44px (row) | Dense settings tables and inline toolbar toggles. |
| Medium | 22px | — | 12px | 38px | 44px (row) | The default. Every settings list. |
| Row | 56px | 14px 20px | — | — | — | A settings row with a label and a one-line description. |

## Parts

- **Track** (38 × 22px): Roughly a 1.7:1 ratio. Narrower and the knob has nowhere to travel; wider and it stops reading as a switch and starts reading as a slider.
- **Knob** (18px, 2px inset): Always white, in both themes, with a small shadow. It is a physical object sitting in a track — that metaphor is the whole affordance.
- **Travel** (16px): Track width minus knob width minus the insets. Animated on transform so it never triggers layout.
- **Track color** (border-strong → accent): Three channels carry the state, not two: track color, knob position, and the check inside the handle. Color and position alone both have a reader they fail — see Accessibility.
- **Duration** (180ms emphasized): Long enough to read as movement, short enough that rapid toggling never queues up. A spring here would overshoot the track edge.
- **Row alignment** (Control right, 12px gap): A shared right edge across every row is what makes a settings list scannable in a single pass down the column.

## Do

- **Put the control on the right in settings lists.** The label is read first and the state is checked second. A shared right edge across every row lets the eye run down a single column to audit ten settings at once.
- **Label the setting, not the state.** "Dark mode" is a thing that is on or off. "Enable dark mode" describes the action of turning it on, which becomes nonsense once it already is on.
- **Say that changes save immediately.** One sentence at the top of a settings panel removes an entire class of support ticket from people looking for a Save button that does not exist.
- **Flip optimistically, roll back visibly.** The switch should move at 0ms because that is what makes it feel instant. If the request fails, revert it and say why — silently snapping back looks like a bug.

## Don’t

- **Do not put switches in a form with a Save button.** Two contradictory promises on one screen. Does the switch apply now, or on save? The user cannot tell, and neither can the next engineer.
- **Do not use a switch for two named alternatives.** On/off is not the same as metric/imperial. If both states have names, both names must be visible — that is a segmented control.
- **Do not use a switch for consent.** Consent is a deliberate form action that gets submitted and recorded. A switch implies a preference you can flip back and forth, which is exactly the wrong framing.
- **Do not add On/Off text beside the switch.** The track color and the knob position already say it. The label then changes meaning as you toggle, which makes the row impossible to scan.

## Accessibility

- The off track must reach 3:1 against the surface, or the control is invisible until someone hovers it.
- The on track must be distinguishable from the off track in grayscale — accent against a neutral gray is a narrower luminance gap than it looks, and deuteranopia closes it further.
- That is why the handle carries a check when on. Color is one channel and knob position is the other, and position only reads as "on" when there is a second switch nearby to compare it against — a lone switch in a settings row has nothing to be compared to. The glyph is the channel that needs neither. Material offers the same thing as thumbIcon for the same reason.
- The knob stays white in both themes. A knob that matches the surface disappears against the off track.
- Key Tab: Moves to the switch. Every switch is individually tabbable.
- Key Space: Toggles. This is the primary binding.
- Key Enter: Also toggles, because role="switch" is a button — unlike a native checkbox.
- `role="switch"` on The control: Announces as "on/off" rather than "checked/unchecked", which is the correct mental model for an instant setting.
- `aria-checked` on The control: true or false. Never "mixed" — a switch has no indeterminate state.
- `aria-labelledby` on The control: Points at the visible label. The label is not a <label> because the control is a button, not an input.
- `aria-describedby` on The control: Points at the description line.
- `aria-busy` on The control: While an optimistic update is in flight, so assistive tech knows the state is provisional.
- `aria-live="polite"` on A status region: Announces a rollback: "Could not save. Two-factor authentication is still off."
- Focus: The ring is on the switch itself, not the whole row. A ring around the entire settings row makes it ambiguous which of several stacked switches has focus.
- Announced as "Require two-factor authentication, switch, on". The word "on" is why role="switch" is worth using over a styled checkbox.
- If a toggle triggers an asynchronous save, announce the outcome. Silence after a failure means the user believes the change took effect.
- Never rely on the visual position of the knob. aria-checked is the only thing assistive tech reads.
- Touch: The switch is 38 × 22, so the row provides the 44px target. In a list, make the whole row activate the switch — but only if nothing else in the row is interactive.

## Notes

- Using a checkbox styled as a switch. role="switch" announces "on/off"; a checkbox announces "checked", which is the wrong model.
- Reverting on failure without telling the user, so the switch appears to have a mind of its own.
- Putting a switch inside a form with a Save button, making it ambiguous when anything applies.
- Adding On/Off text next to the switch, which duplicates the state and makes the row harder to scan.
- Making the knob match the theme surface, so at rest it is invisible against the off track.
- Group related switches under a heading and separate groups with a divider. Ten ungrouped switches is a wall; three groups of three is a list.
- A switch that reveals more settings should animate them in below it, not open a dialog. The user is already in the right place.
- For destructive settings — "Allow public access", "Delete after 30 days" — keep the switch but add a confirmation dialog on the way to on. Off should never need confirming.
- Do not disable a switch while saving. Freeze the value optimistically and let the user carry on; blocking the control for a 200ms request feels broken.
- Animate transform, never left or margin-left. On a settings page with twenty switches, layout-triggering toggles are visible as jank.
- Debounce the network call, not the visual state. The switch must move at 0ms; the request can wait 300ms and coalesce rapid flips.
- Persist the whole settings object in one request when several switches change quickly, rather than one request per toggle.

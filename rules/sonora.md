# Sonora Palette

Near-black surfaces three steps deep, cream text, and one cream button. Every border and every hover is white at low alpha, and the only color in the frame is whatever the artwork brings.

## Do

- **Fill the primary button with the primary fill.** The primary button is #F7F4EF with #101012 on it. It is the one thing on a screen the eye is sent to, whatever else there is a ramp for.
- **Raise with the next surface, mark state with a layer.** A menu is on a higher surface because it is a different object, over the thing it opened from. A hovered row is the same object, so it stays where it is and takes a translucent layer. Keeping the two apart is what stops a hover from looking like a popup.
- **Put a component on the level it belongs to.** E0 is page and sidebar, E1 is player bar and search field and E2 is menu and neutral button. Choose the level by what the component is, not by which gray looks right beside it.

## Don’t

- **Do not promote a color because it has a ramp.** 9 hue ramps are in the raw tokens, and 0 of 17 interface roles carry a hue. A ramp is inventory. The theme is what the roles are painted with.
- **Do not use a surface as a hover.** Lifting a row to the next level under the pointer spends a rung of a short ladder on something that lasts a second, and makes every hovered row look like the start of a menu.
- **Do not bring decorative color into the chrome.** The treatments in the collapsed section are for one button and a few badges. On a surface, a border or body text they stop being an accent, and the interface stops being this theme.

## Accessibility

- Primary text is 17.3:1 on E0, 15.5:1 on E1, 13.9:1 on E2. It clears 7:1 on every surface it is used on, so nothing has to be re-checked when a component moves up a level.
- Muted text is 7.5:1 on E0, 6.7:1 on E1, 6.1:1 on E2 — the lowest of the three that carry reading text, and the one to watch on the higher surfaces.
- Button labels against their own fills: primary 17.3:1, neutral 13.9:1.
- Borders drawn at low alpha are separators, not boundaries of a control: they sit well under 3:1 and are not asked to carry meaning. A field’s outline is the exception, and it is the strongest line on the sheet for that reason.
- Key Tab: Moves through every value on the sheet; each one is a button that copies itself.
- Key Enter / Space: Copies the focused value, or opens and closes a collapsed section.
- Key ⌘I: Inspector Mode reports the live contrast of anything on this page.
- `<details> / <summary>` on Decorative and Raw tokens: Native disclosure: announced as collapsed or expanded without any ARIA of ours, and operable before a script has run.
- `aria-label` on Each ramp step: A swatch announces as nothing. The label carries the ramp, the step and the value.
- Focus: Copyable values take a ring in their own text color, offset outward, because they sit on the theme’s surfaces rather than ours and our ring color was not chosen for them.
- Observed and Inferred are words as well as a filled and a hollow dot, so the distinction is read and survives grayscale.
- Every state on this sheet is described by what changes — a layer, a label, an outline — because "selected" announced by color alone is selected for nobody who cannot see it.
- Touch: Ramp steps in the raw section are 28px tall and are a reference, not a control surface; on a phone, copy from the role rows above, which are full-width.

## Notes

- Reaching into Raw tokens for a color a role already covers. A ramp step used directly is a value nobody can re-theme.
- Sorting surfaces by lightness and calling the result elevation. Where a component sits is a decision, and it does not always follow the grays.
- Treating an inferred row as settled. It is marked because its role is a reading rather than something measured in use; check it before relying on it.
- Near-black surfaces three steps deep, cream text, and one cream button. Every border and every hover is white at low alpha, and the only color in the frame is whatever the artwork brings.
- The page is #101012, not black, and the text is #F7F4EF, not white. Most of what makes a neutral interface look like a particular neutral interface is in those two choices.
- If a value you need is not a role, it is in Raw tokens. Give it a role before using it, so it is written once and can be changed in one place.

# Select

Four different controls that all look like a box with a chevron. Picking the wrong one is the most common form mistake there is.

Also called: Dropdown, Listbox, Picker, Native Select.

## Sizes

| Size | Height | Padding | Radius | Icon | Type | Min width | Max width | Use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Small | 32px | 0 10px | 8px | 14px | 14px | 120px | — | Table filters, toolbars, inline controls. |
| Medium | 36px | 0 12px | 8px | 15px | 16px | 160px | 32rem | The default for every form. |
| Large | 44px | 0 14px | 12px | 17px | 17px | 200px | — | Mobile and touch-first forms. |
| Popover | 256px max | 4px | 12px | — | — | — | — | About eight single-line rows before it scrolls. |
| Option row | 30px / 44px | 6px 10px | 6px | — | — | — | — | 30px for a single line, 44px when a description is present. |

## Parts

- **Trigger height** (36px): Identical to a text input, so a select and an input on the same row share a baseline. This is the whole reason the control scale is shared.
- **Chevron gutter** (36px right padding): A 16px chevron plus a 12px gutter on each side. Less than this and long option labels collide with the icon.
- **Popover offset** (6px below the trigger): Close enough to read as attached, far enough that the trigger’s focus ring is not clipped by the panel.
- **Option row** (30px, 10px padding): Denser than a form control because it is transient and scanned as a list. Two-line rows go to 44px.
- **Max height** (256px, ~8 rows): Enough to establish that the list scrolls, short enough that the popover does not cover the field it belongs to.
- **Selected marker** (Check, right aligned): A check, not just a highlight — highlight is used for the keyboard-active row, and the two states must be distinguishable.

## Do

- **Start native, upgrade only when you need to.** The native select gets keyboard, type-ahead, mobile wheel pickers and form participation for free. Every one of those is something a custom listbox has to earn back.
- **Add search once the list passes about twelve options.** Scanning is fast up to roughly ten items and slow after that. A filter input turns a linear scan into a single recognition step.
- **Keep multi-select choices visible.** Chips inside the control mean the current state is readable without opening anything, and each one is individually removable. A "3 selected" summary makes the user open the list to find out which three.
- **Match the popover width to the trigger.** The eye is already anchored to the trigger’s left edge. A popover that is wider or narrower forces a re-anchor on every open, which is a small cost paid many times.

## Don’t

- **Do not use a dropdown for three options.** A select hides two options behind a click to save about 60px. Radios show everything, are one click instead of two, and are scannable at a glance.
- **Do not put actions in a select.** A select sets a value; a menu performs an action. Choosing "Delete" from a dropdown that then stays showing "Delete" is genuinely confusing.
- **Do not clear the list while loading.** Blanking the results on every keystroke makes the control flicker and feel broken on a slow connection. Keep the previous results and dim them.
- **Do not open a listbox with 400 unfiltered rows.** A scroll list of hundreds is not a choice, it is a haystack. Past about twenty options the control must have search, and past a few hundred it must be server-side.

## Accessibility

- The trigger border must reach 3:1 against the page — it is the boundary of a control.
- The active-row highlight must be distinguishable from the selected-row check. Two rows in different states that look identical is a real usability failure, not a nitpick.
- Disabled options at 40% opacity are exempt from contrast, but they must still be visually distinct from enabled ones.
- Key Space / Enter / ↓: Opens the list from the closed trigger.
- Key ↑ / ↓: Moves the active option. Skips disabled options and group headings.
- Key Home / End: First and last option.
- Key Enter: Selects the active option, closes, and returns focus to the trigger.
- Key Esc: Closes without changing the value.
- Key Tab: Closes the list and moves on. It never traps.
- Key a–z: Type-ahead. Native selects do this for free; a custom listbox must implement it.
- Key Backspace: On a multi-select with an empty query, removes the last chip.
- `role="combobox"` on The trigger: Plus aria-expanded, aria-haspopup="listbox" and aria-controls pointing at the panel.
- `role="listbox"` on The panel: aria-multiselectable when more than one value is allowed.
- `role="option" + aria-selected` on Each row: aria-selected is the selection state, not the keyboard-active state.
- `aria-activedescendant` on The trigger or input: Points at the highlighted row id. Focus stays on the input, which is what keeps type-ahead working.
- `aria-autocomplete="list"` on A combobox input: Tells assistive tech that suggestions appear as the user types.
- `aria-live="polite"` on A result-count region: Announces "12 results" after filtering. Without it a screen-reader user has no idea the list changed.
- Focus: Focus stays on the trigger or the input for the entire interaction. Moving focus into the list breaks type-ahead and makes Escape ambiguous.
- Group headings must be presentational, not options. A screen reader that announces "Europe, option 4 of 9" when Europe is a heading is a broken experience.
- Announce the result count after filtering, debounced. Announcing on every keystroke floods the queue.
- A native select announces its value, role and position in the set automatically. That is a lot of behavior to give up.
- Touch: Option rows are 44px on coarse pointers. Native selects should be preferred on mobile wherever possible — the OS picker is faster and more familiar than any custom sheet.

## Notes

- Rebuilding a native select purely for visual consistency, then shipping something with no type-ahead and broken arrow keys.
- Making group headings selectable, so arrow keys stop on them and screen readers announce them as options.
- Closing the popover on scroll instead of repositioning it. The user scrolls slightly to see the list and it vanishes.
- Forgetting to reset the search query when the popover reopens, so the user sees a stale filtered list.
- Not announcing the result count. Sighted users see the list shrink; screen-reader users get silence.
- Sort by likelihood, not alphabetically, when there is an obvious front-runner. "United States" at the top of a country list saves far more time than strict A–Z costs.
- A dropdown near the bottom of the viewport should open upward. Flipping is table stakes; a popover that opens off-screen is a dead control.
- For a country or timezone picker, always use a combobox. Nobody scrolls to Zimbabwe.
- Set a sensible default rather than a placeholder wherever one exists. A pre-filled correct answer is faster than any picker.
- Virtualize past about 200 options. Rendering 5,000 DOM nodes into a popover blocks the main thread for hundreds of milliseconds on a mid-range device.
- Debounce async search by 300–500ms and cancel in-flight requests with an AbortController — otherwise a slow early response can overwrite a fast later one.
- Memoize the filtered list. Recomputing a filter over thousands of options on every keystroke is a common source of input lag.
- Render the popover only when open. Keeping a hidden list of 500 rows mounted costs memory and slows every parent re-render.

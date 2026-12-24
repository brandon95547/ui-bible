# Radio Button

Exactly one of a known set. Never fewer than two, rarely more than six — and the card variant for choices the user needs help making.

Also called: Radio Group, Segmented Control, Content Switcher, Option Button.

## Sizes

| Size | Height | Padding | Radius | Gap | Type | Min width | Max width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Small | 16px | — | — | 10px | 14px | — | — | 44px (row) | Dense filter panels and table toolbars. |
| Medium | 18px | — | — | 10px | 14px | — | — | 44px (row) | The default in every form. |
| With description | 18px | — | — | 10px | 14px / 13px | — | 60ch | — | When an option needs a sentence of explanation. |
| Card | auto | 14px | 12px | — | — | 200px | — | — | Plans, billing intervals, anything with a real trade-off. |
| Segmented | 32px | 2px track | 8px / 6px | — | — | — | — | — | 2–5 short labels where space is tight and the change is instant. |

## Parts

- **Legend** (15px / 500, 10px above): A real <legend>. It gives the group a name and is read before each option, so "Automatic" becomes "Deployment, Automatic".
- **Dot size** (18px outer, 8px inner): The selected state is a 5px border rather than a nested circle, so there is no extra element to keep aligned and no sub-pixel seam between ring and fill.
- **Shape** (Fully round): Round means "one of these". This is the strongest shape convention in forms and it should never be broken for visual consistency.
- **Option spacing** (10px between rows): Tight enough that the options read as one group. The gap to the next group is 32px — more than 3× — so the boundary is unambiguous.
- **Tab behavior** (One stop for the group): Only the selected radio is tabbable; arrow keys move within. Native gives you this automatically as long as the options share a name.

## Do

- **Always pre-select a sensible default.** A radio cannot be deselected, so an empty group forces a decision before the user knows the consequences. Pick the safest or most common option and let them change it.
- **Use cards when the options need explaining.** A plan picker is not a form field, it is a decision. Cards give room for the price, the limits and a recommendation badge, and they make the whole option a target.
- **Order by magnitude or by convention.** Smallest to largest, cheapest to most expensive, safest to riskiest. An arbitrary order forces the user to read all of them before they can compare any two.
- **Give every group a real legend.** Without it the options have no context. A screen reader announces "Automatic, radio button, 1 of 2" and the user has no idea what is automatic.

## Don’t

- **Do not use a radio group with one option.** It cannot be deselected, so it is not a choice. If it is an opt-in, it is a checkbox; if it is information, it is text.
- **Do not use radios for more than about six options.** Past six the group dominates the form, scanning gets slow, and the vertical space would be better spent on a select with search.
- **Do not put destructive choices in a segmented control.** A segment applies instantly with no confirmation. A mis-click on "Delete everything" is unrecoverable, and segments are small targets close together.
- **Do not omit the shared name attribute.** Without a shared name the browser treats each radio as its own group. Exclusivity stops working, arrow keys stop working, and both bugs are invisible in a visual review.

## Accessibility

- The unselected border must reach 3:1 against the surface. It is the only thing indicating the control exists.
- The selected ring must be distinguishable from the unselected border by more than color — ours changes from a 1px border to a 5px ring, which survives grayscale.
- A selected RadioCard uses a border, a tint and the dot together. Any one alone is too subtle at a glance.
- Key Tab: Enters the group at the selected option, or the first if none is selected. One stop for the whole group.
- Key ↑ / ←: Moves to the previous option and selects it. Wraps to the end.
- Key ↓ / →: Moves to the next option and selects it. Wraps to the start.
- Key Space: Selects the focused option if it is not already selected.
- Key Tab (again): Leaves the group entirely. It does not step through the remaining options.
- `name` on Every input in the group: The shared name is what creates the group. Without it, nothing else works.
- `<fieldset> + <legend>` on The group: Provides the group name. The legend is announced before every option.
- `role="radiogroup"` on A custom implementation: Only needed when not using native inputs — for example a segmented control built from buttons.
- `aria-checked` on Custom radios: Native inputs handle this. A segmented control built from buttons must set it explicitly.
- `aria-describedby` on The input: Points at the per-option description.
- `tabindex` on A roving implementation: 0 on the selected option, −1 on the rest. Native does this for you.
- Focus: The ring sits on the dot for standard radios and around the whole card for RadioCards, because on a card the entire surface is the target.
- Announced as "Automatic, radio button, selected, 1 of 3". The position in the set comes from the shared name.
- Selecting a radio with arrow keys changes the value immediately. If that triggers an expensive action, use Space-to-confirm semantics instead — or reconsider radios.
- A segmented control built from buttons must announce as a radiogroup, or it reads as three unrelated buttons.
- Touch: The clickable row is at least 44px on coarse pointers. RadioCards are naturally larger and are the better mobile pattern when the choice matters.

## Notes

- Forgetting the shared name, which silently breaks exclusivity and arrow-key navigation.
- Using a div with a click handler, which loses arrow keys, group semantics and form submission.
- Making a radio deselectable "for convenience". It breaks the mental model — if a value can be absent, that is a checkbox or an explicit "None" option.
- Putting a radio group inside a checkbox-styled container, so the shape says "many" and the behavior says "one".
- Selecting on arrow key while also firing a network request, so arrowing through five options fires five requests.
- If you catch yourself adding a seventh radio, switch to a select. The threshold is about scanning cost, not screen space.
- For pricing, put the recommended option in the middle and badge it. Users anchor on the middle option, and the badge makes an implicit recommendation explicit.
- An "Other" radio that reveals a text field should reveal it inline, directly beneath, and focus it automatically on selection.
- When a radio changes something expensive — a plan, a region, a data source — do not apply it on selection. Selection sets intent; a Save button applies it.
- Radio groups are cheap. The only real cost is re-rendering the whole group on every change — memoize the option rows if the group is large or the descriptions are complex.
- RadioCards with images should lazy-load them; a plan picker with four screenshots is otherwise four blocking requests above the fold.
- A segmented control animating its active pill should animate transform, not left or width, or it drops frames on every switch.

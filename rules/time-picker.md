# Time Picker

Discrete time entry. A stepped list beats a clock face on every device that has a keyboard — and most of the ones that do not.

Also called: Clock Picker, Duration Input.

## Sizes

| Size | Height | Padding | Type | Min width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- |
| Small | 32px field | — | 14px | 6rem | — | In a table filter or beside a compact date field. |
| Medium | 36px field | — | 16px | 7rem | — | The default. 9rem when the format is 12-hour. |
| Large | 44px field | — | 17px | 8rem | — | Touch layouts and booking flows. |
| Slot list | max 224px | — | — | 9rem | — | About eight rows before scrolling, opened at the current value. |
| Slot | 30px | 0 8px | — | — | 44px on coarse pointers | Dense — every row is a handful of characters. |

## Parts

- **Field width** (7–9rem): Sized to the longest format — "11:45 pm" is wider than "23:45". Never full width: the field’s width is a hint about what goes in it.
- **Type** (Monospace, tabular): So a column of times aligns on the colon, and so the field does not shift as digits change.
- **List width** (9rem, matched to the field): Narrow, because every row is five to eight characters. A full-width list of times looks like a mistake.
- **Slot height** (30px (44px on touch)): Dense, because the list is scanned rather than read. Touch needs the full 44px or adjacent slots are mis-tapped.
- **Initial scroll** (Current value centered): A list that opens at 00:00 when the value is 17:30 makes the user scroll past thirty-five rows to see where they are.
- **Interval** (15 / 30 / 60 min): The design decision. Coarser is better wherever the task tolerates it — the list length is the interval divided into the range.
- **Zone note** (Under the field): A time without a zone is ambiguous the moment a second person reads it.

## Do

- **Constrain the range to what is valid.** 09:00–17:00 at thirty minutes is sixteen rows. The same picker unconstrained is forty-eight, and two thirds of them can never be chosen.
- **Open the list at the current value.** A list that starts at 00:00 when the value is 17:30 hides the user’s own selection thirty-five rows down.
- **Let the field be typed into.** "1430" is four keystrokes. Scrolling to 14:30 in a list is a scroll and a click, and the user usually already knows the time.
- **State the time zone.** A time with no zone is ambiguous the moment a second person reads it, and scheduling bugs from this assumption surface weeks later.

## Don’t

- **Do not use an analog clock face.** Two dial interactions to express what four keystrokes say. It came from phones with no keyboard and it is slow even there.
- **Do not offer every minute.** 1,440 rows is not a list. Almost every real time is round, and the few that are not can be typed.
- **Do not make the field full width.** Field width is a hint about the value. A time field stretched across a form reads as somewhere to type a sentence.
- **Do not assume the server’s time zone.** Your 09:00 window is someone else’s 04:00. If users span regions, the zone is part of the value and needs its own control.

## Accessibility

- The selected slot must be distinguishable from the hover state, or the user cannot tell what is chosen while the pointer is in the list.
- Disabled slots may use the disabled tone, and must also carry the disabled attribute so the unavailability is exposed rather than merely dimmed.
- The zone note is content and owes 4.5:1 — it is part of the value.
- Monospace times at 13px still owe 4.5:1; small tabular figures are easy to under-contrast.
- Key ↓: Opens the list and highlights the current value. Focus stays in the field.
- Key ↑ / ↓: Moves the highlight one slot, wrapping at the ends.
- Key Page Up / Page Down: Moves by an hour, which is the useful jump in a list of thirty-minute slots.
- Key Home / End: Jumps to the first or last available slot.
- Key 0–9: Types directly into the field. "1430" and "2:30 pm" must both parse.
- Key Enter: Commits the highlighted slot; Esc closes without changing anything.
- `role="combobox"` on The field: With aria-expanded and aria-activedescendant, exactly as in a Combobox. Focus never leaves the field.
- `role="listbox" / "option"` on The slot list: With aria-selected on the current value.
- `aria-label` on Each slot: The spoken form: "half past two in the afternoon" is unnecessary, but "14:30" must be announced as a time, not as digits.
- `aria-describedby` on The field: Points at the zone note and the expected format, both read before typing.
- `aria-invalid` on The field: On an unparseable value, with a message giving an example rather than a rule.
- `autocomplete` on The field: Where the platform supports it, so a saved time can be filled.
- Focus: Focus stays in the field for the whole interaction, with the highlight moved by aria-activedescendant. Choosing a slot closes the list and leaves focus in the field with the value filled, so the user can immediately correct it.
- Announce the slot count when the list opens: "16 times available".
- Announce the zone with the value on commit: "14:30, Europe/London".
- For constrained ranges, say why in the description — "Between 09:00 and 17:00" — rather than leaving the user to discover it by finding rows disabled.
- Touch: Slots go to 44px, and native input[type=time] is worth serious consideration on mobile — the platform picker is familiar and free. Set inputmode="numeric" on the field so the numeric keypad appears. A 12-hour picker on touch should show am/pm as a segmented control rather than expecting the user to type it.

## Notes

- An analog clock face, which is slower than typing on every device.
- Minute-level granularity, producing a list nobody can use.
- A list that opens at 00:00 instead of the current value.
- A read-only field, so "1430" cannot be typed.
- No time zone stated, making the value ambiguous between any two people.
- A full-width field, misrepresenting how much goes in it.
- Proportional figures, so a column of times does not align on the colon.
- Availability enforced only on submit rather than shown in the list.
- Pair the picker with a duration rather than an end time where you can. "30 minutes" is easier to choose than "15:00", and it stays correct when the start moves.
- Show the equivalent in the viewer’s zone when scheduling across regions: "14:30 BST — 09:30 your time" prevents most double-bookings.
- Default to the next sensible slot rather than empty. The next half hour, or the start of business hours, removes an interaction for most users.
- Show slot availability inline for booking flows. A grayed 14:30 with "fully booked" beside it is more useful than a hidden row.
- On mobile, consider native input[type=time] outright — familiar, accessible, and free to maintain.
- Generate the slot list once per range and interval, memoized. Rebuilding forty-eight rows on every keystroke while the user types is unnecessary work.
- Virtualize only if you have somehow ended up with a minute-level list, which is itself the problem to fix.
- Format times with a cached Intl.DateTimeFormat instance. Constructing one per row is a measurable cost in a long list.
- Keep the value as minutes since midnight rather than a Date. It sidesteps daylight-saving arithmetic entirely until a date is actually attached.

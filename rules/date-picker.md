# Date Picker

A calendar you can also type into. Ranges, presets, disabled dates — and the time-zone question you must answer before you build it.

Also called: Calendar, Date Range Picker, Datetime Picker.

## Sizes

| Size | Height | Min width | Touch | Use |
| --- | --- | --- | --- | --- |
| Compact | 28px cells | 240px | — | Inside a dense filter bar or a narrow popover. |
| Default | 32px cells | 264px | — | The default. Seven cells plus gaps and padding. |
| Touch | 44px cells | 340px | 44px | Coarse pointers. Below 44px, adjacent days are routinely mis-tapped. |
| Range panel | — | 540px | — | Two months side by side, so a span crossing a month boundary is visible whole. |
| Presets | — | 9rem | — | A column beside the calendar. Five spans cover most range choices. |

## Parts

- **Panel width** (264px): Seven 32px cells plus gaps and padding. Fixed, so paging between a 28-day and a 31-day month never resizes the panel.
- **Header** (Month + year, aria-live): The live region is what lets a keyboard user hear the month change as they page. Without it, paging is silent.
- **Day cell** (32 × 32px (44px on touch)): Square, so a 1 and a 31 are the same target. Tabular figures stop the column widths shifting between months.
- **Weekday headers** (10px, muted, two letters): Two letters is the shortest form that stays unambiguous in English. The first day of the week is a locale setting, not a constant.
- **Today** (Inset ring): A ring, not a fill. Today and the selection are different facts, and reusing the fill for both makes the choice invisible.
- **Range fill** (Subtle tint, square corners): Square between the ends and rounded at them, so the span reads as one continuous bar rather than a row of chips.
- **Row height** (Six rows always): Reserve six week-rows even when the month needs five. A panel that changes height as you page moves the button you are aiming at.

## Do

- **Let the field be typed into.** The calendar is an aid, not a gate. Anyone who already knows the date is fastest with a keyboard, and a read-only field punishes exactly them.
- **Offer presets for ranges.** Most range choices are one of about five spans. A preset answers them in a click and leaves the calendar for the genuinely custom case.
- **Name the full date on every cell.** "14" read aloud is meaningless. "14 July 2026" is the value, and it costs one template string.
- **State the time zone under the field.** "21 July" is a different instant in Auckland and Los Angeles. Saying which zone applies is the cheapest fix for a whole class of off-by-one bugs.

## Don’t

- **Do not use a calendar for a date of birth.** Paging back six hundred months is not navigation. Three fields or one typed field with a format hint is faster by an order of magnitude.
- **Do not let the panel change height between months.** A five-week month is 32px shorter than a six-week one. Paging then moves every control below it, including the one the pointer is heading for.
- **Do not mark today and the selection the same way.** Two different facts sharing one visual channel means the user cannot tell which day they picked. Today gets a ring; the selection gets the fill.
- **Do not assume the week starts on Sunday.** It starts on Monday across most of Europe and much of Asia. Getting it wrong shifts every date by a column and users misread the whole grid.

## Accessibility

- The selected day carries a fill and inverted text, so it survives grayscale.
- Today’s ring must reach 3:1 — it is a meaningful boundary, not decoration.
- Disabled days may use the disabled tone, but their unavailability must also be exposed through the disabled attribute.
- The range tint must be distinguishable from the hover wash, or a user cannot tell what is selected while the pointer is in the grid.
- Key ← / →: Moves one day. ↑ / ↓ moves one week.
- Key Page Up / Page Down: Moves one month. With Shift, one year.
- Key Home / End: Jumps to the first or last day of the week.
- Key Enter / Space: Selects the focused day and closes the panel.
- Key Esc: Closes without selecting and returns focus to the field.
- Key Tab: Moves between the paging controls and the grid. The grid itself is one stop with roving focus inside.
- `role="grid"` on The month: With role="row" and role="gridcell". This is what makes arrow-key navigation announced correctly rather than improvised.
- `aria-label` on Each day cell: The full date: "14 July 2026". A bare number tells a screen-reader user nothing.
- `aria-selected` on The chosen day: Plus both ends of a range. The days between are conveyed by the label, not by selection.
- `aria-current="date"` on Today: Distinct from selection. Both facts must be separately announced.
- `aria-live="polite"` on The month header: Announces the month as the user pages. Without it, paging is completely silent.
- `aria-disabled` on Unavailable days: With the reason available nearby — a silently unclickable day looks like a bug.
- Focus: Opening the panel moves focus to the selected day, or to today if nothing is selected. Roving tabindex means only one cell is tabbable, so Tab leaves the grid rather than walking thirty-one cells. Closing returns focus to the field with the value filled.
- The grid announces as "July 2026, grid" then "14 July 2026, gridcell".
- Announce the month on every page. This is the single most common omission and it makes the picker unusable without sight.
- For a range, announce the span once both ends are set: "17 to 24 July 2026, 8 days".
- Touch: Day cells go to 44px, which makes the panel about 340px wide — full-screen on most phones, and that is the right answer. Prefer native input[type=date] on mobile where the design allows: the platform picker is familiar, accessible and free. A two-month range panel does not fit a phone; stack the months and scroll.

## Notes

- A read-only field, forcing calendar navigation for a date the user already knows.
- Using the calendar for a date of birth, which means paging back hundreds of months.
- A panel that changes height between five-week and six-week months.
- Today and the selection sharing the fill, so the choice is invisible.
- A hardcoded Sunday week start, shifting every date by a column for most of the world.
- Bare day numbers as accessible names, announcing "14" with no month or year.
- No live region on the month header, making paging silent.
- Storing local midnight, which produces off-by-one dates for users in other zones.
- Show two months for range selection. A span crossing a month boundary is otherwise chosen half-blind.
- Highlight the range as the pointer moves between the two ends. It is the only preview of what clicking will produce.
- For availability calendars, show why a day is unavailable on hover or focus — "fully booked" beats a gray square.
- Default to something sensible rather than empty. Today, the next business day, or the start of the current month removes an interaction for most users.
- On mobile, consider native input[type=date] outright. The platform picker is familiar, accessible and costs nothing to maintain.
- Import only the date functions you use. A full date library in the entry bundle is a few hundred kilobytes for a component most users never open.
- Memoize the month grid on year and month. Recomputing thirty-one cells on every render is visible when the panel is open during typing.
- Load the picker lazily. It is a large component behind a single button and rarely needed on first paint.
- Never call Date.now() during render. It makes output non-deterministic and breaks any snapshot or server render.

# Accordion

Progressive disclosure in place — one section open or many, and the content that must never be hidden inside one.

Also called: Collapse, Disclosure, Expander, Spoiler, Show More, Details.

## Sizes

| Size | Height | Padding | Gap | Type | Max width | Use |
| --- | --- | --- | --- | --- | --- | --- |
| Small | 44px trigger | 10px 12px | — | 14px | — | Inside a card or a sidebar, where the accordion is secondary to the surrounding content. |
| Medium | 52px trigger | 14px 16px | — | 15px | — | The default. FAQ pages and settings sections. |
| Panel | — | 0 16px 16px | — | — | — | No top padding — the trigger already provides it. |
| Indent | — | — | Title left edge | — | — | The panel aligns to the title, not the container edge. |
| Measure | — | — | — | — | 40rem | About 70 characters. An accordion stretched across a wide page produces unreadable lines when opened. |

## Parts

- **Trigger height** (52px (44px small)): Comfortably above the touch minimum, because the whole row is the target and it is pressed repeatedly while scanning.
- **Chevron** (15px, leading, rotates 180°): Leading rather than trailing: it stays in one column as titles wrap, and it is already where the eye lands when scanning a list of headings.
- **Title** (15px, 500 when open): The weight change is the second signal alongside the chevron. It must not change the row height, so the font must have a real medium weight.
- **Panel indent** (Aligned to the title): The body starts at the title’s left edge, not the chevron’s. That alignment is what makes the panel read as belonging to its heading.
- **Divider** (1px between sections): Between items only, never above the first or below the last inside a bordered container — doubled lines look like a rendering fault.
- **Panel padding** (0 16px 16px): No top padding: the trigger’s own bottom padding already provides it. Adding both leaves a gap that reads as a missing element.
- **Transition** (180ms, height + opacity): Short. Anything longer than about 200ms makes an accordion feel sluggish when the user is opening several in a row.

## Do

- **Put a button inside a heading.** The heading places the section in the document outline so it can be jumped to; the button carries aria-expanded. Neither substitutes for the other.
- **Allow several sections open at once.** Single-open closes what the user was reading without being asked. Reserve it for sections that are genuinely alternatives.
- **Open any section that contains an error.** A validation failure inside a collapsed section is a submit that fails for a reason the user cannot see. Expand it and mark the heading.
- **Make the whole heading row the target.** A chevron-only target is a 15px hit area on a 52px row. Users click the title because it looks like the thing to click.

## Don’t

- **Do not hide required fields.** The user submits, the form fails, and the reason is behind a heading they never opened. This is the single most damaging use of the component.
- **Do not collapse two sentences.** A click to reveal one short paragraph costs more than showing it. The accordion is for content long enough that the heading list is worth having.
- **Do not nest accordions.** Two levels of disclosure means the user cannot tell what is hidden or how deep it goes, and the indentation eats the content width.
- **Do not animate for longer than about 200ms.** A user opening four sections in a row waits for four animations. What reads as smooth once reads as slow the fourth time.

## Accessibility

- The chevron owes 3:1 — it is the affordance, and aria-expanded alone does not help a sighted user.
- The expanded state changes both the chevron rotation and the title weight, so it does not depend on either one alone.
- Dividers owe 3:1 if they are the only thing separating sections; if each section has its own surface, they are decorative.
- A section marked as containing an error must carry a badge as well as a color.
- Key Tab: Moves to each trigger, then into an open panel’s own controls.
- Key Enter / Space: Toggles the focused section.
- Key ↑ / ↓: Optional: moves between triggers, skipping panel content. Valuable in a long FAQ, and it must not be the only way.
- Key Home / End: Optional: jumps to the first or last trigger.
- `<h2>–<h4> wrapping a button` on The trigger: The heading level must match the surrounding outline. A button that is not in a heading cannot be jumped to.
- `aria-expanded` on The trigger button: The state. It must track the real value — a hardcoded false is a silent bug.
- `aria-controls` on The trigger button: Points at the panel id, associating the two.
- `role="region"` on The panel: With aria-labelledby pointing back at the trigger. Only worth it for a handful of sections — twenty regions clutters the landmark list.
- `hidden` on A closed panel: Or display:none. A visually collapsed panel that is still in the accessibility tree is announced as available content that cannot be seen.
- Focus: Focus stays on the trigger when a section opens, so the user can continue down the list. It must never jump into the panel — that would strand a keyboard user who was only scanning headings. Closing a section that contains the focused element moves focus back to its trigger.
- Announces as "How do rollbacks work?, button, collapsed" then "expanded".
- Heading levels are how a screen-reader user navigates an accordion — they jump by heading, not by tabbing. Getting the level wrong breaks that entirely.
- A collapsed panel must be genuinely hidden. Height zero with overflow hidden leaves the content readable by assistive tech while invisible on screen.
- Touch: The whole heading row is the target, which comfortably clears 44px at the default size. Accordions work well on mobile precisely because they trade horizontal space for vertical, but keep the section count low: a phone screen showing eight collapsed headings and no content looks like a page that failed to load.

## Notes

- A clickable heading with no button inside, so aria-expanded has nowhere to live.
- Wrong heading levels, breaking the jump-by-heading navigation screen-reader users rely on.
- A collapsed panel at height zero rather than hidden, leaving invisible content in the accessibility tree.
- Required fields or validation errors hidden inside a collapsed section.
- A chevron-only click target on a full-width row.
- Single-open by default, closing the content the user was reading.
- Animations over 200ms, which compound when opening several sections.
- Nested accordions, where nobody can tell how deep the content goes.
- Write headings as questions or specific noun phrases. "Rollbacks" is scannable; "More information" is a heading that tells the user nothing about whether to open it.
- Put a count or a summary badge on the collapsed heading. "Regions (24)" gives the user a reason to open it or not.
- Open the section most people need by default. A fully collapsed page makes every user pay a click for the common case.
- Deep-link to a section with a URL fragment and open it on load. FAQ links that land on a collapsed heading are a support answer that does not answer.
- Native <details> is a perfectly good implementation. It brings the semantics, the keyboard model, and printing with sections expanded, for free.
- Animating height requires a measured pixel value — "auto" does not transition. Modern CSS has interpolate-size: allow-keywords, which removes the JavaScript entirely.
- Render panel content lazily for heavy sections, but keep the heading and its state present so the outline is complete before anything loads.
- Do not animate more than a couple of sections at once. Opening all with one control should be instant, not a cascade.
- Use content-visibility: auto on long collapsed panels to skip their layout until they are opened.

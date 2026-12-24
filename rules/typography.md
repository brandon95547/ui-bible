# Typography

Eighteen named styles, one variable family and an accent serif, four units, and a floor nothing readable goes under. Typography is ninety-five percent of an interface — everything else is arrangement.

Also called: Text, Heading, Type Scale.

## Sizes

| Size | Height | Type | Max width | Use |
| --- | --- | --- | --- | --- |
| Display | 72px | 500 weight | 18ch | Marketing hero only. 48px on a phone. Never inside the product UI. |
| Serif title | 48px | 300 weight, serif | 22ch | Sign-in title; plan names at 24px. The one accent. |
| H1 | 40px | 300 weight | 28ch | One per screen, in the page header. Light. |
| H2 | 24px | 500 weight | 40ch | Dialog titles and major sections. |
| H3 | 18px | 600 weight | 48ch | Section headings — a row of cards, a group. |
| H4 | 16px | 500 weight | 56ch | Card titles. |
| Body large | 17px | 400 weight | 68ch | Documentation and long-form reading. |
| Body | 16px | 400 weight | 68ch | Prose, and every field the user types into. |
| UI | 15px | 400 weight | 40ch | Navigation, menus, list rows, tabs. Never shrinks on a phone. |
| Body small | 14px | 400 weight | 72ch | Supporting copy: help text, table cells, tooltips. |
| Label | 15px | 500 weight | — | Button and form labels; 17 on a 44px button, 14 on a 28px one, 12 on the smallest. |
| Caption | 13px | 400 weight | 60ch | Timestamps, counts, hints. The floor — nothing readable goes under it. |
| Badge | 13px | 500 weight | — | Badges, tags, counts. Held at the floor, never 10 or 11. |

## Parts

- **Heading size** (24px · text-h2): Roughly 1.6× the body size. Steps smaller than 1.25× do not read as a different level; steps larger than 2× read as a different page.
- **Heading tracking** (−0.017em): Negative and proportional to size, which is why it is in em rather than px. Without it, a 24px heading in Inter looks loose next to 16px body text set at its natural spacing.
- **Heading → body gap** (8px): Smaller than the line height of either. Proximity binds them into one unit; a 24px gap would make the paragraph look unrelated.
- **Measure** (62ch): Set in ch so it tracks the font size. A pixel max-width silently becomes the wrong measure the moment the type scale changes.
- **Metadata** (13px, --ds-fg-muted): Two steps down and two color steps back. Both together, because size alone in a dense UI is not enough separation.

## Do

- **Set sizes in rem and leading unitless.** rem answers the browser’s own text-size setting, which a px value silently ignores — and no amount of testing at 100% zoom will ever surface it. A unitless line height multiplies against whatever size the element inherits, so one value stays correct everywhere.
- **Hold the size on small screens.** A phone is held further from the eye than a laptop, in worse light, more often one-handed. Shrinking the type there inverts the need. Responsive layout is the lever: narrow the measure, drop a column, show less — the sizes stay put.
- **Cap the measure in ch, not px.** A max-width of 68ch stays correct if the font size changes, if the user zooms, or if a locale swaps to a wider script. A pixel width silently becomes the wrong measure.
- **Bind headings to their content with proximity.** Gestalt proximity: the gap above a heading must be visibly larger than the gap below it. Equal gaps make the heading float between two blocks and belong to neither.
- **Use tabular figures for anything comparable.** Proportional digits have different widths, so a column of numbers will not align on the decimal and the digits jitter as values update. font-variant-numeric: tabular-nums fixes both.
- **Set an explicit weight on every heading style.** Variable fonts interpolate. Relying on a browser default gives you 700 in some contexts and 400 in others, and the difference is visible when two headings sit side by side. Four weights, each with one job: light for the largest sizes, regular to read, medium to click or to title, semibold for a section heading.
- **Let long words break.** Emails, links and names arrive with no spaces and spill out of any box. Set overflow-wrap on anything that shows people’s own text.
- **Match the fallback font’s size.** The fallback shows first. If it is wider, headings rewrap and the page jumps when the font arrives. Tune it with size-adjust and ascent-override.

## Don’t

- **Do not clamp() ordinary UI text.** clamp() is for display sizes, where a 72px hero genuinely cannot stay 72px at 390px. Applied to body or navigation it produces text that is 15px on the machine you designed on and 13px on the device most people read it on — a shrink nobody asked for, in the one place it hurts.
- **Do not set anything readable below 13px.** Thirteen is the floor, and it is reserved for metadata — timestamps, counts, hints. An 11px legend or a 10px badge is text the product needs the reader to have, set at a size a great many adults cannot resolve at arm’s length — near focus starts changing in the mid-forties, and it does not change back.
- **Do not set long text in uppercase.** Uppercase removes ascenders and descenders, which is what the eye uses to recognize word shapes. Reading speed drops measurably past about three words.
- **Do not use more than two weights in one block.** Weight is a hierarchy signal. Three weights in a paragraph means three levels of importance in a place where there should be one, and the eye stops trusting the signal.
- **Do not center body copy.** Centered text gives every line a different starting x-position, so the return sweep has to search for the start of each line. Acceptable for one or two lines; punishing for four.
- **Do not invent a size between steps.** A 17.5px heading is not meaningfully different from 17px, but it is one more value in the codebase, one more thing to be inconsistent about, and it will be copied.

## Accessibility

- Body text must reach 4.5:1. Text at 24px regular or 18.66px bold counts as "large" and needs only 3:1 — but do not design to the exception.
- --ds-fg-muted at 13px is the tightest pair in the system. It is verified at 4.6:1 on --ds-surface in both themes; do not use it on --ds-surface-inset without rechecking.
- Never rely on font weight alone to create contrast. A 400-weight and a 600-weight of the same color measure identically.
- Key ⌘ / Ctrl +: Browser zoom. The layout must survive 200% without horizontal scrolling.
- Key Tab: Headings are not focusable, but heading order determines screen-reader navigation order.
- `<h1> … <h6>` on Headings: Use real heading elements. Screen-reader users navigate by heading more than by any other method.
- `aria-level` on role="heading": Only when a real heading element is impossible. It almost always is possible.
- `lang` on <html> and inline spans: Drives hyphenation, quotation marks and pronunciation. A French phrase inside English copy needs its own lang.
- Focus: Text itself is not focusable, but links inside prose are. Keep the underline: color alone fails WCAG 1.4.1 for inline links inside body text.
- Do not skip heading levels. An h2 followed by an h4 tells a screen-reader user that they missed a section.
- Visual size is not semantic level. Styling a <p> to look like a heading gives sighted users a heading and everyone else nothing.
- Avoid text in images. If you must, the alt text carries the full string verbatim.
- Touch: Text must reflow at 320px CSS width and at 200% zoom without horizontal scrolling. Setting a min-width in px on a text container is the usual cause of failure.

## Notes

- Setting line-height in px. It stops scaling with the font at user zoom, so enlarged text runs into the next line.
- Setting font-size in px. It ignores the reader’s browser text-size setting entirely — the setting they changed precisely because the default was too small for them.
- Shrinking body or navigation text at a mobile breakpoint. The layout is what should respond; the type is what should not.
- Using em for font sizes. It compounds through nesting, so a list inside a list inside an aside arrives at a size nobody chose.
- Using a <p> styled to look like a heading. Sighted users get a heading; screen-reader users get a paragraph and lose the document outline.
- Letting a table cell wrap onto three lines because no max-width was set. A table is scanned in columns, and ragged row heights destroy that.
- Applying letter-spacing to small text to "make it airier". Below 13px, added tracking reduces legibility — the letters stop forming words.
- Inter’s cv02/cv03/cv04/cv11 stylistic sets disambiguate l, 1, I and the single-story a. In a product full of IDs and tokens this is a real usability gain, not a flourish.
- text-wrap: balance on headings prevents a single-word last line. Use it on headings only — it is O(n²) on long paragraphs and browsers cap it around six lines anyway.
- When a label and its value sit on one row, align them on the baseline rather than the box. Different font sizes have different box heights but share a baseline.
- If a heading needs to be smaller to fit, the container is too narrow or the heading is too long. Shrinking the type is the last resort, not the first.
- Ship one variable font per family. Four static weights of Inter is roughly 340 kB; the variable file is 48 kB for the Latin subset and covers every weight.
- Self-host with font-display: swap. A blocking webfont request from a third-party CDN is a guaranteed layout shift and a privacy liability.
- Subset aggressively. Latin plus Latin-Extended covers the overwhelming majority of Western products; Cyrillic and Greek subsets load only when the browser needs them.
- Preload only the one font file used above the fold. Preloading all of them competes with your JavaScript for bandwidth.

## Sources

- [W3C: contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- [web.dev: typography](https://web.dev/learn/css/typography)
- [web.dev: layout shift](https://web.dev/articles/optimize-cls)

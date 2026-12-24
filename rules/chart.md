# Chart

Encoding data as position, length and color — and the four chart types that honestly cover ninety percent of cases.

Also called: Graph, Plot, Sparkline, Data Visualization.

## Sizes

| Size | Height | Gap | Min width | Max width | Use |
| --- | --- | --- | --- | --- | --- |
| Sparkline | 32px | — | 60px | — | Context beside a number. No axes, no labels — shape only. |
| Card chart | 140px | — | — | — | Inside a dashboard tile. Two or three ticks per axis at most. |
| Section chart | 240px | — | — | — | The default for a chart that is the subject of its section. |
| Full analysis | 360px+ | — | — | — | A dedicated view with filters, a legend and a table alternative. |
| Bar width | — | ≥ 2px | 16px | — | Below 16px a bar stops reading as a magnitude and becomes a tick. |
| Series ceiling | — | — | — | 4 by color | Four separate cleanly for every form of CVD. Past four, identity needs a second encoding. |

## Parts

- **Title** (What is measured, in units): "Deployments per month", not "Deployments". A chart whose title omits the unit is a chart the reader has to infer.
- **Grid** (1px, --ds-border-subtle): Recessive. The grid supports the marks; a grid the same weight as the data competes with it.
- **Axis labels** (9–11px, muted, tabular): Tabular figures so the tick column does not jitter, and few enough ticks that none of them collide.
- **Line weight** (2px): Thin enough that two overlapping lines stay readable, thick enough to follow across a busy grid.
- **Endpoint** (4px dot, 2px surface ring): The ring is what keeps overlapping marks separable where two series end at the same value.
- **Bar radius** (4px on the data end only): Rounded at the value, square at the baseline. Rounding both ends detaches the bar from the axis it is measured against.
- **Stacked gap** (2px of surface): Between segments, so the boundary is a gap rather than a color change the eye has to resolve.
- **Legend** (Always for ≥ 2 series): A single series needs none — the title names it. Two or more always need one, even with direct labels.

## Do

- **Validate the palette rather than eyeballing it.** Color-vision separation is computable. Running the check on this system’s own tokens produced a hard ceiling that no amount of looking would have revealed.
- **Label directly up to four series.** A legend makes the eye leave the data to decode it. A label at the end of the line answers the question where the question is asked.
- **Start bar axes at zero.** A bar encodes magnitude by length. Truncating the axis makes a 4% difference look like a 40% one, which is the most effective way to mislead with a chart.
- **Offer the numbers as well as the picture.** A table view is the accessible alternative, the print fallback and the way anyone copies the values. It costs a toggle.

## Don’t

- **Do not use two y-axes.** The person drawing the chart chooses both scales, which means they choose where the lines cross. It can be made to show almost any relationship.
- **Do not use a pie for more than about three slices.** People compare angles badly. Anything past three slices is read more accurately as a bar chart, and a pie with a legend is two lookups per slice.
- **Do not cycle the palette past eight series.** A ninth series repeating the first color makes two different things look identical. Bucket the tail into "Other" or use small multiples.
- **Do not label every point.** A number on every mark is a table drawn as a chart. Label the first, the last, and any point the surrounding text refers to.

## Accessibility

- Every series color must reach 3:1 against the chart surface. All eight viz tokens pass on this system’s dark canvas.
- Adjacent series must separate under color-vision deficiency. Slots 1–4 reach ΔE 9.2 at worst; slots 5 and 6 collapse to 2.7 under deuteranopia and must not be relied on alone.
- Grid lines are deliberately below text contrast — they are chrome, not content, and a grid at 4.5:1 competes with the data.
- Labels and legend text use ink tokens, never the series color. Colored text at 9px rarely reaches its ratio and reads as decoration.
- Key Tab: Reaches the chart region when it is interactive, then the table toggle and any filters.
- Key ← / →: Moves between data points in an interactive chart, announcing each value.
- Key Tab: Reaches the legend when legend items toggle series visibility — they are buttons, not swatches.
- `role="img"` on A static chart: With an aria-label summarizing the shape and the endpoints. "Chart" alone conveys nothing.
- `aria-label` on The chart: State the trend, not the pixels: "Production rises from 312 to 542 between January and July".
- `<figure> / <figcaption>` on The wrapper: The caption is the title and is read by everyone.
- `A table alternative` on Beside the chart: The most useful accessibility feature a chart can have, and it also serves print, copy and export.
- `aria-hidden` on Grid lines and decorative marks: They are chrome. Announcing every tick is noise.
- Focus: A static chart is not focusable. An interactive one is a single tab stop with arrow-key traversal inside, announcing each point as it moves — never one tab stop per data point.
- The label should describe the shape and the endpoints, which is what a sighted reader takes away in one glance.
- Provide the table view. A screen-reader user reading a summary is getting your interpretation; the table gives them the data.
- Never rely on color alone for identity — direct labels, patterns or a table are what make a multi-series chart readable without it.
- Touch: Hit targets must be larger than the marks — a 4px dot needs a 24px invisible target. Tap to pin a tooltip rather than relying on hover, which does not exist. On a narrow screen, reduce the tick count rather than rotating labels: rotated axis labels are hard to read at any size.

## Notes

- Two y-axes, which lets the author choose the relationship the chart appears to show.
- A truncated baseline on a bar chart, exaggerating small differences.
- A cycled palette, so series nine and series one look identical.
- Relying on color alone past four series, where this system’s own palette collapses under deuteranopia.
- A pie chart with seven slices, which nobody can compare by angle.
- A number on every data point, which is a table drawn as a chart.
- Grid lines at data weight, competing with the marks.
- No table alternative, leaving the values unreachable.
- Write the sentence the chart is meant to support before drawing it. If you cannot, the chart has no job and probably should not exist.
- Sort bar charts by value rather than alphabetically, unless the categories have their own natural order. Sorting is most of what makes a bar chart readable.
- Put the units in the title, not on every tick. "Deployments per month" once beats "/mo" seven times.
- For time series, show the current value as a number beside the chart. People want the figure; the chart is there to say whether it is normal.
- Keep the data deterministic in documentation and tests. A chart that changes on refresh cannot be reviewed or screenshot-compared.
- Render as inline SVG under a few hundred points; move to canvas past a few thousand. The crossover is lower than most people expect.
- Downsample before rendering rather than drawing ten thousand points into six hundred pixels. Largest-triangle-three-buckets preserves the visible shape.
- Memoize scales and path strings on the data. Recomputing a path on every hover event is the usual cause of a laggy tooltip.
- Do not animate on every data update in a live chart. Transition on mount only; a chart animating every five seconds is unreadable.

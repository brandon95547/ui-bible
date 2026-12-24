# Dashboard Layouts

Six shells that cover almost every product screen. The layout is not the hard part — deciding what deserves the top-left is.

## Sizes

| Size | Height | Padding | Gap | Min width | Max width | Use |
| --- | --- | --- | --- | --- | --- | --- |
| Sidebar | — | — | — | 240px | — | Expanded. Label plus icon. |
| Sidebar, collapsed | — | — | — | 64px | — | Icon only, with a tooltip. For screens people live in. |
| Context bar | 52–56px | 0 20px | — | — | — | Title, filters, primary action. |
| Content gutter | — | 20–24px | — | — | — | Matches panel padding. |
| KPI tile | 96–112px | 16px | — | — | — | Label, value, delta, sparkline. |
| Tile grid | — | — | 12px | — | — | Three or four per row. Six is the ceiling. |
| Chart panel | 240–320px | — | — | — | — | Tall enough to read a trend, short enough to keep the tiles visible. |
| Master list | — | — | — | 20rem | 28rem | Master–detail. Below 20rem the rows truncate. |
| Kanban column | — | — | 12px | 17rem | — | Three to five columns. Eight is unreadable. |
| Settings column | — | — | — | — | 34rem | One column, same measure as a form. |

## Parts

- **Sidebar** (240px, or 64px collapsed): Persistent, so position becomes memory. It answers "where am I" as well as "where can I go", which is why a dashboard uses it rather than a top-level menu.
- **Context bar** (52–56px): What this screen is, and the controls that change what it shows — a date range, a filter, a search. Not global navigation, which lives in the sidebar.
- **Content gutter** (20–24px): Matches the panel padding inside, so a card at the edge does not look inset twice.
- **KPI grid** (3–6 tiles, 12px gap): Three to a row reads as a group; six reads as a wall. Past six, delete rather than shrink.
- **Tile** (label 12px, value 24px): The number is the largest thing and the label the smallest, so the eye lands on the value and only then learns what it measures.
- **Delta** (sign + arrow + color): Three signals, because a bare number cannot say whether it is good. Never color alone — down is good for error rate and bad for revenue.
- **Sparkline** (~32px tall): Shape, not precision. It exists to answer "is this normal?", which a single number cannot, and it needs no axes to do it.
- **Panel** (header + body): One idea per panel with a title that says what it is. A panel needing a legend to explain its own contents is two panels.
- **Row rhythm** (16px between blocks): Larger than the gap inside the tile grid, so the grid reads as one block rather than as loose tiles.

## Do

- **Put the most actionable number top-left.** The eye lands there first and attention falls off down and right. Whatever sits there is what the product is claiming matters most.
- **Give every number a comparison.** A value on its own cannot be judged. "$48.2k" means nothing; "$48.2k, up 12.4% on last week" is a fact someone can act on.
- **Keep the navigation in one place.** A persistent sidebar makes position into memory. Moving navigation between screens costs the user their map on every one.
- **Offer a density toggle.** Daily users want more on screen and will learn it; occasional users want space and labels. Both are right, so ship both rather than picking.
- **Say when the data is from.** A dashboard with no timestamp is trusted until it is silently wrong. "Updated 4m ago" is the difference between a stale number and a lie.

## Don’t

- **Do not put nine tiles in the grid.** Equal size means equal importance. Nine equally important things is the same as none, and the user has to do the prioritizing you skipped.
- **Do not make everything a chart.** A single number is a chart of one point with more ink. Use a chart when the shape over time is the information, and a number when it is not.
- **Do not auto-refresh under the cursor.** A table that reorders while someone is reaching for a row makes them click the wrong thing. Refresh on a signal they control, or hold the update while they are interacting.
- **Do not show a metric nobody acts on.** Total page views since launch is decoration. If no decision changes with the number, it is taking space from one that would.
- **Do not scatter navigation across shells.** Tabs here, a sidebar there, a menu on the third screen. Each one is defensible alone and together they mean the user has no map.

## Accessibility

- Deltas must never rely on color alone. Ours carries an arrow, a sign and a word, so red-green color blindness — around one man in twelve — does not lose the meaning.
- Sparklines and chart fills are decorative and exempt, but any line carrying meaning on its own needs 3:1 against its background.
- Compact density shrinks padding, never type. A 10px label to save four pixels of height fails contrast at a glance even when it passes a ratio check.
- Key Tab: Moves through the landmarks in order: navigation, then the bar, then the content.
- Key Skip link: Jumps past the sidebar to the content. Without it, every screen starts with the same twelve links.
- Key ↑ ↓: Moves through a master list. Selection updates the detail without leaving the list.
- Key / or ⌘K: Focuses search or opens the command palette — the fastest route on a screen this dense.
- `<nav> <main> <aside>` on The shell regions: Real landmarks, so a screen reader can jump between them. This is what makes a dense screen navigable at all.
- `aria-live="polite"` on Metrics that update: On the specific value, never the whole panel — a live region wrapping a grid re-reads all of it on every tick.
- `aria-label` on Each panel: Panels are sections. Naming them lets a screen-reader user skip to the one they want instead of hearing every tile.
- `Sparkline` on aria-hidden + text alternative: The shape means nothing read aloud. Hide it and let the value and delta carry the meaning.
- `aria-current` on The selected row in a master list: Selection drives the whole right-hand pane, so it has to be programmatically obvious which row it is.
- Focus: Selecting a row in a master–detail layout must not move focus into the detail pane — the user is working down a list and needs the arrow keys to keep working. Focus moves only when they act on the detail deliberately. Never let a background refresh steal or reset focus.
- A tile announces as "Revenue, $48.2 thousand, up 12.4 percent versus last week". The delta must be in the text, not only in the color of an arrow.
- Give every panel a heading and keep the heading levels in order. A dashboard is where heading structure most often collapses into a dozen unrelated h3s.
- Announce refreshes politely and specifically. "Revenue updated" beats re-reading the entire grid on a thirty-second interval.
- A skip link past the sidebar is not optional here — the alternative is Tabbing through the same navigation on every screen.
- Touch: These shells are desktop-first by definition. Below the tablet breakpoint the sidebar becomes a drawer, tiles go to one column, master–detail becomes list-then-page, and a kanban board becomes one column with a stage picker — not a horizontally scrolling board nobody can use one-handed.

## Notes

- Nine equally sized tiles, so nothing is primary.
- Numbers with no comparison, which cannot be judged.
- Color-only deltas, invisible to a significant share of users.
- Auto-refresh that reorders rows under the cursor.
- A different navigation pattern on every screen.
- No timestamp, so stale data is trusted until it is embarrassing.
- Charts where a single number would do, and single numbers where the trend was the point.
- A kanban board with eight columns, which nobody can hold in mind.
- Write the question each panel answers before you build it. A panel with no question is decoration, and this is the cheapest time to find that out.
- Order the tiles by how quickly someone needs the answer, not by category. Errors before revenue on an operations dashboard; the reverse on a business one.
- Make every tile a link to its own detail view. A number that raises a question and offers no way to pursue it is a dead end.
- Ship an empty state for every panel. New accounts see them all at once, and "No data yet" beats a chart of zeroes.
- One primary action per screen, in the context bar. Two competing buttons at the top of a dashboard is a decision nobody asked for.
- If the shell needs a horizontal scrollbar on a laptop, the layout has already failed — that is the width most of your users have.
- Virtualize any list past a few hundred rows. A CRM queue and an admin table both reach that quickly, and both feel broken before they look broken.
- Stagger polling across panels. Twelve panels refreshing on the same interval produces a synchronized stall every thirty seconds.
- Pause background refresh when the tab is hidden. A dashboard left open on a second monitor otherwise polls all day for nobody.
- Render tiles from cached values first and reconcile when the fetch lands. Perceived speed on this screen matters more than freshness by a second.
- Charts are the heaviest thing here. Load them below the tiles and let the numbers paint first.

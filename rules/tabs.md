# Tabs

Peer views of one object. Not a wizard, not a filter, and not navigation between unrelated destinations — those are the three things tabs are constantly misused for.

Also called: Tab List, Tab Panel, Tabbed Interface.

## Sizes

| Size | Height | Padding | Gap | Type | Min width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Small | 32px | 0 10px | 4px | 14px | — | 44px (padded) | Inside a card or a panel header. |
| Medium | 36px | 0 12px | 4px | 15px | — | 44px (padded) | Page-level sections. The default. |
| Full width | 36px | — | — | — | 96px per tab | — | Two to four tabs on mobile, distributed evenly. |
| Count badge | 18px | — | — | — | — | — | Accent on the active tab, neutral on the rest. |

## Parts

- **Tab height** (36px (md), 32px (sm)): The same as a button, so a tab row aligns with any controls sitting beside it.
- **Indicator** (2px, on the border line): The tab is pulled down 1px so the indicator overlaps the container border. That overlap is what visually joins the tab to its panel.
- **Label color** (muted → fg): Color changes, weight does not. Changing the weight reflows the whole row on every switch.
- **Gap** (4px between tabs): Tight, because the tabs are one group. The padding inside each tab does the separating.
- **Count badge** (18px, neutral or accent): Accent on the active tab, neutral elsewhere. A count on every tab in bright accent is a row of competing signals.
- **Panel gap** (20px below the tabs): Enough that the panel is clearly separate content, close enough that it is clearly the tab’s content.

## Do

- **Keep the subject constant across tabs.** All of these are views of one project. The moment a tab shows a different object, the user loses the thread and the pattern stops being tabs.
- **Put the tab in the URL.** A tab is a view worth linking to. Without a URL, a user cannot share "the logs tab" and the browser back button skips the whole page instead of the tab.
- **Change color, not weight.** A bold active label is wider than a regular one, so every switch reflows the row and neighboring tabs move under the cursor.
- **Order by frequency, and never reorder.** Users navigate by position after the first few visits. A tab row that reorders itself based on state destroys that muscle memory completely.

## Don’t

- **Do not use tabs for a sequence.** Tabs imply free movement between peers. A checkout with Cart, Shipping and Payment tabs lets the user jump to Payment before entering an address.
- **Do not scroll a tab row.** Tabs off-screen are tabs nobody knows exist. Horizontal scroll inside a vertically scrolling page is also a constant gesture conflict on touch.
- **Do not nest tab rows.** Two levels of tabs makes it impossible to tell which row owns the content. If you need a second level, the first level is really navigation.
- **Do not hide critical actions in a tab.** Anything behind a tab is invisible until the user goes looking. A "Danger zone" tab means the delete action is discovered by accident, or not at all.

## Accessibility

- The inactive label must reach 4.5:1 — it is real text, not decoration, and it is the most commonly failed part of a tab row.
- The 2px indicator must reach 3:1 against the container. It is the only visual carrier of which tab is active.
- Never rely on the indicator alone. The active label also changes color, so the state survives grayscale.
- Key Tab: Enters the tablist at the active tab. One stop for the whole row.
- Key ← / →: Moves between tabs and activates them. Skips disabled tabs and wraps at the ends.
- Key Home / End: First and last tab.
- Key Tab (again): Moves into the panel, not to the next tab.
- Key Enter / Space: Activates in manual-activation mode. Not needed with automatic activation.
- `role="tablist" + aria-label` on The container: Names the group. Two tab rows on a page need two distinct labels.
- `role="tab" + aria-selected` on Each tab: Exactly one tab has aria-selected="true" at a time.
- `aria-controls` on Each tab: Points at its panel id, so the relationship is explicit.
- `role="tabpanel" + aria-labelledby` on Each panel: Points back at its tab, giving the panel a name.
- `tabindex` on The tabs: 0 on the active tab, −1 on the rest. This is what makes the row one tab stop.
- `tabindex={0}` on The panel: So a panel with no focusable content can still be reached and scrolled by keyboard.
- Focus: Automatic activation — arrowing selects — is correct when panels are cheap to render. If switching triggers a network request, use manual activation so arrowing moves focus and Enter commits.
- Announced as "Logs, tab, 2 of 5, selected". The position comes from the tablist, which is why a row of plain buttons is not equivalent.
- Do not render inactive panels. Keeping them in the DOM means their content is reachable by screen reader and by Ctrl+F when it should not be.
- A tab with a count badge should include it in the accessible name: "Logs, 12 items" rather than "Logs 12".
- Touch: Tabs are padded to a 44px target on coarse pointers. Full-width tabs are the better mobile pattern for two to four options; more than that belongs in a select or a drawer.

## Notes

- Using buttons instead of a real tablist, which costs one tab stop per tab and loses the "2 of 5" announcement.
- Changing the label weight on the active tab, which reflows the entire row on every switch.
- Keeping inactive panels in the DOM, so hidden content is found by Ctrl+F and read by screen readers.
- No URL for the active tab, so a tab cannot be shared and the back button skips the whole page.
- Nesting tab rows, making it impossible to tell which row owns the content below.
- Two to seven tabs. Below two it is not a choice; above seven the row stops being scannable and the labels start truncating.
- Lazy-load heavy panels but prefetch the adjacent ones on hover. Switching should feel instant even when the panel is a chart.
- A count badge should only appear when the count is actionable. "Logs 4,281" is noise; "Security 2" is a call to action.
- If a tab is empty for a given object, keep it visible and show an empty state. Removing tabs conditionally makes the row a different shape on every record.
- Render only the active panel. Mounting all of them multiplies the initial render cost and puts hidden content into Ctrl+F and the accessibility tree.
- Preserve scroll position per tab. Returning to a tab and finding it scrolled to the top is a small, repeated frustration.
- For panels with expensive charts, keep the data cached but unmount the DOM. Re-fetching on every switch is the more common and more visible mistake.
- Do not animate the panel transition. A crossfade delays content the user has explicitly asked for.

# Progress Indicator

Determinate whenever you can compute a percentage. A real number turns waiting into progress; a spinner just says "still here".

Also called: Spinner, Loader, Progress Bar, Meter, Activity Indicator, Loading.

## Sizes

| Size | Height | Radius | Max width | Use |
| --- | --- | --- | --- | --- |
| Extra small | 2px | full | 100% | Pinned to the top edge of a table, card or page during a refresh. |
| Small | 4px | full | 480px | Inline within a list row or a compact card. |
| Medium | 6px | full | 480px | Standalone, with a label and a percentage. |
| Ring | 28–48px | — | — | Compact circular. Inside buttons, avatars, or a stat tile. |
| Spinner | 14 / 16 / 20 / 24px | — | — | Indeterminate only. Match the icon size of its context. |
| Meter | 6px | — | 320px | A state such as storage or quota, not a running process. |

## Parts

- **Track height** (2 / 4 / 6px): xs at the top edge of a container, sm inline, md as a standalone indicator. Anything thicker starts reading as a chart.
- **Track color** (--ds-layer-active): An alpha layer, so the same track works on a card, a dialog, or a colored banner.
- **Fill transition** (width, 420ms standard): Long enough that a jump from 20% to 80% reads as movement rather than a teleport. Width is a layout property, but on a 4px bar the cost is negligible.
- **Percentage** (12px, tabular): Tabular figures so the number does not shift the label as it counts up.
- **Concrete detail** (Below the bar): "128 MB of 200 MB" is more useful than "64%". Give both — the percentage for the glance, the units for the judgment.
- **Radius** (Fully rounded): Both the track and the fill. A square fill inside a rounded track leaves a visible notch at low percentages.

## Do

- **Give a concrete unit as well as a percentage.** "64%" is abstract. "128 MB of 200 MB, about 40 seconds remaining" lets the user decide whether to wait or go and do something else.
- **Delay the indicator by about 200ms.** Most requests finish faster than that. Showing a spinner immediately means a flash on every fast response, which reads as instability rather than speed.
- **Let the bar finish before it disappears.** A bar that vanishes at 80% because the request returned leaves the user unsure whether it completed. Animate to 100%, hold briefly, then remove.
- **Use a meter for a state, a bar for a process.** Storage at 72% is not loading. role="meter" tells assistive tech it is a measurement, not something that will finish on its own.
- **Offer Cancel, and Pause where canceling loses progress.** Say what will be lost. When a job stalls, say why: a frozen bar gets reloaded, and the work with it.

## Don’t

- **Do not fake the percentage.** A bar that sprints to 90% and stalls makes a promise and breaks it. Users learn to distrust every progress bar in the product after one experience of this.
- **Do not use a spinner for a measurable job.** If you know the byte count, show it. A spinner for a two-minute upload tells the user nothing except that the page has not crashed.
- **Do not block the page for a long job.** Past about ten seconds people switch tabs. A modal progress bar means they come back to a stale page instead of a finished one.
- **Do not report 0% for indeterminate progress.** aria-valuenow="0" tells a screen-reader user that nothing has happened. Omitting it entirely says "running, duration unknown", which is the truth.

## Accessibility

- The fill must reach 3:1 against the track — it is a meaningful graphic under WCAG 1.4.11.
- The track itself does not need to meet contrast against the page, but if it is invisible the user cannot see how much is left.
- Never signal completion with color alone. Pair the green fill with a check, the word "Complete", or 100%.
- Key Tab: Progress indicators are not focusable. Any cancel button next to one is.
- Key Esc: Should cancel a cancellable operation, if a cancel affordance exists.
- `role="progressbar"` on The track: For a process that will finish.
- `role="meter"` on A usage bar: For a measurement that is simply true right now.
- `aria-valuenow` on Determinate only: Omit entirely when indeterminate. Never send 0 as a stand-in.
- `aria-valuemin / -valuemax` on The track: 0 and 100 unless you are reporting raw units.
- `aria-label / aria-labelledby` on The track: Name what is progressing: "Uploading build artifacts", not "Progress".
- `aria-live="polite"` on A status region: Announce milestones — 25, 50, 75, 100 — not every percent.
- `aria-busy` on The affected region: On the container being loaded, so assistive tech knows its contents are provisional.
- Focus: Progress never takes focus. If focus was inside a region that is now loading, leave it there — moving it to a spinner strands the user when the spinner disappears.
- Announce milestones, not every update. A live region firing on every percent is unusable.
- Say what is progressing. "Progress, 64%" is far less useful than "Uploading build artifacts, 64%".
- On completion, announce the outcome rather than 100%: "Upload complete, 200 MB".
- Touch: Progress bars are not interactive, so touch targets do not apply — but any cancel control beside one must still be 44px, and it must not be so close that a mis-tap cancels a long job.

## Notes

- Reporting aria-valuenow="0" for indeterminate progress, which announces as "0 percent" — the opposite of the intended meaning.
- Showing a spinner instantly, so every fast request produces a flash that reads as a glitch.
- Removing the bar the moment the request resolves, leaving the user unsure whether it finished.
- Announcing every percentage change in a live region, which floods the screen-reader queue.
- Using role="progressbar" for a storage meter, so assistive tech tells the user their disk usage is "loading".
- For multi-file uploads, show one bar for the batch and a count underneath. Twelve individual bars is a progress wall nobody reads.
- If the operation can be canceled, put the cancel button next to the bar, not in a menu. Users look for it exactly where they are already looking.
- When progress genuinely stalls, say so. "Waiting for the build server" after fifteen seconds of no movement is far better than a bar that has simply stopped.
- Reserve the space for the bar before it appears, or its arrival shifts everything below it and the user loses their place.
- Do not update the bar more than about twenty times a second. Throttle progress events — a fast upload can otherwise fire hundreds of state updates per second.
- Animate transform for indeterminate sweeps and width only for determinate fills. On a 4px bar the layout cost of width is negligible; on anything larger, use transform: scaleX.
- A page with many simultaneous spinners is many simultaneous animations. Use one indeterminate bar at the top of the region instead.

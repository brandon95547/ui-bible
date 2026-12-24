# Timeline

Ordered events on an axis — activity feeds, audit trails, release histories and step progress.

Also called: Activity Feed, Event Log, History, Stepper, Step Indicator.

## Sizes

| Size | Height | Padding | Radius | Icon | Gap | Max width | Use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Marker | 23px | — | — | 13px | — | — | Odd-numbered, so a 1px connector lands on its exact center. |
| Compact | — | — | — | — | 12px between events | — | Long feeds and audit logs, where density beats breathing room. |
| Default | — | — | — | — | 20px between events | — | The default. Enough separation to read events as distinct. |
| Gutter | — | — | — | — | 12px | — | Marker to text. Fixed regardless of what the marker contains. |
| Detail panel | — | 8px 10px | 8px | — | — | — | Inside the event block, never as a second column. |
| Measure | — | — | — | — | — | 40rem | About 70 characters. A timeline stretched wide leaves the markers marooned from the text. |

## Parts

- **Marker** (23px, 13px icon): Odd-numbered so the 1px connector lands exactly on its center. At 24px the line sits half a pixel off and looks bent.
- **Connector** (1px, behind the marker): Drawn behind so it never crosses the marker’s fill. It stops at the last event — a line running past the end implies more to come.
- **Gutter** (12px marker to text): Fixed regardless of marker content, so an icon row and an avatar row share one text edge.
- **Event gap** (20px (12px compact)): Enough that events read as separate; tight enough that the connector still reads as continuous rather than as a series of dashes.
- **Title** (15px, --ds-fg): Past tense and specific: "Rolled back to 4019", not "Rollback". The timeline is a record of what happened.
- **Metadata** (Actor · time): Who and when, in that order — the actor is what people scan for in an audit trail.
- **Detail panel** (Inset surface under the title): Optional. Inside the event block, so the explanation stays attached to the event rather than becoming a second column.

## Do

- **Use an ordered list.** The order is the information. An ol announces "list, 12 items" and preserves the sequence; a stack of divs conveys neither.
- **Stop the connector at the last event.** A line continuing past the final marker says there is more below. That is a factual claim, and if it is false the user keeps scrolling.
- **Give both relative and absolute times.** "4 minutes ago" is what the user wants at a glance; the absolute time is what they need when comparing against a log or a screenshot.
- **Put the outcome in the marker.** A failed event should be visible while scanning, before any text is read. The marker is the only element with a consistent position for that.

## Don’t

- **Do not draw the connector past the end.** It claims there are more events below. The user scrolls, finds nothing, and trusts the component slightly less next time.
- **Do not alternate sides.** The zig-zag layout doubles the eye’s travel, breaks completely below about 600px, and makes the reading order ambiguous for assistive tech.
- **Do not leave the order ambiguous.** Relative timestamps alone do not say which way the list runs. A user reading a rollback before the failure that caused it draws the wrong conclusion.
- **Do not use one for three unrelated items.** The connector claims a sequence. Between three things that merely happen to be listed together, that claim is simply wrong.

## Accessibility

- Marker tones must not rely on color alone. Each carries its own icon — a tick, a warning triangle — so the outcome survives grayscale.
- The connector is decorative when the ordered list already conveys sequence, and may sit at subtle contrast.
- Timestamps are content and owe 4.5:1, even though they read as secondary.
- In a stepper, the completed and future states must differ by fill as well as color.
- Key Tab: Reaches only genuinely interactive events. A read-only timeline has no tab stops at all.
- Key Enter: Opens an event that links to a detail view.
- Key Tab: Reaches a "Load more" control at the end of a paginated feed.
- `<ol> / <li>` on The timeline: The order is the information. An ordered list conveys both sequence and count.
- `<time datetime>` on Each timestamp: Machine-readable, and it lets assistive tech and translation tools handle the value properly.
- `aria-hidden` on Markers and connectors: Decoration. The outcome must also be in the text, or a color-only marker conveys nothing.
- `aria-current="step"` on The active step in a stepper: The only way "you are here" reaches a screen-reader user.
- `aria-live="polite"` on A live feed: Announces new events as they arrive. Throttle it — a busy feed will otherwise talk continuously.
- Focus: A read-only timeline has no focus stops. When events are links, focus order follows the visual order, which is why alternating sides is a problem — the DOM order and the visual order cannot both be right.
- Each event should read as one phrase: "Deployed 4021 to production, Ada Lovelace, 14:28".
- State the sort order once at the top: "Newest first". Otherwise the sequence is guessable but not knowable.
- For a live feed, throttle announcements. A deployment log announcing every line is unusable.
- Touch: Timelines work well on mobile precisely because they are a single column — the layout that fails there is the alternating one. Keep the gutter narrow, let detail panels wrap, and make whole events tappable rather than putting small targets inside them.

## Notes

- A connector running past the last event, claiming more below.
- Alternating sides, which breaks on mobile and makes the reading order ambiguous.
- Relative timestamps only, so the order and the exact moment are both unknowable.
- Divs instead of an ordered list, conveying neither sequence nor count.
- Color-only markers, so the outcome disappears in grayscale.
- An even-numbered marker size, leaving the connector visibly off-center.
- Detail as a second column, breaking the single axis the timeline is built on.
- A live feed announcing every event to screen readers with no throttle.
- Group long feeds by day with a sticky header. A hundred undifferentiated events is a wall; "Today", "Yesterday" turns it into chapters.
- Collapse runs of identical events — "12 health checks passed" beats twelve identical rows and makes the exceptions visible.
- Write titles in the past tense with the object named. "Deployed 4021 to production" is a record; "Deploy" is a button label in the wrong place.
- For live feeds, insert new events with no animation at the top and leave the scroll position alone. Auto-scrolling a feed the user is reading is the fastest way to lose them.
- Link each event to its own detail view rather than expanding in place. Expansion moves everything below the event the user just clicked.
- Paginate or virtualize past a few hundred events. Audit trails grow without limit and a naive render eventually locks the page.
- Format timestamps with a shared Intl formatter rather than constructing one per row.
- Update relative times on an interval, not on every render — one tick per minute is enough and avoids re-rendering the whole feed on unrelated state changes.
- Draw the connector with a pseudo-element rather than an extra node. In a thousand-event feed that is a thousand elements saved.

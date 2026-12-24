# Link

Inline navigation. Underlines, visited state, external indicators, and never the words "click here".

Also called: Anchor, Hyperlink, Text Link.

## Sizes

| Size | Height | Icon | Gap | Type | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- |
| Inline | Line height | — | — | Inherits | — | Inside prose. Always underlined — color alone is not a signal. |
| Standalone | 20px | — | — | 13–15px | 44px with padding | On its own line, usually with a trailing arrow. Underline appears on hover. |
| Quiet | Line height | — | — | 13px | — | Dense metadata rows, where accent color on every value would be noise. |
| External icon | — | 12px | 4px | — | — | Sized to the surrounding text so it does not disturb the line. |
| Touch target | — | — | — | — | 44px | Standalone links get padding. Inline links inside prose cannot, which is why link-dense paragraphs are hard on a phone. |

## Parts

- **Color** (--ds-accent-text): The text-certified accent step, not the fill. The fill color is tuned for a white foreground and fails as text on the page surface.
- **Underline** (1px, 3px offset): Offset far enough to clear descenders on g, y and p. A flush underline strikes through them and makes the word harder to read, not easier to see.
- **Underline color** (Accent border, → text on hover): Slightly lighter at rest so the underline supports the word rather than competing with it, and darkening on hover confirms the target.
- **Hit area** (The text box): An inline link is as tall as its line. That is why link-dense paragraphs are hard on touch, and why standalone links get padding.
- **Focus ring** (2px, offset 2px): Offset so the ring does not sit on the underline. A wrapped link gets a ring per line fragment, which is correct and worth expecting.
- **External marker** (12px icon + hidden text): The icon is aria-hidden and paired with "(opens in a new tab)". An icon alone is announced as nothing at all.
- **Visited** (Dimmed accent): Worth having in documentation and search results, where "have I read this?" is a real question. Pointless in an app, where every link is visited.

## Do

- **Underline inline links.** Color alone fails for anyone who cannot distinguish it, and almost no accent reaches 3:1 against body text. The underline survives grayscale and low vision.
- **Name the destination in the text.** Screen-reader users list every link on a page. "Read more" three times is three identical entries with no way to tell them apart.
- **Announce a new tab, do not just draw it.** The icon is aria-hidden and conveys nothing. Visually hidden text is what tells a screen-reader user the context is about to change.
- **Always pair target="_blank" with rel.** Without noopener, the opened page gets a handle on yours through window.opener. noreferrer also stops the referrer leaking.

## Don’t

- **Do not use a div or a button to navigate.** It loses middle-click, ⌘-click, "copy link address", browser history and the status bar — and it is invisible to assistive tech.
- **Do not open new tabs by default.** It takes the back button away from the user. They can open a new tab themselves; they cannot easily undo one you opened for them.
- **Do not remove the underline from inline links.** Color alone fails 1.4.1 unless it also reaches 3:1 against the surrounding text, which almost no palette does. In a dense paragraph the links become invisible.
- **Do not style a link as a primary button unless it is the primary action.** A page of link-buttons has no hierarchy, and users cannot tell which one is the recommendation. Inline and standalone links exist for a reason.

## Accessibility

- Link text owes 4.5:1 against the page like any other text.
- If the link is not underlined, it must reach 3:1 against the surrounding text as well as 4.5:1 against the background. Almost no palette manages both — which is why the underline is the rule.
- The underline itself owes 3:1: it is the thing carrying the signal.
- Hover must change more than the cursor. A color or decoration change confirms the target for anyone not watching the pointer.
- Key Tab: Moves to the link. Any element with an href is focusable for free.
- Key Enter: Follows the link. Space does not — that is the difference from a button, and it is why the element choice matters.
- Key ⌘ / Ctrl + Enter: Opens in a new tab. Only works on a real anchor with an href.
- Key Middle-click: Opens in a new tab. Also only works on a real anchor.
- `href` on The anchor: Without it the element is not focusable and not announced as a link. href="#" with a click handler is the same bug in a different shape.
- `rel="noopener noreferrer"` on target="_blank" links: Not optional. Without noopener the opened page can reach back through window.opener.
- `aria-label` on A link whose text is not self-describing: Last resort. Rewriting the visible text is better for everyone, including the people who can see it.
- `aria-current="page"` on The link to the current view: In navigation, this is what says "you are here".
- `download` on A file link: Plus the file type and size in the visible text, so nobody clicks blind on a 40 MB download.
- Focus: The focus ring is offset so it does not sit on the underline. A link wrapping across lines gets a ring per fragment — that is correct behavior and should not be "fixed" with a box-decoration hack that clips it.
- Users routinely list every link on a page. Each one must make sense on its own, which is what 2.4.9 is asking for.
- Announce a new tab in the link text via visually hidden content. An icon is aria-hidden and conveys nothing.
- For a download, put the type and size in the visible text: "deployment-log.txt (284 KB)" tells everyone what they are about to get.
- Touch: Inline links inside prose cannot be padded without breaking the line rhythm, which makes a link-dense paragraph genuinely hard to tap. Prefer fewer, longer link phrases over many short ones. Standalone links should be padded to 44px, and adjacent links need at least 8px between them so a thumb cannot hit both.

## Notes

- A div or button used to navigate, losing every browser affordance.
- Removing the underline from inline links, failing 1.4.1 in most palettes.
- target="_blank" without rel="noopener noreferrer".
- "Click here" and "read more", which are indistinguishable in a link list.
- Opening new tabs by default, taking the back button away.
- An external icon with no announcement, conveying nothing to a screen reader.
- An anchor with no href for a "disabled" link, which is still announced as a link.
- A flush underline that strikes through descenders.
- Keep link text to a meaningful phrase rather than a whole sentence. A three-line link is a large blue block that is hard to read and awkward to tap.
- Do not link the same phrase to two different destinations on one page. It reads as a duplicate in a link list and as a mistake to everyone else.
- For file downloads, put the type and size in the visible text. Nobody wants to discover a 40 MB PDF after tapping on a phone.
- Visited styling belongs in documentation, search results and long reference content. In an application it is noise, because everything is visited within a week.
- In a router, keep the real href and let ⌘-click and middle-click fall through to the browser. That is three lines of guard and it removes a whole class of complaint.
- Prefetch on hover or on viewport entry for likely destinations, with a short delay so a pointer crossing the page does not fetch everything.
- Do not attach a listener per link. One delegated handler on the container scales to a page of hundreds.
- Use native anchors so the browser can apply its own optimizations — speculative loading rules only work on real links.
- Avoid animating text-decoration; it forces a repaint of the text run. Transition the decoration color instead.

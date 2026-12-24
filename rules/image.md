# Image

Aspect-ratio boxes, srcset, lazy loading, placeholders, and alt text that earns the space it takes up.

Also called: Picture, Figure, Thumbnail.

## Sizes

| Size | Height | Radius | Min width | Max width | Use |
| --- | --- | --- | --- | --- | --- |
| Thumbnail | 40–64px | 8px | — | — | In a list row or a table cell. Square, so a mixed set of source ratios stays aligned. |
| Card media | 16:9 or 4:3 | 12px top corners | — | — | Full-bleed to the card edge, with the radius only on the corners it touches. |
| Inline content | — | 12px | — | 40rem | Matched to the prose measure so it does not break the reading column. |
| Full-bleed | — | 0 | 100% | — | A hero or a section break, edge to edge with no radius. |
| Ratios | 16:9, 4:3, 1:1, 3:4 | — | — | — | A small set, used consistently. Arbitrary ratios make a grid impossible to align. |

## Parts

- **Ratio box** (aspect-ratio on the wrapper): Held before anything loads. This one property removes most of the layout shift a page suffers.
- **Object fit** (cover or contain): Never absent. Without it, any image whose intrinsic ratio differs from its box is squashed rather than cropped.
- **Background** (--ds-surface-inset): Visible while loading, behind a transparent PNG, and around a contained image. A transparent box shows the page through the gaps.
- **Radius** (12px, clipped): On the wrapper with overflow hidden, so the image is clipped rather than relying on the image having its own rounded corners.
- **Loading state** (Skeleton at the same ratio): Occupying the exact final dimensions, so the transition to the loaded image moves nothing.
- **Failure state** (Icon + one line): Explicit, at the same size. The browser’s broken-image icon looks like the product is broken rather than the asset.
- **Caption** (12px, 8px below): A figcaption sibling. Overlaying it on the image makes contrast dependent on the picture, which changes every time the asset does.

## Do

- **Always reserve the aspect ratio.** It is the single largest source of layout shift on most pages, and layout shift is why people tap the wrong thing.
- **Write alt text about meaning, not appearance.** A screenshot of an error is "the deployment failed with a health-check timeout", not "screenshot of a dialog box". The second describes pixels; the first conveys the point.
- **Set object-fit explicitly.** Cover for photography, contain for diagrams. Without either, any image whose ratio differs from its box is squashed.
- **Handle failure explicitly.** The browser’s broken-image icon looks like the product is broken. A labeled placeholder at the same size says the asset is missing and nothing else went wrong.
- **Choose pictures that carry information.** The real people, place, product and work. People study those and skip decoration, so stock filler costs bytes and buys nothing.

## Don’t

- **Do not omit alt entirely.** A missing alt makes some screen readers read the filename. An empty alt="" is a deliberate statement that the image is decorative — the two are not the same.
- **Do not lazy-load above the fold.** The hero image is usually the largest contentful paint. Deferring it makes the page measurably slower at the only moment the user is watching.
- **Do not put text on an image without a scrim.** Contrast against a photograph cannot be asserted, and the asset will be swapped for a brighter one eventually.
- **Do not ship one file for every screen.** A 2400px hero sent to a 375px phone is several megabytes of bandwidth thrown away, on the connection least able to afford it.

## Accessibility

- Text over an image needs a scrim. Contrast against a photograph is not assertable and changes with every asset swap.
- An image that carries meaning through color alone — a red status diagram — needs that meaning in the alt text too.
- A white product photo on a white surface needs a border, or the boundaries of the image are invisible.
- Avoid images of text entirely. They cannot be resized, translated or read out, which is exactly what 1.4.5 is about.
- Key Tab: Nothing — an image is not interactive unless it is inside a link or a button.
- Key Enter: Opens a zoomable image in a lightbox, when the wrapper is a real button.
- Key Esc: Closes the lightbox and returns focus to the thumbnail.
- `alt` on Every image: Required. Describes what the image conveys, not what it depicts.
- `alt=""` on Decorative images: A deliberate empty string. It removes the image from the accessibility tree; a missing alt does not.
- `<figure> / <figcaption>` on Captioned images: The caption is content everyone reads. It does not replace alt text, and it should not repeat it.
- `role="img"` on A CSS or SVG image: With aria-label, when the picture is content rather than background.
- `aria-describedby` on A complex diagram: Pointing at a longer description in the page. Alt text is one sentence; an architecture diagram needs more.
- Focus: An image is never focusable on its own. When it opens a lightbox, the wrapper is a real button carrying the accessible name and the focus ring — never a click handler on the img element.
- Do not begin alt text with "image of" or "picture of". The role is already announced.
- A decorative image with alt="" is skipped entirely, which is the correct outcome. A missing alt attribute is announced, often as the filename.
- For a complex diagram, provide a full description in the page and point at it with aria-describedby. Everyone benefits from that description, not only screen-reader users.
- Touch: Serve responsive sources — a 2400px hero on a 375px screen is several megabytes wasted on the connection least able to afford it. Pinch-to-zoom must never be disabled; images of dense content are exactly why people zoom. A zoomable image needs a 44px trigger, and the lightbox needs an obvious close control rather than relying on a swipe.

## Notes

- No width, height or aspect-ratio, causing layout shift when the image loads.
- A missing alt attribute rather than an explicit alt="" for decoration.
- Alt text describing appearance instead of meaning.
- No object-fit, squashing every image whose ratio differs from its box.
- Lazy-loading the hero, delaying the largest contentful paint.
- One file for every screen, wasting megabytes on mobile.
- Text over an unscrimmed photograph.
- No error state, so a failed asset shows the browser’s broken-image icon.
- Standardize on three or four aspect ratios and use them consistently. Arbitrary ratios make a grid impossible to align without cropping every asset by hand.
- Use a blurred low-quality placeholder for hero images. It gives the eye something at the right shape and color while the full file arrives.
- Prefer SVG for diagrams, logos and anything with text in it. It scales, it recolors with the theme, and it stays sharp at every density.
- Serve AVIF with a WebP and JPEG fallback. The savings are large and the fallback chain is a few lines of markup.
- For user-uploaded images, crop and resize on the client before upload. It cuts the bandwidth and removes the entire class of "why is my photo sideways" bugs.
- The hero image is almost always the largest contentful paint. Preload it, set fetchPriority="high", and never lazy-load it.
- Lazy-load everything below the fold. The native loading attribute is enough — an IntersectionObserver implementation adds JavaScript for no gain.
- Set decoding="async" so image decoding does not block the main thread during scroll.
- Size sources to the layout, not to the original file. A 2400px asset displayed at 640px is 90% wasted bytes on every visit.
- Cap srcset density at 2x. The visual difference above that is negligible and the file size is not.

## Sources

- [Nielsen Norman: photos as content](https://www.nngroup.com/articles/photos-as-web-content/)

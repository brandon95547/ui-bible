# QR Code

Size, quiet zone, error correction level — and always printing the destination as text beside it.

Also called: 2D Barcode, Scan Code.

## Sizes

| Size | Height | Gap | Min width | Max width | Use |
| --- | --- | --- | --- | --- | --- |
| Minimum | 96px | — | — | — | About 4px per module for a 21-module symbol. Below this, scanning becomes unreliable. |
| Default | 128px | — | — | — | Comfortable on a laptop screen at a normal viewing distance. |
| Feature | 192px+ | — | — | — | A dedicated pairing or hand-off screen where the code is the subject. |
| Print | — | — | 2cm | — | The physical minimum for a phone camera at arm’s length. Larger for anything scanned from further away. |
| Quiet zone | — | 4 modules | — | — | Non-negotiable. It scales with the module size, not with the pixel size. |
| Logo | — | — | — | 20% of the symbol | With a white gap around it, and error correction raised to H. |

## Parts

- **Module** (≥ 4px on screen): The smallest square. Below about four device pixels a phone camera cannot resolve them reliably, which is what sets the minimum overall size.
- **Quiet zone** (4 modules, every side): Part of the specification, not padding. It is what lets a scanner find the symbol’s edges, and cropping it is invisible in review.
- **Finder patterns** (7 × 7, three corners): How the scanner establishes orientation. They must never be covered, restyled or rounded away.
- **Field** (White, in every theme): The code keeps its own surface. It is a machine target on your page, not a surface that should follow the theme.
- **Error correction** (M by default, H with a logo): Level M tolerates about 15% damage; H tolerates 30% and makes the symbol denser. Only raise it when something covers the center.
- **Logo area** (≤ 20% of the center): With a white gap around it. Past 20% even level H stops recovering reliably.
- **The URL** (Selectable text beside it): The only route for anyone who cannot scan. Without it the code is a dead end for a screen-reader user or a laptop with no camera.

## Do

- **Keep the full quiet zone.** Four modules on every side is what lets a scanner find the symbol. Cropping it is the most common cause of a code that will not read, and the code still looks fine.
- **Print the destination as text.** A code is unreadable to a human. The URL beside it is the only route for anyone without a camera, and it costs one line.
- **Keep the white field in dark mode.** The code is a machine target, not a surface. Most scanners assume dark on light, and inverting fails on a meaningful share of devices.
- **Raise correction only when you cover the center.** Level H tolerates 30% damage and makes the symbol denser. It is the price of a logo, not a default to reach for.

## Don’t

- **Do not crop the quiet zone.** It is part of the specification. Removing it to make the code sit tighter in a layout is the most common way a working code stops working.
- **Do not invert for dark mode.** Most scanners expect dark modules on a light field. An inverted code fails silently on a large fraction of phones, and the user blames their camera.
- **Do not tint the modules.** The contrast between module and field is what makes it readable. A brand-colored code trades a real function for a decorative one.
- **Do not show one to a phone user.** Nobody scans a code with the device displaying it. On a small viewport the same value should be a link or a copy button.

## Accessibility

- Module to field contrast must be as close to maximum as possible. This is a machine-vision requirement, and it is stricter than any WCAG ratio.
- The code keeps a white field in dark mode. Contrast against the page is the container’s problem, not the code’s.
- The URL beside it is content and owes 4.5:1.
- In forced-colors mode the code must be exempt — a QR rendered in system colors is not scannable.
- Key Tab: Reaches the copy and download controls beside the code. The code itself is not focusable.
- Key Enter: Copies the destination, which is what a keyboard user actually needs from this component.
- `role="img"` on The SVG: With aria-label naming the destination: "QR code linking to acme.dev/d/9fJk2Lm". "QR code" alone is useless.
- `Visible text` on Beside the code: The most important accessibility feature here. A code with no readable destination is a dead end.
- `aria-describedby` on The code: Pointing at expiry or instructions, so the constraints are announced with it.
- `aria-live="polite"` on A refreshing code: Announce regeneration: "Code refreshed". A silently changing code is disorienting.
- Focus: The code is not interactive and never focusable. The copy and download controls beside it are, and they are what make the component usable without a camera.
- Announce the destination, not the format: "QR code linking to acme.dev/d/9fJk2Lm".
- The readable URL is the real accessibility feature. Everything else is a convenience for people who can point a camera at a screen.
- If the code expires, say so in text as well as visually — a code that stopped working with no explanation is unexplainable.
- Touch: On a phone, do not show the code at all — nobody scans a screen with the device rendering it. Detect the viewport and offer a link or a copy button instead. If the code must appear for a hand-off to a second device, keep it at least 128px so the other camera can resolve the modules.

## Notes

- Cropping the quiet zone, which breaks scanning while looking correct.
- Inverting for dark mode, which fails on a large share of scanners.
- Tinting the modules, trading a real function for decoration.
- A logo larger than 20% of the symbol, past what even level H can recover.
- No readable URL, leaving anyone without a camera with a dead end.
- Showing a code on a phone, where nobody can scan it.
- aria-label of "QR code" with no destination.
- Encoding a very long URL, producing a symbol too dense to scan at the size shown.
- Keep the encoded URL short. Every extra character adds modules, and a denser symbol is harder to scan at the same physical size — use a short link, not the canonical one.
- Show an expiry when the code is a session or a pairing token, and refresh it before it lapses rather than after.
- Offer a download for print, and export SVG rather than PNG so it stays sharp at any physical size.
- Test on real hardware, at arm’s length, in poor light. A code that scans in a design review at 20cm may fail on a wall at two meters.
- For Wi-Fi credentials, use the WIFI: URI scheme rather than a URL — the phone joins the network directly instead of opening a browser.
- Generate the SVG on the client and cache it by value. Fetching a code from a rendering service is a network round trip for something computable locally.
- Prefer SVG over canvas: it scales, it prints sharply, and it is smaller than a PNG at any useful size.
- Only regenerate when the value changes. A code that re-renders on every parent update flickers at exactly the moment someone is aiming a camera at it.
- Do not animate a QR code. Any motion during a scan is a failed scan.

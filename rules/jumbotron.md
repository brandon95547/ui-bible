# Jumbotron

The full-width opening statement of a page: one heading, one sentence, one action, and nothing else competing.

Also called: Hero, Hero Banner, Splash, Page Header.

## Sizes

| Size | Height | Gap | Type | Max width | Use |
| --- | --- | --- | --- | --- | --- |
| Compact | 32px padding | — | h2 heading | — | Empty states and section openers inside an application. |
| Default | 48px padding | — | h1 heading | — | The top of a landing page or a feature announcement. |
| Full-bleed | 64px+ padding, 80% of the screen at most | — | h1 heading | — | A dedicated landing page. The next section must still show below it, or people think the page ends there. |
| Heading measure | — | — | — | 20ch | Much shorter than body copy. Large type wraps badly at any wider measure. |
| Body measure | — | — | — | 55ch | One sentence. Two is usually one too many. |
| Actions | 44px | 12px | — | — | Large buttons. One primary, one tertiary. |

## Parts

- **Vertical padding** (48px (32px compact)): The space is the emphasis. A hero with card-level padding reads as a card, and the reader treats it as one item among several.
- **Eyebrow** (Badge or overline): Optional, and it must earn its line. "New in 2026.3" is context; "Introducing" is a word that says nothing.
- **Heading** (clamp(2rem, 5vw, 3.5rem)): Fluid, so it never wraps awkwardly between breakpoints. Leading tightens to about 1.06 and tracking goes negative — large type needs both.
- **Heading measure** (~20 characters): Much shorter than body copy. A 48px headline across 1440px is unreadable exactly where readability matters most.
- **Body** (17px, ~55 characters): One sentence. It expands the heading rather than repeating it, and it is the first thing to cut when the section feels crowded.
- **Actions** (One primary, one tertiary): Large size, 12px apart. Two primary buttons is two primaries, which is none.
- **Media scrim** (Gradient over the image): Contrast against an arbitrary photograph cannot be asserted. The scrim is what makes the headline survive an image swap.

## Do

- **Say what it is, not that it is new.** "Deploy to twenty-four regions in one command" tells a visitor what they get. "Introducing our new platform" tells them nothing they can act on.
- **Cap the heading measure.** Large type needs a much shorter line than body copy. Twenty characters is where a 48px headline stays comfortably readable.
- **Scrim any background image.** Contrast against an arbitrary photograph cannot be asserted, and the image will be swapped for a brighter one eventually.
- **Use a real heading element.** It is the top of the document outline. An h1 styled as a div means a screen-reader user landing on the page has nothing to jump to.

## Don’t

- **Do not put two primary buttons in one.** Two primaries is no primary. The user has to decide which decision to make before making it, and most decide neither.
- **Do not write three paragraphs.** Anything past one sentence is not being read at this size. Everything else belongs in the section below.
- **Do not use one as an app screen header.** A user already inside the product does not need to be sold. A hero there is 200px of vertical space taken from the thing they came for.
- **Do not let text sit on an unscrimmed image.** The contrast is whatever the photograph happens to be, and it will change the first time someone swaps the asset.

## Accessibility

- Text over any image or gradient needs a scrim. Contrast against an arbitrary photograph is not something you can assert or test once.
- The eyebrow badge is content and owes 4.5:1, not the lower bar decoration gets.
- Large text may use 3:1 under AA, but a headline is the thing you most want read — hold it to 4.5:1 anyway.
- An ambient background gradient must not reduce the heading below its ratio at any viewport width, including the ones where it lands differently.
- Key Tab: Reaches the primary action first. It is first in the DOM as well as visually.
- Key Tab: Then the secondary action. Decorative media is never focusable.
- `<h1>` on The heading: One per page, and it belongs here. A hero heading styled as a div leaves the page with nothing to jump to.
- `aria-hidden` on Decorative gradients and background media: They carry no information and must not be announced.
- `alt` on A meaningful hero image: If the image carries information the text does not, it needs alt text. If it is decoration, alt="".
- `<section>` on The container: With aria-labelledby pointing at the heading, so the region has a name in the landmark list.
- Focus: The primary action is the first focusable element on the page after any skip link. Nothing decorative — no gradient, no background video — is ever in the tab order.
- The heading is the first thing announced after the landmark. It has to work as a standalone sentence, because that is how it will be heard.
- The eyebrow is read before the heading. Keep it short, or every visitor hears "Introducing, comma, new in twenty twenty-six point three" before the message.
- Background media must be aria-hidden. A decorative video announced as an unlabeled region is pure noise at the top of the page.
- Touch: Vertical padding halves on a phone — 48px becomes 24px, or the hero consumes the entire first screen and the content below is invisible. Actions stack full-width with the primary on top. Fluid heading sizing with clamp() is what stops a headline wrapping into five lines at 375px.

## Notes

- Two primary buttons, so neither reads as the recommendation.
- A heading measure as wide as the container, making large type hard to read.
- Text on an unscrimmed image, with contrast dependent on the asset.
- A styled div instead of an h1, leaving the page with no outline entry.
- Three paragraphs nobody reads at hero scale.
- Full desktop padding on mobile, so the hero fills the entire first screen.
- A hero on an application screen, spending 200px on selling something the user already bought.
- Body-copy leading and tracking on a 48px headline, which looks loose and unfinished.
- Write the heading before designing anything. If it cannot be said in twenty words, the problem is the message, not the layout.
- Cut the body sentence first when the section feels crowded. The heading and the action do almost all of the work.
- Use text-wrap: balance on the heading. It costs one line of CSS and prevents the single orphaned word that makes a hero look unfinished.
- Test the heading at 375px early. A headline that wraps into five lines on a phone is the most common hero failure, and it is invisible on a desktop.
- For an empty state, keep the same anatomy at a smaller scale — the user needs exactly the same three things.
- The hero image is the largest contentful paint on most landing pages. Preload it, size it correctly, and never lazy-load it.
- Serve modern formats with a fallback, and give the image an explicit aspect ratio so the heading does not shift when it loads.
- Background video is rarely worth its cost: several megabytes, no autoplay on low-power mode, and a decode that competes with the text render. A poster image is usually better.
- Fluid type with clamp() removes the layout shift that breakpoint-based font sizes cause at the moment of resize.

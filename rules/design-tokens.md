# Design Tokens

Three tiers, one direction of reference. Every color, size, radius, shadow and duration in this Bible resolves to a token — and every token resolves to a reason.

## Parts

- **Primitive naming** (--p-{family}-{step}): Numeric steps, never names like "light" or "dark" — those stop making sense the moment the ramp is extended or the theme flips.
- **Semantic naming** (--ds-{role}[-{modifier}]): Role first: accent, danger, surface, fg. Modifiers are a closed set: -hover, -active, -subtle, -border, -text, -fg.
- **Theme scoping** ([data-theme="light"]): Applied on an element, not only on :root, so a light island can live inside a dark app — which is how the previews in this Bible work.
- **Tailwind binding** (@theme inline): `inline` keeps the var() reference in the generated utility instead of resolving it at build time. Without it, runtime theming silently stops working.
- **Component tier** (--c-{component}-{prop}): Optional and rare. Its purpose is to let one component deviate in a way that is visible and greppable, rather than by adding a magic class.

## Do

- **Name by role, not by appearance.** --ds-danger survives a rebrand from red to orange. --ds-red becomes a lie the day the brand changes, and then someone adds --ds-red-but-actually-orange.
- **Let the theme choose a different ramp step.** Light and dark are not inverses. #7C6CFF passes 4.5:1 on near-black and fails on white; the light theme uses the 600 step instead. The token name stays identical, so no component knows or cares.
- **Use alpha for interaction layers.** A hover state defined as an alpha white composes correctly over a card, a table row, a menu item and a colored banner. A hover state defined as a solid gray works on exactly one of those.
- **Keep the modifier vocabulary closed.** Six suffixes cover every state we have ever needed: -hover, -active, -subtle, -border, -text, -fg. A closed vocabulary means you can guess a token name correctly without looking it up.

## Don’t

- **Do not reference a primitive from a component.** It bypasses the theme layer entirely. The component will look correct in whichever theme you developed it in and subtly wrong in the other, and the bug will be invisible in code review.
- **Do not create a token for a single usage.** A token is a shared decision. One with a single call site is just a variable with extra ceremony, and it inflates the surface area everyone else has to learn.
- **Do not encode numbers into semantic names.** --ds-gray-4 tells you nothing about when to use it, so people pick by eye and the meaning drifts. Numbers belong in tier 1, where they describe position in a ramp and nothing more.
- **Do not resolve theme variables at build time.** Tailwind’s @theme without `inline` bakes the value into the utility. Runtime theming stops working and nothing errors — the light-mode toggle just silently does nothing.

## Accessibility

- Every foreground/background token pair we ship is verified at 4.5:1 for body text and 3:1 for large text and UI boundaries, in both themes.
- The -text suffix exists precisely for this: --ds-danger-text is the variant certified to sit on --ds-danger-subtle. Using --ds-danger there would fail.
- Contrast is a property of a *pair*, not of a color. A token audit that checks colors in isolation proves nothing.
- Turn on Inspector Mode and hover any text in this app — it computes the live ratio against the composited background, including alpha layers.
- Key ⌘I: Toggles Inspector Mode, which reports the tokens behind any element.
- Key ⌘K: Opens the command palette to jump between token pages.
- `color-scheme` on :root and each theme block: Tells the browser to render native scrollbars, form controls and the caret in the matching scheme. Forgetting it gives you white scrollbars in dark mode.
- `prefers-reduced-motion` on Motion tokens: Durations collapse to ~1ms rather than being removed, so transitionend still fires and state machines do not stall.
- `forced-colors` on All tokens: In Windows High Contrast Mode the OS overrides color entirely. Never rely on a token alone to convey state — pair it with an icon, a border or text.
- Focus: One focus token, --ds-focus-ring, used by every component with no exceptions. Users learn what focus looks like exactly once, and a single change fixes it everywhere.
- Tokens are invisible to assistive tech, which is the point: they must never be the only carrier of meaning.
- Any state expressed with a color token also needs a text or icon equivalent — status badges pair a tone with a dot and a word.
- Touch: Spacing tokens are the mechanism for hit-area compliance. The 44px minimum is enforced in the component layer using the same 4px scale, not by ad-hoc padding.

## Notes

- Defining a token in the dark theme and forgetting the light theme. Nothing errors — the value resolves to an empty string and the element renders transparent.
- Using --ds-danger for text on --ds-danger-subtle. That pair is not certified; --ds-danger-text is.
- Building a "spacing token" per component (--c-card-gap, --c-panel-gap, --c-list-gap) that all equal 16px. That is not a system, it is an indirection tax.
- Forgetting color-scheme, then wondering why native scrollbars, date pickers and autofill backgrounds are white in dark mode.
- Write a lint rule that fails any --p-* reference outside the token file. It takes twenty minutes and it is the single highest-leverage thing you can do for a design system.
- When adding a semantic token, add it to every theme in the same commit. A token that exists in one theme resolves to an empty string in the other and silently renders as transparent.
- Alpha values compose; solid values do not. If you are unsure which to pick, ask whether the token will ever sit on more than one background.
- Keep the total count small enough to memorize. Around 80 semantic tokens is the point where people stop guessing correctly and start opening the file.
- CSS custom properties are resolved at computed-value time and inherit. A variable defined on :root and used in 10,000 elements costs essentially nothing to read.
- Changing a variable on :root does invalidate style for the whole subtree. That is fine for a theme switch; it is not fine to animate a variable on every frame.
- Prefer @theme inline for anything theme-swappable and plain @theme for values that genuinely never change — the latter produces slightly smaller CSS.
- Do not put a var() inside a keyframe you expect to change mid-animation; Chrome and Safari snapshot custom properties at animation start.

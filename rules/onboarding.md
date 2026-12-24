# Onboarding & Permissions

People learn a product by using it. Get them to the first real result, and ask for things only when they need them.

Also called: Welcome Tour, First Run.

## When to ask for what

| You want | Ask | Say |
| --- | --- | --- |
| Camera, microphone or location | When they press the button that needs it | What it is for, in one sentence, before the browser asks |
| Notifications | After something happens that they would want to hear about again | Exactly what they will get, and how often |
| A rating or review | After a few finished tasks, never in the middle of one | Nothing more than the question. Wait at least a week or two before asking again |
| Profile details | When a feature uses them | What it changes |
| Payment | After the price and what it buys are on screen | The amount, how often, and how to cancel |

## The first visit

| Moment | Do this |
| --- | --- |
| Welcome | One or two points at most, and one button. |
| Setup | Start with good defaults. Ask only what the first task needs, and leave the rest for later. |
| First task | Let them do the real thing, with a sample if they have nothing of their own yet. |
| Tips | Beside the thing they describe, one at a time, gone after one use. |
| Several steps | Say how many, or how long: Step 2 of 4, about 2 minutes. |
| Afterward | Keep the tour and tips where people can find them again. |

## Do

- **Make every step skippable.** Someone who has used something similar wants to begin. Once skipped, it never returns on its own.
- **Keep working after a no.** Leave the feature in place, explain what is missing, and say how to turn it on later.

## Don’t

- **Do not open with a five-slide tour.** It explains things people have not seen yet, so nothing sticks. Most close it.
- **Do not ask for access when the page loads.** Without a reason the answer is no, and browsers make a no hard to undo.
- **Do not label your own button Allow.** It copies the system’s button and misleads. Use Continue, then let the browser ask.

## Accessibility

- A dimmed page behind a tip is still content. Keep the described control at full contrast.
- Key Esc: Skips the tip or the tour.
- `aria-current="step"` on The current step: With the count in words.
- Focus: Moves to each tip and returns to the page when it closes.
- A tip beside a control needs that control’s name in its text.
- Touch: Skip is a full-size target, not small gray text in a corner.

## Sources

- [Apple: onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding)
- [Apple: privacy](https://developer.apple.com/design/human-interface-guidelines/privacy)
- [Apple: ratings and reviews](https://developer.apple.com/design/human-interface-guidelines/ratings-and-reviews)
- [Fluent: onboarding](https://fluent2.microsoft.design/onboarding)

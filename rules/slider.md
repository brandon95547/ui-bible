# Slider

A value on a continuum, for when the approximate position matters more than the exact figure. If the number matters, pair it with a field.

Also called: Range, Scrubber, Track.

## Sizes

| Size | Height | Icon | Gap | Type | Min width | Max width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Small | 4px track | 16px thumb | — | — | — | — | 44px hit area | Inline beside an icon — volume, zoom, opacity. |
| Medium | 6px track | 20px thumb | — | — | — | — | 44px hit area | The default. A labeled form field. |
| Track length | — | — | — | — | 10rem | 24rem | — | Below 10rem precision collapses; above 24rem the thumb travels further than the eye wants to follow. |
| Ticks | — | — | Meaningful stops only | 13px | — | — | — | Minimum, maximum, and any position with a name. |
| Paired field | — | — | — | — | 5rem | — | — | A Number Input beside the track for values that must be exact. |

## Parts

- **Track** (6px (4px small)): Thin enough to read as a scale rather than a progress bar, thick enough to be a visible target on its own.
- **Filled portion** (Accent, from the minimum): Shows how far along the range the value sits. It is the difference between "a dot on a line" and "60 out of 100" at a glance.
- **Thumb** (20px (16px small)): A white disc with an accent ring, in both themes. It has to read as a physical object sitting on the track — that metaphor is the whole affordance.
- **Hit area** (44px tall, invisible): The interactive area is far taller than the 6px track. Without it, grabbing the thumb is a test of accuracy rather than an interaction.
- **Focus ring** (3px halo on the thumb): On the thumb, not the track. The thumb is what moves, so it is what has to be visibly focused.
- **Ticks** (Meaningful stops only): The minimum, the maximum and any position that has a name. Labeling every step turns the control into a ruler.
- **Readout** (Above right, tabular): Tabular figures so the number does not shift as it changes. Above the track, where it does not compete with the tick labels.

## Do

- **Build on input[type=range].** It brings the full keyboard model, the value semantics, forced-colors support and platform gestures for free. A div-based slider reimplements all of that and gets some of it wrong.
- **Pair it with a field when the number matters.** Dragging to exactly 47 on a 200px track is genuinely hard. The pair gives the user the rough gesture and the exact value without choosing between them.
- **Give the value units in aria-valuetext.** "70" read aloud is ambiguous. "70 percent" is the value. The native aria-valuenow carries the number; valuetext carries the meaning.
- **Make the hit area far taller than the track.** A 6px target is a test of accuracy. A 44px invisible band around it makes the control feel forgiving without changing how it looks.

## Don’t

- **Do not use one for a value that must be exact.** The user cannot tell they landed on 4,237 instead of 4,200, and there is nothing on screen that would let them check.
- **Do not animate the thumb position.** The thumb must sit under the pointer. Any transition on its position makes dragging feel like the control is lagging behind the finger.
- **Do not hide the value entirely.** Without a readout or a labeled effect, the user is guessing. A slider with no feedback is a control that cannot be used deliberately.
- **Do not label every step.** Twenty tick labels on a 240px track overlap into noise and make the control look like measuring equipment rather than something to adjust.

## Accessibility

- The filled track must reach 3:1 against the unfilled track — the boundary between them is the value.
- The thumb must reach 3:1 against both the track and the page background, which is why it is a white disc with a colored ring rather than a solid fill.
- Tick labels are content and owe 4.5:1.
- A disabled slider still has to show its value — gray it down, but do not make the position unreadable.
- Key ← / ↓: Decreases by one step. → / ↑ increases.
- Key Page Up / Page Down: Moves by a larger increment, conventionally ten steps.
- Key Home / End: Jumps to the minimum or maximum.
- Key Tab: Reaches the slider. A range slider has two thumbs and therefore two stops.
- Key Shift + arrows: Optional fine adjustment on a coarse step. Worth adding when the step is large.
- `role="slider"` on The control: Implicit on input[type=range], which is the reason to build on it.
- `aria-valuenow / valuemin / valuemax` on The control: Native and automatic. A div-based slider has to maintain all three by hand, and they drift.
- `aria-valuetext` on The control: The value with its units: "70 percent", "30 days". Without it the number is announced with no meaning attached.
- `aria-label` on The control: Or a real label element. An unlabeled slider announces as "slider, 70" with no indication of what it controls.
- `aria-orientation` on A vertical slider: Changes which arrow keys are announced as increasing.
- Focus: The focus ring is on the thumb, because the thumb is what moves. It must be visible at both ends of the track, which means the halo cannot be clipped by the container — the slider needs vertical padding of its own.
- Announce as "Sample rate, slider, 70 percent". The label and the valuetext together are the whole announcement.
- Do not announce every intermediate value during a drag. The native control throttles this correctly; a custom one usually does not.
- For a two-thumb range, name each end: "Minimum price" and "Maximum price", not "slider" twice.
- Touch: WCAG 2.5.7 requires a non-dragging alternative, which is why a slider that is the only way to set a value needs a paired field or stepper buttons. The hit area must be at least 44px tall, and the thumb should grow on press so it is not hidden under the finger. Never place a horizontal slider where a horizontal swipe is also a navigation gesture — the two fight, and the slider loses.

## Notes

- Rebuilding the slider from divs, losing the keyboard model, the value semantics and forced-colors support.
- A 6px hit area, making the thumb a test of accuracy.
- No aria-valuetext, so "70" is announced with no units or meaning.
- Animating the thumb position, which makes dragging feel laggy.
- A range so wide that each pixel is fifty units, with nothing on screen to reveal the imprecision.
- A tick label per step, turning the control into a ruler.
- No non-dragging alternative, which fails WCAG 2.5.7 for anyone who cannot drag.
- Show the effect live wherever you can. A brightness slider that only updates on release is a slider the user has to guess at.
- Snap to meaningful values with the step rather than letting people land on 47.3. Round numbers are what users mean and what they will report back to you.
- For a two-thumb range, stop the thumbs crossing and never let them fully overlap — an invisible thumb is an unusable one.
- Put the readout above the track, not below. Tick labels live below, and stacking both there makes the control taller than it needs to be.
- Double-click or a Reset control to return to the default is worth adding on any slider people will experiment with.
- Throttle expensive side effects to animation frames. A slider driving a canvas re-render fires far more often than the screen refreshes.
- Update the thumb with transform rather than an inset property, so dragging does not force layout on every pointer event.
- Keep the drag value in local state and lift it on release when the parent tree is large — a re-render of a whole form on every pointermove is visible.
- Never transition the thumb position. It costs nothing to compute and makes the control feel broken.

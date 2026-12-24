# Mixer

Balancing several signals against each other. Two arrangements: a console that shows every channel at once, and a studio that shows one in depth.

Also called: Console, Channel Strip, Fader Bank, Level Mixer.

## Sizes

| Size | Height | Min width | Max width | Touch | Use |
| --- | --- | --- | --- | --- | --- |
| Strip | — | 112px | 160px | — | Below 112px the pan knob drops under the 44px target. Above 160px a full desk stops fitting a laptop. |
| Fader travel | 150px min, 210px default | — | — | — | Under 150px the taper stops buying anything and the useful range collapses. |
| Fader cap | 40px | 26px | — | 44px hit area | Large on purpose — it is aimed at while listening, not while looking. |
| Pan knob | 44px | — | — | 44px | The knob is the target; there is no separate hit area to grow. |
| Mute / Solo | 28px | — | — | — | Two per strip, side by side. Below 28px the pair becomes a mis-click risk on the one control that silences audio. |
| Meter | — | 8px | — | — | Segments must stay square-ish. A meter narrower than 6px reads as a line, not a measurement. |
| Master strip | — | 132px | — | — | Wider than a channel, because it carries two meters and must not be mistaken for channel nine. |

## Parts

- **Identity** (Number + color + name): Three redundant signals for the same fact. Color alone fails for a color-blind user and fails again the moment there are more channels than distinguishable hues.
- **Waveform** (32px, decorative): Recognizing a clip by shape is faster than reading its name. It carries nothing the name does not, so it is aria-hidden.
- **Gain readout** (Mono, tabular): The number as text. An engineer writes this down; a fader position cannot be written down. Tabular figures so it does not jitter while dragging.
- **Pan** (44px rotary): A range input presented as a rotation, because a pan value is a position between two speakers. Double-click recenters.
- **Mute / Solo** (28px, aria-pressed): The two controls that change what you hear without moving anything, so they are the two with a lit indicator rather than only a color change.
- **Fader** (26 × 40px cap): The cap is deliberately large and gripped. It is the control the user reaches for most and the one they aim at while listening rather than looking.
- **Scale** (Meaningful stops): +12 down to -60, with 0 dB given a physical detent line. Printing every step would make it measuring equipment.
- **Meter** (8px, aria-hidden): Output. Segmented so a level is read as a quantity rather than a color, with the top of the scale red by position as well as by hue.
- **Identity bar** (4px): A solid block at a fixed position is the fastest index across a row of strips.

## Do

- **Build every control on a native input.** The fader and the pan knob are input[type=range] with a painted face. That is the whole keyboard model, the value semantics and forced-colors support for free — and it is the difference between a mixer a keyboard user can operate and a wall of undraggable divs.
- **Print the value as text next to the control.** A fader position cannot be read out, written down or copied. The readout is what makes the mixer usable by someone who is not looking at it, and it is where a screen reader user gets the number.
- **Give 0 dB a detent.** Unity gain is the one position an engineer looks for without reading the scale. A line on the rail — and a double-click that snaps to it — turns "find zero" from a task into a gesture.
- **Name the selection in the inspector.** In the studio arrangement, everything on the right belongs to whatever is highlighted on the left. Without a heading saying which track that is, the panel is a set of anonymous knobs and the user is relying on memory of what they clicked.
- **Explain the panels in the user’s language.** "Dynamics" and "EQ" mean nothing to someone editing a video, and they are exactly the two panels that person needs. Every control here carries a plain sentence — "everything below this is removed: traffic, air conditioning, desk bumps" beats "high-pass filter, 90 Hz" for the audience that actually opens it.
- **Derive the curve from the controls.** The EQ curve, the compression transfer curve and the automation lane are all pictures of values that live elsewhere. Let a user edit the picture independently and you have two sources of truth for one filter, which drift the first time either is set another way.
- **Say what the loudness number means.** "-14 LUFS" is meaningless to most people editing a video, and it is the number the whole studio arrangement is steering toward. Print the target beside it and say which side of it you are on.
- **Make solo visibly silence the others.** Solo changes what the user hears without changing any control they can see. Dim the strips it silenced, or field the "channel 3 is broken" report forever.

## Don’t

- **Do not give channels different ranges.** The comparison is the component. The moment a cap at the same height means -6 dB on one channel and -20 on another, the row of faders is decoration and the user has to read eight numbers instead.
- **Do not animate the fader position.** The cap must sit under the pointer. Any transition on its position makes the whole console feel like it is lagging behind the hand — and on a mixer the user is dragging almost continuously.
- **Do not put information only in the meter.** It is aria-hidden, it never takes focus, and it is invisible to anyone not watching that pixel at that moment. Clipping in particular has to be a message that persists, not a red LED that already went out.
- **Do not put two tab strips with the same weight on one screen.** The studio has section tabs (Basic, EQ, Dynamics) that change what you edit on the selected track. If the arrangement switcher looks the same and sits nearby, neither reads as more significant than the other and every click is a guess. Give them different shapes and different places.
- **Do not let the panel resize when the tab changes.** These tabs are switched between constantly while listening. If each panel sizes to its own content, the tab strip, the track list and the master meters all move — so the control you were reaching for is somewhere else, and the meters you were watching jump. Fix the height once, to the tallest panel, and let the others fill it.
- **Do not make the curve the only way to edit.** A draggable EQ curve or automation lane is a canvas. It cannot take focus, it has no value semantics and it is unreachable by keyboard — so every value it holds needs a real control somewhere too. The picture is the fast path, never the only path.
- **Do not leave a compressor with no visible effect.** Threshold and ratio are two sliders whose combined result is invisible without a gain-reduction readout. The user cannot tell whether the compressor is doing nothing or crushing the track, so they turn knobs until it sounds wrong.
- **Do not use the studio arrangement to set a balance.** Balancing is comparing, and the inspector shows one track at a time. The user ends up clicking between tracks trying to hold two numbers in their head — which is precisely the job the console does in one glance.
- **Do not shrink the controls to fit more channels.** Sixteen strips at 60px each is a mixer nobody can operate. Scroll horizontally and keep the targets — a control you cannot reliably hit is not a smaller control, it is a broken one.

## Accessibility

- The traveled portion of the rail must reach 3:1 against the untraveled portion — that boundary is the value.
- The fader cap must reach 3:1 against both the rail and the strip behind it, which is why it is a bordered object with its own elevation rather than a colored block.
- Channel color is identity, not status, so it is never the only carrier: the number and the name say the same thing.
- Meter segment colors are a convention, not a message. Clipping must also be text.
- Every dB readout is content and owes 4.5:1 — including the colored one, which is why the channel hue is lightened for text use.
- Key Tab: Moves through one strip at a time in visual order: pan, mute, solo, fader. Predictable order across strips matters more than any single shortcut.
- Key ↑ / ↓: Moves the focused fader by one step. ← / → move a pan knob.
- Key Page Up / Page Down: Larger increment — conventionally 6 dB on a fader.
- Key Home / End: Jumps to the minimum or maximum of the focused control.
- Key Double-click: Resets a fader to unity and a pan knob to center. Provide a keyboard equivalent — this must not be the only way.
- Key ↑ / ↓ in the track list: Moves the selection in the studio arrangement, which changes everything in the inspector. Tab leaves the list rather than walking it.
- `role="slider"` on Faders and pan knobs: Implicit on input[type=range]. This is the reason to build on it rather than on a div.
- `aria-valuetext` on Faders and pan knobs: "-4.2 dB", "L22", "Center". Without it a pan knob announces "-22" and a fader announces a position on an internal 0–1000 scale that means nothing.
- `aria-orientation="vertical"` on Faders: Changes which arrow keys are announced as increasing.
- `aria-label` on Every control: Scoped by channel — "Narration fader", not "fader". Eight identically-named sliders is the most common failure in this component.
- `aria-pressed` on Mute and solo: They are toggle buttons, not links or checkboxes. The pressed state is the whole meaning.
- `aria-hidden` on Meters, waveforms, identity bars: Output and decoration. None of them may be the only source of a fact.
- `role="status"` on The clipping indicator: A polite live region, so clipping is announced once rather than sixty times a second.
- `role="listbox" / role="option"` on The studio track list: Selection is the navigation model of that arrangement — everything in the inspector belongs to the selected option — so it needs real single-select semantics and roving tabindex, not a row of buttons.
- `aria-selected` on Track rows: The selected track must be announced as selected, not merely styled as such. A highlight is invisible to a screen reader.
- Focus: The ring sits on the fader cap and the knob face, because those are the parts that move. It must stay visible at both ends of the travel, which means the strip needs padding the halo can occupy — a cap at 0 dB with its focus ring clipped by the strip edge is a keyboard user losing their place.
- Announce as "Narration fader, slider, -4.2 dB". The channel name is part of the label, not context the user is expected to remember.
- Never announce meter levels. They change continuously and carry nothing actionable.
- Announce mute and solo as pressed states, and announce the consequence when it is not obvious: "Solo on, 7 channels silenced".
- Group each strip so navigating by group moves channel to channel rather than control to control.
- Touch: The fader rail is 6px but its target is the full 44px strip width; the pan knob is 44px square. On touch the fader is the only control that should respond to a drag — a pan knob that rotates on drag competes with page scroll, so on touch it moves in steps on tap instead.

## Notes

- Eight sliders labeled "slider". The channel name has to be in every aria-label or the whole console is unnavigable by keyboard.
- A meter with no text equivalent, so clipping is invisible to anyone who was not looking at that pixel.
- Solo with no visible consequence — the most reliable source of "the mixer is broken" reports.
- A linear dB scale, which makes the useful range of the fader about a centimeter long.
- Transitioning the fader position, which makes every drag feel broken.
- Color as the only channel identity, which fails for a color-blind user and fails for everyone once there are more channels than distinguishable hues.
- Double-click to reset is the hardware convention and worth honoring — unity on a fader, center on a pan knob. Give it a keyboard equivalent; it must never be the only route.
- Solo should be exclusive by default and additive with a modifier. Most users want "just this one"; power users want "these three".
- Keep the master strip visually distinct and at the end. A master that looks like channel nine will be dragged as one.
- Peak-hold on the meter — a mark that lingers for a second at the highest recent level — is the single most useful addition, because clipping is over before the eye catches it.
- Meter updates are the whole performance story. Drive them from one animation frame loop for the entire mixer, not one interval per channel.
- Never route meter levels through the same state as the controls. Sixty updates a second through a store that also owns fader values will re-render every strip.
- Write meter heights directly to the node — a transform or a width — rather than through React state, the way a progress bar does under a drag.
- The waveform thumbnail should be generated once and cached per clip. Recomputing peaks on render is invisible with eight channels and fatal with thirty-two.

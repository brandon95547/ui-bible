# Visual Hierarchy

Decide what an element IS before you decide what color it is. Role determines elevation; elevation is then expressed with lightness, contrast, borders and space — and contrast that is not carrying meaning is noise.

Also called: Layering, Depth, Surface Hierarchy.

## Parts

- **Page** (--ds-canvas): The ground. On a black theme it sits one rung up from the floor, so a well still has one step to drop into.
- **Panel** (--ds-surface): A region of the page. One step.
- **Card** (--ds-surface-raised): An object on the panel. Two steps.
- **Control** (--ds-field): Interactive, so it stands above the card it sits in — never below.
- **Boundary** (--ds-border-subtle): Alpha, so one value composes over every level.

## Do

- **Name the role before you pick a value.** Page, panel, card, control, overlay, selected state. The role determines the level; the level determines the token. Skipping to the token is how a control ends up darker than the card it sits in — nobody decided that, it just happened.
- **Use opaque steps for surfaces, alpha for layers and borders.** A surface has an absolute position in the ramp and must keep it wherever the component is reused. Hover, selection, scrims and borders are relative by nature — they modify whatever they land on, which is exactly what alpha does.
- **Group with space before you group with a box.** Proximity is free, works at any contrast, and costs no level. A box is a strong claim; spend it on objects that are genuinely separable, not on every heading and its paragraph.
- **Give selection at least two channels.** A tint alone is fragile: it shifts with whatever is beneath it, it vanishes on a dimmed screen, and it is invisible to a reader who cannot distinguish the hue. A marker bar, type weight or foreground color costs nothing and makes the state survive.
- **Let contrast mean something.** If a border, fill or shadow is not communicating depth, state or importance, it is decoration competing with the things that are. The test is whether you can say what it tells the reader.
- **Check the rendered value, not the class name.** Translucent classes resolve against their parent, so the same declaration reads correctly in one container and inverted in another. Composite it and look at the number before believing the name.
- **Line up what is equal, indent what belongs.** Alignment is the first thing people use to see what goes with what. A stray offset reads as a mistake, or as a rank that is not there.
- **Let one item lead a grid.** Equal items get equal cells. When one matters more, let it span the row rather than coloring it.

## Don’t

- **Do not paint a surface with a wash of the page color.** It is the single most common way the ramp gets inverted. On the page it lands slightly lighter and looks fine; inside a raised panel it lands most of the way back down to the page and reads as a hole punched in the panel.
- **Do not nest filled, bordered containers more than two deep.** The ramp runs out, the padding eats the width, and by the third level the boxes are no longer telling the reader anything that spacing was not already telling them.
- **Do not let hover and selected land on the same weight.** They answer different questions — "you are pointing at this" and "you are on this". When a hover in one part of a list matches a selection in another, the component has no state at all.
- **Do not draw a border in the same color as what it sits on.** It measures 1:1 and does nothing but consume a pixel. This is why boundaries are alpha values: one token stays visible across every level, instead of being correct at the level it was first written for.
- **Do not give the strongest treatment to the unselected items.** It sounds impossible and it happens constantly, usually via a stray utility that outranks the intended one at equal specificity. Whatever the cause, the loudest thing on screen should not be the ten things the user is not looking at.
- **Do not box a single child.** A container around one element adds a level and a boundary to communicate a grouping that has nothing to group. It is the cheapest kind of visual noise to remove.

## Accessibility

- A boundary that carries meaning — a card edge, a selected marker, a focus ring — needs 3:1 against its adjacent surface. A boundary at 1.2:1 is a decision that was never rendered.
- De-emphasis has a floor. Secondary and muted text still need 4.5:1; "quieter" must never resolve to "harder to read".
- Surface steps themselves have no contrast minimum, because they are not information on their own. That is precisely why a surface step must never be the only thing expressing a state.
- Check the composite, not the token. A muted foreground certified against the page can fail against an overlay, which is a lighter ground.
- Key Tab order: Must follow the visual hierarchy. If the eye goes heading → body → action, focus goes the same way.
- Key Focus ring: Is a hierarchy signal and outranks hover. It must be visible on every level of the ramp, which means an alpha ring or a paired light/dark value.
- Key Arrow keys: Within a list, moving focus must move the visible emphasis with it — focus that leaves no trace is a hierarchy that exists only for the mouse.
- `aria-current` on The selected item: Selection expressed only as a fill is invisible to assistive tech. This is the programmatic half of the same statement.
- `Heading levels` on Visual hierarchy: Font size is not a heading level. A page whose hierarchy is purely visual has no hierarchy for a screen reader.
- `Landmarks / fieldset` on Grouped regions: A group made from spacing alone exists only for sighted users. If the grouping matters, give it a semantic container too.
- `aria-disabled` on De-emphasized controls: Disabled is the one state permitted to drop below 4.5:1, and only because it is also announced.
- Focus: Focus order is the hierarchy expressed for people who are not looking at it. A layout that reads correctly but tabs in a scrambled order has a hierarchy that only exists visually — the structure was implied by position rather than built.
- Elevation is entirely invisible without sight. Every meaning carried by a surface step — this is a dialog, this is selected, this is grouped — needs a role, a state or a landmark carrying the same claim.
- Boxing that exists only for looks adds nothing to the audio experience but the nesting is often announced anyway. Fewer, more meaningful containers read better in both modes.
- Announce state rather than relying on emphasis: "selected", "expanded", "3 of 12".
- Touch: Hierarchy has to survive the absence of hover. On touch there is no intermediate state between rest and commit, so any hierarchy whose only expression is a hover treatment simply does not exist for half the users. Selected and pressed carry the whole load.

## Notes

- Painting a surface with a translucent wash of the page color, so the same class reads as raised on the page and as a hole inside a panel.
- Reaching for a darker value to make something recede, in a theme where receding is what the page already does.
- Expressing selection with a fill alone, then discovering it is indistinguishable from hover once the list moves to a different surface.
- Bordering in an opaque color that happens to match the current parent, which works until the component is reused one level up.
- Adding a box for every group, until the screen is boxes and the actual content is four levels of padding away.
- Treating a token ladder as the principle. The ladder is one implementation of it for one theme; the reasoning is what transfers.
- The fastest review question for any surface is "what is this?" — if the answer is a role, the value follows. If the answer is a color, the decision has not been made yet.
- Most "this looks off but I cannot say why" reactions are a hierarchy violation, and naming the level that is wrong turns a taste argument into a one-line fix.
- Try deleting the box before adjusting its color. A surprising number of surface problems are really boxing problems, and the fix removes code.
- When a component renders in two places — a card and a drawer, a page and a modal — its surface must be a function of the parent, not a constant. That is an argument for a class per level, not a value per component.
- Interactivity outranks depth. A control inside a well still goes up, because "you can act on this" is a stronger claim than "this is recessed".
- Opaque surfaces are cheaper than stacked translucent ones: every alpha layer is another blend the compositor performs on every paint.
- Large blurred scrims (backdrop-filter) are the expensive part of an overlay, not the panel. One scrim per view; do not nest them.
- Animating background-color forces paint. Animate opacity or transform where the effect allows it.

## Sources

- [Apple: layout](https://developer.apple.com/design/human-interface-guidelines/layout)
- [Nielsen Norman: scrolling and attention](https://www.nngroup.com/articles/scrolling-and-attention/)

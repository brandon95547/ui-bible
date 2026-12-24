# UI Bible: the rules as text

Generated from the pages at https://ui.skylanex.com by `npm run build`. Never edit by hand.

**How to use it.** For any screen, follow the core rules below and open those pages when a rule needs detail. Then open the page of each component being built or changed. Finish with `design-review.md`.

**What wins.** The owner’s decisions, then the project’s own style guide for its look (colors, fonts, radii), then these rules.

## Core rules

### [Building a Page](building-a-page.md)

Do:
- Give every page its own title and language
- Line things up on a few shared edges
- Keep people’s place when the layout changes
- Hold room for whatever arrives late

Don’t:
- Stretch a phone layout
- Put a side panel’s links above the content on a phone
- Mix densities on one page
- Insert content above what someone is reading

Tables in it: The order to work in; Pick the layout; How much fits side by side; Where an action goes.

### [Choosing a Component](choosing.md)

Do:
- Start with the page, then add layers
- Let Back close the open layer first

Don’t:
- Choose by what the last screen used
- Use a dialog to tell people it worked

Tables in it: Which overlay; Which message; Which navigation; What each becomes on a smaller screen; Disabled, read-only or hidden.

### [Overflow & Truncation](overflow.md)

Do:
- Measure the space the thing really gets
- Let people’s own words break
- Show that there is more
- Leave at least four letters showing

Don’t:
- Hide the problem with overflow: hidden
- Rely on the title attribute for the rest
- Set a height on anything that holds text
- Shrink the text to make it fit

Tables in it: Wrap, shorten or fold; Who gives way in a table; What to try to break it with.

### [Spacing](spacing.md)

Do:
- Put every label 6px above the thing it names
- Keep the group gap at least 2× the item gap
- Use gap, not margins on children
- Give the container more padding than its contents have gap
- Offer density as a user preference in data-heavy products
- Line up edges before adjusting gaps
- Give borderless controls more room

Don’t:
- Space an inline label with margin
- Use one gap for everything
- Fix alignment with a one-off negative margin
- Stack margin and gap on the same axis
- Remove whitespace to fit more in

Tables in it: Gaps between neighbors.

### [Visual Hierarchy](visual-hierarchy.md)

Do:
- Name the role before you pick a value
- Use opaque steps for surfaces, alpha for layers and borders
- Group with space before you group with a box
- Give selection at least two channels
- Let contrast mean something
- Check the rendered value, not the class name
- Line up what is equal, indent what belongs
- Let one item lead a grid

Don’t:
- Paint a surface with a wash of the page color
- Nest filled, bordered containers more than two deep
- Let hover and selected land on the same weight
- Draw a border in the same color as what it sits on
- Give the strongest treatment to the unselected items
- Box a single child

### [Writing](writing.md)

Do:
- Put the point first
- Use sentence case everywhere
- Write for someone scanning
- Say “you”, and use everyday words

Don’t:
- Use Yes, No or OK for a decision
- Blame, joke or shout in an error
- Point by place, color or shape
- Say click

Tables in it: One word, one meaning; How each kind of text is written; Dates, times and numbers.

### [Design Review](design-review.md)

Do:
- Review early, and again at the end
- Look at one thing at a time
- Turn a repeated finding into a test
- Write down what works, too

Don’t:
- Count “I don’t like it” as a finding
- Let a review replace watching people

Tables in it: The screens to look at; For a public website, also check; How to write down what you find.

## Every page

### Foundations

- [Design Tokens](design-tokens.md): The three-tier token architecture and the rules for extending it.
- [Colors](colors.md): Ramps, semantic roles, contrast, and when color is allowed to mean something.
- [Typography](typography.md): The type scale, the four units, measure, rhythm, and the sizes nothing goes under. (Text, Heading, Type Scale)
- [Spacing](spacing.md): The 4px grid, proximity, and how to space things so groups are obvious.
- [Grid & Layout](grid.md): Columns, gutters, containers, and the widths that keep text readable. (Container, Stack, Flex)
- [Radius](radius.md): The radius scale and the nesting rule that stops corners pinching.
- [Elevation](elevation.md): Six levels, what each one means, and why dark mode lightens instead of shadows.
- [Icons](icons.md): Sizes, stroke weight, optical alignment, and labeling. (Icon, Glyph, Pictogram)
- [Motion](motion.md): Duration and easing tokens, and the physics they are imitating.
- [Animation](animation.md): Named animation patterns — enter, exit, attention, and continuity.
- [Breakpoints](breakpoints.md): Where the layout changes and why those numbers.
- [Accessibility](accessibility.md): The non-negotiables: contrast, focus, keyboard, semantics, motion.
- [Dark Theme](dark-theme.md): Why dark mode is not an inversion, and the rules that make it work.
- [Light Theme](light-theme.md): Elevation by shadow, hairlines, and keeping brand color legible on white.

### Components

- [App Bar](app-bar.md): The persistent top row: the way into navigation, what you are looking at, and the actions that apply everywhere. (Top App Bar)
- [Sidebar](sidebar.md): Persistent navigation beside the content, on screens wide enough to spare the column. Expanded, compact and rail. (Side Nav)
- [Bottom Navigation](bottom-navigation.md): Three to five destinations inside the thumb zone. The phone’s answer to a sidebar, and the only navigation allowed to occupy the bottom edge. (Tab Bar, Navigation Bar, Mobile Nav)
- [Tabs](tabs.md): Peer views of one object, switched in place — and the three things tabs are constantly misused for. (Tab List, Tab Panel, Tabbed Interface)
- [Breadcrumbs](breadcrumbs.md): Location, not history. Truncation, separators, and the current-page rule. (Breadcrumb Trail, Path)
- [Pagination](pagination.md): Splitting a long result set into pages a user can return to. Numbers, cursors, load-more, and when infinite scroll quietly loses people. (Pager, Load More, Infinite Scroll)
- [Menu](menu.md): A transient list of commands raised by a trigger. Everything the industry calls a "dropdown" that runs an action rather than setting a value is this. (Dropdown Menu, Overflow Menu, Kebab Menu, Context Menu, Action Menu, More Menu)
- [Mega Menu](mega-menu.md): Wide multi-column navigation, hover intent, and the diagonal problem. (Flyout, Navigation Menu, Mega Nav, Drop-down Nav)
- [Tree View](tree-view.md): Nested, expandable hierarchy with roving focus — files, org charts, category trees and anything else that is genuinely a tree. (File Tree, Hierarchy, Nested List, Explorer)
- [Button](button.md): Nine variants, four sizes, three shapes, and the rule that governs all of them: one primary button per view. (CTA, Icon Button, FAB, Floating Action Button, Link Button)
- [Button Group](button-group.md): Two to five related buttons rendered as one unit — shared border, shared purpose, one focus model. (Joined Buttons, Segmented Button, Action Group)
- [Split Button](split-button.md): One obvious default action plus a menu of alternatives, in a single control. The compromise that stops a toolbar growing a sixth button. (Menu Button, Dropdown Button)
- [Toolbar](toolbar.md): The action strip for a region — roving focus, dividers, and overflow that degrades in a predictable order. (Action Bar, Bulk Action Bar, Editor Toolbar, Formatting Bar)
- [Code Snippet](code-snippet.md): Read-only code with a copy affordance that confirms it actually copied. Inline, single-line and multi-line, plus the copy button everywhere else it appears. (Copy to Clipboard, Copy Button, Code Block, Pre)
- [Command Palette](command-palette.md): Keyboard-first search across every action and destination in the product. For power users it becomes the entire interface. (Quick Open, Spotlight, Omnibox, Launcher, Cmd+K)
- [Text Field](text-field.md): Single-line free text. Label, helper, error, adornments and counters — the anatomy every other field in this section inherits. (Text Input, Input, Textbox, Email Field, URL Field)
- [Textarea](textarea.md): Multi-line free text — autosize, character counters, resize affordances, and an Enter key that must not submit the form. (Multiline Input, Comment Box, Text Area)
- [Number Input](number-input.md): Constrained numeric entry with steppers, clamping, locale formatting, and no scroll-wheel surprises. (Spin Button, Numeric Stepper, Quantity Input, Currency Input)
- [Password Input](password-input.md): Reveal toggle, caps-lock warning, strength meter, correct autocomplete tokens — and why blocking paste makes accounts less secure, not more. (Secret Field, Passphrase Input)
- [Search Input](search-input.md): Query entry with a clear button, a debounce, suggestions, and recent searches. The only field where a placeholder can replace a label. (Search Box, Search Bar, Query Field)
- [Phone Input](phone-input.md): Country selector, live formatting as the user types, and storing E.164 no matter what shape it was entered in. (Tel Input, Country Code Input)
- [JSON Input](json-input.md): Structured-data entry with syntax highlighting, live validation, and an error message that says which line broke. (Code Editor, YAML Editor, Config Field)
- [Select](select.md): Pick one from a closed list you can see. No typing, no free values, no surprises. (Dropdown, Listbox, Picker, Native Select)
- [Combobox](combobox.md): Type to filter a list — and, when the field allows it, commit a value that was never in the list. (Autocomplete, Typeahead, Autosuggest, Searchable Select)
- [Multi-select](multi-select.md): Pick several. Selections become removable tokens inside the field so the chosen set stays readable without reopening anything. (Tag Picker, Token Input, Tags Input, Chips Input)
- [Transfer List](transfer-list.md): Two panes — available and selected — for assigning from a large fixed set where the result must be reviewable as a list. (Dual Listbox, Pick List, List Builder)
- [Checkbox](checkbox.md): Independent choices, indeterminate parents, and checkbox groups. (Tickbox, Check Input)
- [Radio Button](radio-button.md): Mutually exclusive choices — as a plain list, as cards for high-stakes decisions, or as a segmented control when there are two or three. (Radio Group, Segmented Control, Content Switcher, Option Button)
- [Switch](switch.md): Instant, self-saving binary settings — and how to tell when it should be a checkbox. (Toggle, On/Off, Toggle Switch)
- [Slider](slider.md): A value on a continuum, for when the approximate position matters more than the exact number. (Range, Scrubber, Track)
- [Color Picker](color-picker.md): Swatches first, spectrum second, hex field always. Alpha only when it is really needed. (Swatch Picker, Eyedropper, Hex Input)
- [Date Picker](date-picker.md): A calendar you can also type into. Ranges, presets, disabled dates, and the time-zone question you must answer before building it. (Calendar, Date Range Picker, Datetime Picker)
- [Time Picker](time-picker.md): Discrete time entry. A stepped list beats a clock face on every device that has a keyboard. (Clock Picker, Duration Input)
- [File Upload](file-upload.md): Drop zone, file list, per-file progress, retry — and the validation that has to happen before a byte is sent. (Dropzone, File Input, Attachment, Drag and Drop)
- [Pin Input](pin-input.md): Fixed-length codes in per-digit boxes, with paste that fills every box and SMS autofill that actually fires. (OTP Input, Verification Code, 2FA Code)
- [Rating](rating.md): Collecting or displaying a score. Read-only and interactive share one anatomy, and half-stars need a real reason. (Stars, Score, NPS)
- [Form](form.md): Layout, grouping, validation timing and submission — the container everything above lives inside. (Fieldset, Wizard, Multi-step Form)
- [Dialog](dialog.md): A modal surface that blocks the page until it is answered. Confirmation, wizard, fullscreen, scrollable and destructive. (Modal, Popup, Alert Dialog, Confirm, Lightbox)
- [Toast](toast.md): A transient, self-dismissing confirmation carrying at most one action. Undo belongs here; errors do not. (Notification, Snackbar, Flash Message, Growl)
- [Banner](banner.md): A persistent, in-flow message tied to a region or a page. Four severity levels, and the one that is allowed to be dismissed. (Alert, Inline Notification, Callout, Message Bar, Notice)
- [Tooltip](tooltip.md): A short label on hover or focus. Text only, never interactive, and never the only place information exists. (Hint, Title Tip, Label Tip)
- [Popover](popover.md): Interactive content anchored to a trigger and dismissible with no consequence — including the hover-raised preview card. (Hover Card, Coach Mark, Detail Popup, Anchored Overlay)
- [Progress Indicator](progress-indicator.md): Linear, circular, determinate, indeterminate — and the perception thresholds that decide which one you owe the user. (Spinner, Loader, Progress Bar, Meter, Activity Indicator, Loading)
- [Skeleton](skeleton.md): Shape-matched placeholders, and the 200ms rule that stops them flashing. (Shimmer, Placeholder, Ghost Loading)
- [Card](card.md): A bounded container for one object. Elevation, interactive cards, and the cases where a card is the wrong container. (Tile, Panel, Media Card)
- [Accordion](accordion.md): Progressive disclosure in place — one section open or many, and the content that must never be hidden inside one. (Collapse, Disclosure, Expander, Spoiler, Show More, Details)
- [Drawer](drawer.md): An edge-anchored panel over the page — right, left, or bottom with drag detents on touch. Modal and non-modal. (Bottom Sheet, Side Sheet, Side Panel, Off-canvas, Slide-over, Action Sheet, Navigation Drawer)
- [Backdrop](backdrop.md): The scrim beneath every overlay. Opacity, blur, click-through, scroll locking, and stacking when two overlays collide. (Scrim, Overlay, Dim Layer)
- [Divider](divider.md): A hairline that separates — and the far more common case where spacing already did the job and a line is just noise. (Separator, Rule, HR)
- [Carousel](carousel.md): Sequential content shown one frame at a time, with the accessibility and engagement debt that always comes attached. (Slideshow, Content Slider, Coverflow)
- [Jumbotron](jumbotron.md): The full-width opening statement of a page: one heading, one sentence, one action, and nothing else competing. (Hero, Hero Banner, Splash, Page Header)
- [Avatar](avatar.md): A person or entity reduced to one glyph. Image, initials, fallback order, presence, and stacked groups. (Profile Picture, User Image, Gravatar, Avatar Group)
- [Badge](badge.md): Read-only status labels and counts — and the color-alone trap that makes them fail. (Tag, Pill, Label, Status Indicator, Counter, Dot)
- [Chip](chip.md): The interactive cousin of the badge — filters that toggle and tokens that remove, at a height that never reads as a button. (Filter Chip, Token, Facet, Removable Tag)
- [List](list.md): Vertical rows of items — single-line, two-line, with leading and trailing content, or as key–value pairs. (Structured List, Description List, Definition List, Item List)
- [Data Table](data-table.md): Sorting, filtering, search, selection, pagination, sticky headers, and the responsive collapse that keeps it usable on a phone. (Table, Data Grid, Grid)
- [Timeline](timeline.md): Ordered events on an axis — activity feeds, audit trails, release histories and delivery tracking. (Activity Feed, Event Log, History, Stepper, Step Indicator)
- [Gallery](gallery.md): A grid of media with a lightbox. Aspect ratios, gutters, lazy loading and keyboard traversal. (Image List, Image Grid, Masonry, Photo Grid)
- [Chart](chart.md): Encoding data as position, length and color — and the four chart types that honestly cover ninety percent of cases. (Graph, Plot, Sparkline, Data Visualization)
- [QR Code](qr-code.md): Size, quiet zone, error correction level — and always printing the destination as text beside it. (2D Barcode, Scan Code)
- [AI Label](ai-label.md): Disclosing that content was generated or assisted by a model, and giving the reader a way to find out how. (AI Badge, AI Slug, Generated by AI)
- [KBD](kbd.md): Rendering a physical key. Platform-correct glyphs, chord ordering, and never inventing a symbol. (Keycap, Shortcut, Hotkey, Key)
- [Image](image.md): Aspect-ratio boxes, srcset, lazy loading, placeholders, and alt text that earns the space it takes up. (Picture, Figure, Thumbnail)
- [Video](video.md): Player controls, poster frames, captions, and the autoplay rules that keep it legal and quiet. (Player, Media Player)
- [Audio Player](audio-player.md): Playback for sound with no picture. The waveform is the content, the list is the hard case, and one clip plays at a time. (Waveform, Waveform Player, Sound Player, Voice Preview, Audio Scrubber)
- [Link](link.md): Inline navigation. Underlines, visited state, external indicators, and never the words "click here". (Anchor, Hyperlink, Text Link)
- [Mixer](mixer.md): Many channels of the same four controls, compared by eye. Faders, pan, mute, solo and metering as one instrument. (Console, Channel Strip, Fader Bank, Level Mixer)

### Color

- [Sonora Palette](sonora.md): Three near-blacks, cream text and one cream button. A theme sheet, not a swatch grid.

### Patterns

- [Building a Page](building-a-page.md): The order to work in, which layout to pick, what the header holds, and where actions go. (Page Layout, Page Template)
- [Front Page](front-page.md): What a client’s front page says, in what order, and what makes people trust it. (Landing Page, Home Page, Marketing Page)
- [Choosing a Component](choosing.md): Which overlay, which message, which navigation, and what each becomes on a smaller screen. (Decision Tables)
- [Overflow & Truncation](overflow.md): What happens when the content is too long or the space is too small. Nothing gets cut off by accident. (Truncation, Ellipsis)
- [Onboarding & Permissions](onboarding.md): Getting someone started, and asking for access only when it makes sense. (Welcome Tour, First Run)
- [Dashboard Layouts](dashboards.md): Analytics, CRM, admin, kanban, chat and settings — six proven shells.
- [Desktop Patterns](desktop-patterns.md): Master–detail, split view, keyboard-first interaction and density.
- [Mobile Patterns](mobile-patterns.md): Thumb zones, gestures, safe areas, pull to refresh, and touch targets.
- [Empty States](empty-states.md): First run, no results, cleared, and error — four states doing four different jobs. (Zero State, Blank Slate, No Data)
- [Error States](error-states.md): Field, form, page and system errors — and how to write the message.
- [Loading States](loading-states.md): Choosing between spinner, skeleton, optimistic and streaming.

### Principles

- [Design Review](design-review.md): The checklist every screen passes before it ships, and the widths to look at it in. (Ready to Ship, Launch Checklist)
- [Writing](writing.md): Button words, error messages, dates and numbers, and text people can scan. (UI Writing, Microcopy, Copywriting)
- [Readable Type](readable-type.md): The smallest a size is allowed to be, and what a breakpoint may change. 16 body, 15 UI, 13 floor — at every width. (Minimum Font Size, Legibility)
- [Visual Hierarchy](visual-hierarchy.md): Decide what an element IS before what color it is. Role sets elevation; elevation is then expressed. (Layering, Depth, Surface Hierarchy)
- [UX Rules](ux-rules.md): Fitts', Hick's, Jakob's, Miller's, Gestalt, progressive disclosure, visual weight and more.

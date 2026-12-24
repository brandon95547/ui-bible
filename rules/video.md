# Video

Player controls, poster frames, captions, and the autoplay rules that keep it legal and quiet.

Also called: Player, Media Player.

## Sizes

| Size | Height | Padding | Type | Min width | Max width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Inline | 16:9 | — | — | — | 40rem | — | Inside prose, matched to the reading measure. |
| Full-width | 16:9 | — | — | 100% | — | — | A demo that is the subject of the page. |
| Thumbnail | 16:9 | — | — | 160px | — | — | In a list or a grid. Poster plus a duration badge, no controls. |
| Control bar | 40px | 0 8px | — | — | — | 44px on coarse pointers | Over a gradient scrim, since white on an arbitrary frame has no contrast. |
| Play affordance | 56px | — | — | — | — | — | Centered, unmissable, and a real button. |
| Captions | — | — | 13–16px | — | — | — | User-resizable. Positioned above the control bar, never behind it. |

## Parts

- **Aspect ratio** (16:9, reserved): Held before anything loads, exactly as for an image. A player that resizes on load shifts everything below it.
- **Poster** (Same ratio, real frame): A frame from the video rather than a generic thumbnail. It is what the user decides on before any bytes are spent.
- **Play affordance** (56px, centered): Large and unmissable. It is the only control that matters before playback starts, and it must be a real button.
- **Control bar** (40px over a scrim): The gradient is not decoration — white controls over an arbitrary frame have no contrast without it.
- **Scrubber** (Real input[type=range]): Native, so arrow keys, Home, End and screen-reader value announcements all work without being rebuilt.
- **Caption position** (Above the controls): Captions hidden behind the control bar is the most common video bug, and it appears the moment the controls fade in.
- **Transcript link** (Below the player): Not required by WCAG, and frequently more useful than the video: searchable, skimmable, copyable and printable.

## Do

- **Ship real captions.** Required at level A for prerecorded video with audio, and used far beyond their original audience — open offices, trains, second languages.
- **Use a real frame as the poster.** It holds the aspect ratio, gives the user something to decide on, and costs a fraction of the video. A black box tells them nothing.
- **Offer a transcript.** Not required, and often more useful than the video itself: searchable, skimmable, copyable, printable, and translatable.
- **Respect prefers-reduced-motion.** An autoplaying loop can trigger vestibular symptoms. Show the poster and let the user start it deliberately.

## Don’t

- **Do not autoplay with sound.** Every browser blocks it, so the player appears broken rather than loud — and where it does play, it is the single most hostile thing a page can do.
- **Do not hide the controls.** A video with no controls cannot be paused, scrubbed or muted. If it is decorative enough not to need them, it should be an image.
- **Do not let captions sit behind the controls.** The most common video bug, and it appears the moment the control bar fades in — exactly when the user reaches for it.
- **Do not ship a background video for atmosphere.** Several megabytes, sustained battery drain, no autoplay in low-power mode, and a decode that competes with rendering the text people came for.

## Accessibility

- Controls sit over an unpredictable frame, so they need a scrim. White icons over an arbitrary video have no assertable contrast.
- Caption text needs a solid or near-solid background, not a text shadow. A shadow fails against a bright frame.
- Captions must be resizable to at least 200% without being clipped — the user’s setting, not yours.
- The focus ring on a control must be visible against both the scrim and a bright frame, which usually means an inset ring rather than an outset one.
- Key Space / K: Play and pause. Both, because both are conventions users arrive with.
- Key ← / →: Seek by five seconds. ↑ / ↓ adjusts volume.
- Key Home / End: Jump to the start or end.
- Key M: Toggle mute. C toggles captions. F toggles full screen.
- Key Tab: Moves through the control bar, which must not auto-hide while it holds focus.
- `<track kind="captions">` on The video: Required at level A. Auto-generated captions are a starting point, not a delivery.
- `<track kind="descriptions">` on The video: Audio description for anything conveyed visually and not spoken — required at AA.
- `aria-label` on Every control: "Play", "Mute", "Show captions". Icon-only controls over video are the least self-explanatory in any product.
- `aria-valuetext` on The scrubber: "1 minute 12 seconds of 3 minutes 34" — a bare 0–1 range value is meaningless.
- `aria-live="off"` on The elapsed time: Explicitly off. A time display that announces every second is unusable.
- Focus: The control bar must not auto-hide while any control inside it has focus — otherwise a keyboard user loses the thing they are operating. Entering full screen keeps focus inside the player; leaving it returns focus to the control that triggered it.
- The player announces its length up front: "Rolling back a failed deployment, video, 3 minutes 34 seconds".
- The scrubber needs aria-valuetext in real units. A value between 0 and 1 conveys nothing about position.
- Do not announce elapsed time continuously. It is the most common way a custom player becomes unusable with a screen reader.
- Touch: playsInline is mandatory, or iOS takes every video full screen on play. Controls need 44px targets, which usually means a 52px bar. Tap-to-play-pause on the frame is expected on mobile, but keep the explicit button too — a tap-only player is undiscoverable for anyone who does not already know the convention.

## Notes

- No captions, which fails WCAG 1.2.2 at level A.
- Unmuted autoplay, which is blocked everywhere and makes the player look broken.
- Missing playsInline, so iOS takes every video full screen on play.
- Captions positioned behind the control bar.
- A control bar that auto-hides while it still holds keyboard focus.
- A scrubber built from divs, losing arrow keys and value announcements.
- No poster, so the player is a black box with no ratio and no context.
- A background video shipped for atmosphere at several megabytes.
- Show the duration on the poster. "3:34" is what people use to decide whether to start, and its absence is why so many videos go unplayed.
- Keep product demos under two minutes. Completion falls off a cliff past that, and a long video is nearly always three short ones.
- Publish the transcript as a real page. It is indexable, translatable, and often the version people actually use.
- Never link a video as the only documentation of a process. Text can be searched, copied and followed at the reader’s pace.
- For short interaction demos, an optimized looping clip with no audio and no controls is often better as an animated image than as a video element.
- Live video needs captions too, not only recorded video.
- preload="metadata" gets you the duration and the poster without downloading the file. preload="auto" on a page with several videos will saturate the connection.
- Serve WebM with an MP4 fallback. The savings are substantial and the fallback is one extra source element.
- Never autoplay more than one video on a page. Each decode competes for the same main thread and the same battery.
- Use an intersection observer to pause off-screen videos. A looping clip playing behind the fold is pure waste.
- The poster is often the largest contentful paint on a video page — size and prioritize it like a hero image.

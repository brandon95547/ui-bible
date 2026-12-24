# File Upload

Drop zone, file list, per-file progress and retry — plus the validation that has to happen before a byte is sent.

Also called: Dropzone, File Input, Attachment, Drag and Drop.

## Sizes

| Size | Height | Padding | Gap | Min width | Use |
| --- | --- | --- | --- | --- | --- |
| Compact zone | 64px | 16px | — | — | A field among others, where uploading is one step of many. |
| Default zone | 96px | 24px | — | — | The default. Uploading is a main action on the screen. |
| Full zone | 160px | 32px | — | — | An import screen where the upload is the entire task. |
| File row | 48px | 8px 12px | 12px | — | 64px when a thumbnail preview is shown. |
| Progress bar | 2px | — | — | — | Inside the row, under the filename. Per file, never aggregate. |
| Thumbnail | 32px | — | — | 32px | Images only, generated client-side from an object URL — revoke it on unmount. |

## Parts

- **Zone height** (96px (64px compact)): Big enough to be an obvious drop target, small enough that it does not dominate a form where uploading is one field among several.
- **Border** (2px dashed): Dashed is the near-universal signal for a drop target. A solid border reads as a container, and users stop trying to drag onto it.
- **Constraints line** (13px, muted, always visible): Accepted types and the size limit. It is the difference between a rejection the user could have avoided and one they could not.
- **Drag-over state** (Accent border + tinted fill): Two changes at once. A border color alone is easy to miss with a file hovering over the cursor.
- **File row** (48px, icon + name + size): The name truncates from the end but keeps the extension visible — the extension is what users check.
- **Per-file progress** (2px bar inside the row): Per file, never aggregate. One bar for five files hides which one is stuck.
- **Row actions** (Retry on error, remove always): Retry re-sends one file. A single global retry re-uploads the four that already succeeded.

## Do

- **Validate before a byte is sent.** Size and type are known at selection. Uploading 48 MB to be told the limit is 10 MB spends a minute of the user’s time and their data on an avoidable error.
- **Make the zone a label around a real file input.** Click, keyboard and the platform picker all work with no JavaScript. Drag-and-drop is then an enhancement rather than the only way in.
- **Give every file its own progress and retry.** One aggregate bar hides which file is stuck, and a global retry re-uploads the four that already succeeded.
- **Keep rejected files in the list.** A file that silently disappears is a file the user believes uploaded. The row with its reason is the only way they find out otherwise.

## Don’t

- **Do not build the zone from a div.** A div with a click handler is unreachable by keyboard and announces as nothing. The file input is the control; everything else is decoration around it.
- **Do not hide the constraints until failure.** The user picks a file, waits, and is told it was never going to work. Both facts were available before they opened the picker.
- **Do not use one aggregate progress bar.** Five files behind one bar means a single stalled upload looks like the whole batch is slow, and there is nothing to retry individually.
- **Do not rely on the accept attribute for validation.** It filters the picker and nothing else. Drag-and-drop bypasses it entirely, and so does anyone who switches the picker to “All files”.

## Accessibility

- The dashed border owes 3:1 — it is the only thing defining the drop target.
- The drag-over state changes both border and fill, so it is perceivable without relying on a color shift alone.
- Rejection reasons owe 4.5:1 and must name the cause, not just color the row red.
- Progress bars owe 3:1 against the row background; at 2px tall a low-contrast fill is invisible.
- Key Tab: Reaches the file input through the label, then each file row’s controls.
- Key Enter / Space: Opens the platform file picker. This is why the input must be real.
- Key Tab: Within a row, reaches Retry then Remove. Both need names that include the filename.
- Key Esc: Cancels an in-flight upload when the row has a cancel control.
- `<label>` on The drop zone: Wrapping a real input[type=file]. This is the whole accessibility story — a div cannot be made equivalent.
- `aria-describedby` on The file input: Points at the constraints line, so accepted types and the size limit are read before the picker opens.
- `aria-live="polite"` on The upload count: "2 of 3 uploaded". Progress bars alone announce nothing useful.
- `role="alert"` on A rejection: Assertive, because the user needs to know immediately that a file they chose is not going.
- `aria-label` on Row controls: "Remove architecture.png", not "Remove". A list of five files otherwise has five identical buttons.
- `aria-busy` on A row that is uploading: So the state is exposed rather than only animated.
- Focus: Removing a file moves focus to the next row, or back to the drop zone if it was the last. After a rejection, focus stays where it was and the alert announces — yanking focus to an error row while the user is still selecting files is disorienting.
- Announce each rejection with its reason: "trace.har rejected, larger than the 10 MB limit".
- Announce completion per file rather than a percentage stream: "architecture.png uploaded".
- Do not announce progress continuously. A percentage read every frame is unusable; announce at start, at completion, and on failure.
- Touch: Drag-and-drop does not exist on touch, so the picker path must be complete on its own — WCAG 2.5.7 requires exactly this. Tapping the zone should open the platform sheet, which on mobile offers camera and photo library alongside files. Row controls need 44px targets, which usually means a 56px row rather than 48px.

## Notes

- A div-based drop zone, unreachable by keyboard and invisible to assistive tech.
- Validating after the upload, wasting the user’s time and data on an avoidable rejection.
- Relying on accept= as validation, which drag-and-drop bypasses entirely.
- One aggregate progress bar for a batch, hiding which file is stuck.
- A global retry that re-uploads files that already succeeded.
- Rejected files silently dropped, so the user believes they uploaded.
- Row controls named "Remove" with no filename, giving five identical buttons.
- Leaked object URLs holding every preview in memory.
- Show an image thumbnail from an object URL as soon as a file is selected. It confirms the right file was chosen before the upload finishes — and revoke the URL on unmount.
- Truncate long filenames from the middle so the extension stays visible. That is the part users check.
- Upload immediately on selection rather than waiting for form submit. By the time the user finishes the rest of the form, the file is already there.
- For single-file fields, say the new file replaces the old one. Users expect append and are surprised by silent replacement.
- Accept a paste of an image from the clipboard where it makes sense. Screenshots are the most common attachment in any support or bug flow.
- Upload in parallel with a cap of three or four. More than that and each file gets a slice of the same bandwidth, so everything finishes slower.
- Use resumable or chunked uploads past about 50 MB. A single failed request at 90% is otherwise a complete restart.
- Downscale images client-side with a canvas before uploading where quality permits. A 12 MP phone photo for a 200px avatar is entirely wasted transfer.
- Revoke every object URL. A gallery of previews that never revokes leaks the full file into memory for the life of the page.

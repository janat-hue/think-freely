# Media insertion — 30 November 2026

Desktop Chromium checks:

- Create and drag a sticky note.
- Read a local two-page PDF, choose page 2 and draw over it.
- Insert a linked Wikimedia JPEG; handle a W3C image server refusing CORS.
- Generate a writing sheet with a title, instructions and lines.
- Add YouTube without loading an iframe, explicitly load its player, start it,
  move it by its bar and unload it. The player loaded its poster and duration;
  continuous video playback/audio was not established in the test environment.
- Explicitly load a web page inside its sandboxed frame and unload it.
- Save a PNG and an editable project, start a blank canvas and reopen the project.
  The PDF page, stroke, note, positions and media cards are restored. No iframe
  loads automatically when reopening.

Node tests cover pointer cancellation, layering, keyboard movement, unsafe URL
rejection, video URL normalization, worksheet rendering order and room service.

Limits:

- PDF.js 6.5.438 and its worker/fonts load lazily from jsDelivr. PDF bytes are
  processed on-device. An internet connection is needed to load that reader.
  PDFs are limited to 25 MB; each selected page is rasterized to at most 1800 px
  on its longest edge. Encrypted PDFs need an unlocked copy. PDF text is not an
  editable text layer; users can add text or drawing over the page.
- Native image import accepts PNG/JPEG/WebP up to 15 MB. Remote images require
  the source server's CORS permission. They are converted to local pixels before
  entering the canvas, preserving image export and room snapshots.
- Web embeds may be refused by the destination's framing policy or may need
  permissions this sandbox does not grant. Open in new tab is always available.
- YouTube embedding depends on the video's owner, school network and browser.
  Players too small for YouTube's minimum viewport use the open-tab alternative.
- Videos/websites are saved as links, not offline media. PNG and room snapshots
  contain a link card rather than a screenshot of another origin. Guests do not
  receive an interactive embedded player through room image sharing.
- The worksheet option creates a simple original writing sheet. It is not a
  copy of the third-party tool's worksheet catalogue.
- No physical iPad/iOS Safari or assistive technology check was possible.
  Audio recording and microphone permissions are unchanged and were not tested.

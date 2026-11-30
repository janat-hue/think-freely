# Direct manipulation checks

Verified in desktop Chromium on 30 November 2026:

- Add and drag an original vector object and an object from the extended gallery.
- Move a text block and a locally uploaded PNG picture.
- Move with arrow keys and undo/redo object movement.
- Return to Draw after moving a picture and draw a stroke.

`node --test tests/*.test.mjs` also checks mouse/touch pointer events, cancelled
gestures, capture loss, layering, keyboard movement, coordinate persistence and
the existing room service.

Real iPad/iOS Safari, assistive technology, clipboard image import and native
file drops have not been verified on a physical device. Image import accepts
one PNG, JPEG or WebP under 15 MB; imported images are resized to fit 960×720.
PDF, remote embeds and video are outside this change. Audio recording and
microphone permissions are unchanged and were not exercised in this update.

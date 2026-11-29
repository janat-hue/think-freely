# Shared rooms and silent debate

The separate room service has been deployed at https://think-freely-rooms.jana-tabaskova.workers.dev . Its public health endpoint reports configured=true after the owner saved the host creation secret. The personal application points to this origin; the original health-check Worker and isolated adult pilot remain separate.

## Experience

The personal canvas, drawing tools, undo/redo, audio recording, editable projects and existing exports remain unchanged. Room controls are absent from the public application menu. The owner opens `?rooms=host` to create and manage rooms. Participants receive only `?rooms=join` and a room code; their screen has no room-creation form or host-key input. The host key is never copied into an invitation.

These URLs separate the interfaces, not server permissions: an unlisted host URL is not itself an authentication mechanism. Creating a room still requires the private host key already enforced by the Worker. The frontend and its source remain public, while room contents require their room-specific capabilities.

The separate room panel supports:

- Host chooses shared creations or silent debate, writes a question or selects one of Jana Tabášková’s original Plan B prompts.
- Host creates a room with a private host access key; participants enter the displayed 12-character invitation code, without accounts or names.
- Participants explicitly share written contributions, or an optional reduced JPEG of the current canvas with a description in creation mode. Personal text is copied only when requested. Audio and editable projects are never uploaded by this addition.
- Threaded written responses, optional English sentence starters and a private optional thinking note. No scores, timers, ranking or compulsory reflection. The room expiry is a technical retention limit, not a task deadline.
- Host can require approval (default) or choose immediate publication for live silent debate. Guests can see their own pending contributions; other pending work is host-only. Host can pause, approve, remove a thread, export approved shared work or close the room.

This supports Visible Evidence of Thinking, the author’s evolving model, without imposing a prescribed teaching sequence. The UI describes optional ways to contribute and reconsider, rather than measuring performance.

## Deployment when Cloudflare access is available

No Cloudflare dashboard sign-in is needed to review the code. Do not change the existing root `wrangler.jsonc` or `rooms/wrangler.jsonc`: they serve separate Workers.

1. Review this branch and run `node --test tests/room-model.test.mjs tests/room-router.test.mjs` with Node 24 or later.
2. In an authorized Cloudflare session for the intended account, deploy the new `think-freely-rooms` Worker using `wrangler deploy --config rooms/collaboration.wrangler.jsonc`. Check the account and applicable service plan before deployment; this change does not authorize a paid upgrade.
3. Set `ROOM_CREATOR_KEY` as a Cloudflare Worker secret using `wrangler secret put ROOM_CREATOR_KEY --config rooms/collaboration.wrangler.jsonc`. Choose at least 24 unpredictable characters; keep it out of GitHub, URLs, command arguments and source files. This is an application host key, not the Cloudflare API token or Google password. Only hosts need it.
4. Keep the explicit `ALLOWED_ORIGINS` list scoped to the GitHub Pages and Learning Menu origins actually used. Do not use `*`. The namespace requests EU jurisdiction. Confirm that the deployment succeeds with this binding.
5. Verify `/health`, create a room with fictional material and test a separate guest browser. Verify moderation, threaded responses, refresh, pause/resume, close, expiry and export. The room code grants invitation access; share it with the intended group only.
6. Put the returned HTTPS Worker origin (no path) in the public `rooms-config.js` `apiBase`. With an empty origin, the collaboration panel says it is disconnected and the personal application works normally.
7. Integrate the feature branch and verify GitHub Pages after deployment. Future application updates remain in this repository; no change to the Learning Menu external link is necessary.

The Worker uses a new `COLLAB_ROOMS` binding and `CollaborativeRoom` class; it neither reads nor migrates the older pilot’s rooms. There is no production migration of existing user content.

## Storage, access and limits

One Durable Object per random 60-bit room code serializes room operations through transactions. A host capability and separate participant capabilities are 256-bit random values. Only their SHA-256 hashes are stored. HTTP API calls require exact allowed origins. CORS is not authentication: creation additionally requires the host secret, and reading/posting requires a room-specific participant capability. Credentials and codes are never included in URLs by this UI. API responses have `Cache-Control: no-store`; automatic request logging is disabled in this configuration.

Room metadata and members are separate from contributions. Each contribution is stored as a separate entry under the Durable Object per-value limit. Limits: 60 guest sessions, 200 contributions including replies, 3,000 text characters, 500 image-description characters and a 95,000-character JPEG data URL. Image input is bounded at the server; do not treat it as a general media upload service. The server validates JPEG markers rather than decoding image contents. Display uses an image element with a data URL and text uses `textContent`, including the exported HTML. Images are resized/re-encoded by the client. No audio uploads.

Automatic refresh runs every six seconds while the panel and document are visible. An unchanged revision does not resend the contributions. Manual refresh is also available. The UI does not announce the entire board every six seconds and restores focus when a refreshed board retains the same action. This is polling, not simultaneous editing of one canvas: participants publish separate creations and build on them with replies.

A per-participant one-second posting limit and room caps limit accidental floods. The creation secret prevents anonymous room creation. There is no claim of comprehensive DDoS or automated-abuse protection; add service-level limits if the deployment’s usage requires them. Do not put a creation key on a public classroom screen.

Active contents expire after two hours or are removed on host close. Expired/closed codes retain only an inaccessible tombstone, preventing code reuse. Provider-managed backups may persist according to Cloudflare’s storage policy; active-data deletion is not a promise of instant backup erasure. Room access credentials stay in page memory only. Reloading or closing the tab loses that device’s capability; a guest can rejoin (consuming another guest slot), while a host must keep the original tab open to retain moderation. Export approved work before leaving. Nothing is stored in cookies or local/session storage by this addition.

## Verification and remaining checks

`tests/room-model.test.mjs` checks authorization, pending-work visibility, reply permissions, moderation, expiry, content limits, concurrency, atomic deletion and idempotent retries using an in-memory transactional adapter. `tests/room-router.test.mjs` runs the actual router with a stub for Cloudflare’s base class and checks origins, HTTP methods, creation gating and room isolation. These do not by themselves certify production Durable Object behavior.

Verification in this change: all 23 model/router tests passed, JavaScript syntax checks passed, and Wrangler 4.169.1 bundled the new Worker in a dry run. A browser check confirmed that the disconnected room panel opens/closes, original writing persists and Board tools still opens.

The local workerd smoke test could not start: this environment returned `uv_interface_addresses ... Unknown system error 1`. The owner then deployed the actual service. Live HTTP checks confirmed configured=true, the expected GitHub Pages CORS headers, and an expected room-not-found response through the Durable Object binding. A two-participant live room test still requires a host-created room; the private creation key was not requested or read by the agent. Two physical devices, iOS Safari, microphone regression and assistive technology testing remain outstanding. No WCAG certification is claimed. New controls use the app’s shared variables, labels, focus styles and responsive layout. English is retained as in the existing application; the Learning Menu’s separate multilingual wrapper is unchanged.

Official implementation references: https://developers.cloudflare.com/durable-objects/api/alarms/ and https://developers.cloudflare.com/durable-objects/api/sqlite-storage-api/ .

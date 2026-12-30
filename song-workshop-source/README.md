# Song workshop — isolated stage-six experiment

Run `npm run build` and `npm test` from this directory. Uses the existing application song catalog, official YouTube player, piano samples, keyboard and pitch detector. No changes to the application repository.

Published route: `/harmonic-separation-lab/song-workshop/`.

The initial experiment uses the user-specified YouTube recording and sections of ככה וככה. Bass and quality can be entered and checked independently. Optional bass singing uses the existing ±40-cent detector and 650 ms hold; it never gates answer entry. Recording and piano playback block singing recognition to avoid counting speaker output. The user must pause the recording to sing. No bass stem, isolated original chord, or inferred timing is synthesized from the song. Auditioning learner chords uses the existing piano at neutral two-second spacing because the catalog has no verified chord timestamps or tempo.

Answers and completion are stored only in `harmonic-lab-song-workshop-v1`; application progress keys are untouched. The original iframe remains connected when changing sections; changing sections pauses and seeks without autoplay. On desktop and mobile, the same piano lives in a collapsible fixed check dock. Its measured height reserves space beneath the page; auditioning and folding preserve the selected note and live player.

Tests use a mocked official YouTube API and synthetic microphone sine waves. They verify both sections end-to-end, independent bass/color feedback, optional singing, playback exclusion, phone/desktop layout, no autoplay, retained iframe identity, isolated persisted progress and active-card-only entry. Actual YouTube availability, microphone permissions and phone ergonomics require manual online testing.

The recording timeline has draggable A/B loop markers, a highlighted selected region, visible timestamps, 44px touch handles, pointer capture and keyboard adjustment (arrows: 0.1s, Shift+arrows: 1s). A cannot cross B. The simplified player has one primary play/pause toggle, speed, timeline, five-second jumps and the loop toggle; numeric precision and duplicate playback controls are removed. A stays left of B; near-coincident labels stagger to avoid overlap. The external YouTube link is shown only on errors, and the official embedded player stays visible. Moving markers does not start playback. Tests cover drag, bounds, keyboard editing, loop playback and section changes.

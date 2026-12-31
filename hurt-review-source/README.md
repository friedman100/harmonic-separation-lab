# Hurt — isolated full-sequence review

A separate lab route, `/harmonic-separation-lab/hurt-review/`. Does not change the production song catalog or song workshop route.

Only chord symbols supplied by the user in their screenshot are included. No lyrics are copied. Verse rows have 7, 6, 6, 6 chord positions (25 total); chorus has four rows of four (16 total). Repeats and final changes are retained. The intro is not a separate exercise here.

Every row remains visible as a compact overview; only the selected row's full answer cards expand. Chord selection, piano audition, inserting into the active slot, physical keyboard controls, optional microphone singing, row checks, per-card checks, full-part checks and row answer playback reuse the established workshop behavior. The piano is docked and open by default on desktop and mobile.

The YouTube source is the user-supplied `8AHCfZTRGiI`, through the official visible IFrame API only. No audio is downloaded or extracted. Section timestamps have NOT been supplied, so `start` and `end` are null with `untimed:true`. Changing verse/chorus pauses playback and preserves its current position; it does not claim to seek to a known section. The user manually locates a section and sets A/B. Once metadata loads, A/B initially cover the full recording, with repetition off. No guessed section boundaries are used.

Progress uses only `harmonic-lab-hurt-review-v1`, separate from all real app and other lab keys. Refresh resumes answers for each part; the active part initially opens the verse. Build with `npm run build`, test with `npm test` from this source directory.

The tests exercise both full parts end-to-end for desktop and phone, check repeated chords and final changes, row selection, partial checks, isolated storage and untimed playback/loop behavior, using a mocked YouTube API. Actual recording availability and the yet-undefined section timing still need manual review.

# Hurt — continuous practice chart (isolated lab)

Route: `/harmonic-separation-lab/hurt-review/`. This experiment changes neither the production app nor its song catalog. No lyrics, additional sections or inferred recording timestamps are included.

The chart follows only user-supplied material: intro (Am–C–D repeated twice, 6 positions), first verse (25 positions from the screenshot), and first chorus (16 positions). All three sections are visible together, as nine chart rows. Repeated chords remain independent answer slots. There is one shared editor, one microphone graph and one existing piano DOM node in the fixed check dock. On desktop the editor and piano sit side by side; on phones they stack. No section jump changes the recording position or starts playback.

The user defined the intro and verse as one whole-bar chord followed by two half-bar chords, and the chorus as a whole bar per chord. The chart therefore has 4 intro bars + 17 verse bars + 16 chorus bars, numbered continuously. No meter or tempo was inferred. Row answer playback uses a neutral two seconds per bar and preserves those supplied whole/half proportions; it plays the learner's actual roots and qualities.

Each slot, row or section can be checked. The final success dialog opens only after all 47 basses and qualities have been checked and are correct. Section summaries show progress without forcing screen transitions. Keyboard-computer input, arrows, Enter insertion, deletion, optional singing, official YouTube controls, A/B dragging and open-by-default folding piano remain available.

The recording is the user-provided YouTube ID `8AHCfZTRGiI`, using the visible official IFrame API only. No audio is fetched, extracted or stored. Section timestamps remain null (`untimed:true`); the learner locates recording passages manually with A/B. This is a chart of the supplied opening material, not a claim to cover the rest of the song.

Storage: `harmonic-lab-hurt-chart-v1`, independent of old lab progress and all production app keys. Reload preserves the selected chart slot and answers. Build with `npm run build` and test with `npm test` from this directory. Tests use mocked YouTube and sample playback, covering phone/desktop full completion, bar proportions, independent repeats, progress restore, keyboard entry across section boundaries, iframe/piano identity and no autoplay. Live YouTube availability, microphone ergonomics and absolute section timing require manual review.

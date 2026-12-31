# CHANGELOG

## [0.3.4](https://github.com/transcriptaze/yam/releases/tag/v0.3.4) - 2026-11-03

### Updated
1. Fixed 6/8 section default clicks.
2. Reworked worklet to fade-in/out **much** more gently.
3. Reworked logic to reshuffle tracks on visibility change + interval.
4. Reworked track, section and subsections pads for script/worklet.


## [0.3.4](https://github.com/transcriptaze/yam/releases/tag/v0.3.4) - 2026-09-03

### Added
1. Add sparklines to metronome UI.

### Updated
1. Added explicit position-anchors for popovers (browser behaviour change).
2. Fixed NaN bug in audio fadeIn/fadeOut on start/stop.
3. Optimised audio render.


## [0.3.3](https://github.com/transcriptaze/yam/releases/tag/v0.3.3) - 2026-10-16

### Updated
1. Added explicit position-anchors for popovers (browser behaviour change).
2. Reworked WebAudio node/worklet so to compile tracks outside of the worklet to an executable
   script that is executed by a VM in the worklet in real-time.


## [0.3.2](https://github.com/transcriptaze/yam/releases/tag/v0.3.2) - 2026-07-23

### Added
1. Added user defined tags to tracks.

### Updated
1. Fixed _reset_ bug that was not clearing the _WebAudio_ track.


## [0.3.1](https://github.com/transcriptaze/yam/releases/tag/v0.3.1) - 2026-06-25

### Added
1. Added ability to export to a click-track.


## [0.3.0](https://github.com/transcriptaze/yam/releases/tag/v0.3.0) - 2026-05-26

### Added
1. Captured, stored and displayed statistics for tracks and playlists.

### Updated
1. Fixed BPM, loop, ding, pulse initialisation from track.
2. Fixed time signature override for tracks.
3. Simplified UUIDv4 generator.


## [0.2.0](https://github.com/transcriptaze/yam/releases/tag/v0.2.0) - 2026-04-14

### Added
1. Dark mode.

### Updated
1. Fixed BPM cascade update bug in editor sections.
2. Fixed loop not enabled after editing track.
3. Fixed deleted tracks visible in _add-tracks_.
4. Fixed _click_outside_ for _add-tracks_ in landscape.
5. Explicity stopped playing when changing playlists.
6. Fixed displayed bars for anacrusis without count-in.


## [0.1.0](https://github.com/transcriptaze/yam/releases/tag/v0.1.0) - 2026-02-16

### Added
1. Go executable with embedded HTML.
2. _random_ tracks in playlist.

### Updated
1. Fixed missing 'ding' when saving changed track.
2. Fixed pads not updated on edit+save.
3. Fixed 'grab' handle visible when creating a new playlist from a collapsed list.
4. Fixed landscape mode (mobile).


## [0.0.0](https://github.com/transcriptaze/yam/releases/tag/v0.0.0) - 2025-11-14

1. Initial release.

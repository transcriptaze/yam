# Notes

## WebAudio
1. Web audio cannot decode a header only WAV file (seems to absolutely require the data chunk).
2. AudioWorklet block size
    - https://github.com/WebAudio/web-audio-api/issues/1503
    - https://github.com/emscripten-core/emscripten/pull/22681
3. [Profiling real-time audio workloads in Firefox](https://blog.paul.cx/post/profiling-firefox-real-time-media-workloads)
4. renderSizeHint/renderQuantumSize
    - https://chrome-platform-showcase.com/v151/webaudio-configurable-render-quantum/audio-worklet-quantum
    - https://chrome-platform-showcase.com/v145/webaudio-configurable-render-quantum/render-size-explorer
    - https://dev.classmethod.jp/en/articles/chrome-153-webaudio-render-size-hint-latency



## git
1. https://24ways.org/2013/keeping-parts-of-your-codebase-private-on-github/


## Bravura
1. [BravuraText.otf (opentype) doesn't load in browsers](https://github.com/steinbergmedia/bravura/issues/72)
2. [How to use the music font Bravura Text?](https://stackoverflow.com/questions/34559025/how-to-use-the-music-font-bravura-text)


## Android
1.  https://developer.chrome.com/docs/devtools/remote-debugging
2.  https://stackoverflow.com/questions/37256331/is-it-possible-to-open-developer-tools-console-in-chrome-on-android-phone
3.  https://github.com/liriliri/eruda
4.  https://stackoverflow.com/questions/37256331/is-it-possible-to-open-developer-tools-console-in-chrome-on-android-phone
3.  https://stackoverflow.com/questions/14530734/handle-both-mouse-and-touch-events-on-touch-screens
5.  https://www.slingacademy.com/article/combine-touch-and-pointer-events-for-universal-input-in-javascript
6.  https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events/Multi-touch_interaction
7.  https://www.sitepoint.com/unifying-touch-and-mouse-with-pointer-events
8.  https://www.smashingmagazine.com/2022/03/guide-hover-pointer-media-queries
9.  https://support.google.com/chrome/thread/18609718/how-to-get-drag-drop-working-with-touch-screen-working-on-latest-version-of-chrome
10.  https://github.com/pixijs/pixijs/issues/6038
11. https://developer.chrome.com/blog/pointer-events
12. https://w3c.github.io/pointerevents/#the-touch-action-css-property
13. https://javascript.info/pointer-events
14. BPM knob
    - dx/20, dy/10 is nice and precise
    - dx/10, dy/5  is a reasonable compromise
    - https://github.com/w3c/pointerevents/issues/346
15. Thin white line at top of page in fullscreen mode.
16. https://stackoverflow.com/questions/76026292/why-is-window-innerheight-incorrect-until-i-tap-chrome-android
17. https://issues.chromium.org/issues/41489650
18. Google "Android Chrome website shortcut window height bug"
19. https://css-tricks.com/the-trick-to-viewport-units-on-mobile/
20. https://www.joshwcomeau.com/snippets/css/full-height


## Control knob
1. https://github.com/jherrm/knobs
2. https://www.smashingmagazine.com/2022/03/guide-hover-pointer-media-queries/
3. https://www.gearpatrol.com/audio/rotel-dx-3-headphone-amplifier/


## Thumbwheel
1. https://www.betatronix.com/thumbwheels


## SoundBrenner
1. https://play.google.com/store/apps/details?id=com.soundbrenner.pulse
2. Intrusive nag screen
3. Audio glitch
4. Cost of subscription
5. v1.31 redesign is awful


## Metronomerous
1. https://play.google.com/store/apps/details?id=mh.knoedelbart.metronomerous
2. Truly awful UI


## Steampunk Metronome
1. https://www.steampunkmetronome.com/
2. Very limited
3. Tap doesn't work very well
4. Volume knob is impossibly sensitive
5. Incremental BPM ?? Ewww ...
6. Click sound is tinny 
7. Only single indicator
8. Nice graphics though
9. Pro version is very affordable (USD 2.99)


## Metronome Beats
1. Pro version is affordable (USD 11.99)
2. Featureful
   - tempo trainer
   - drum patterns
3. Default click is a bit tinny
4. Pleasant drum sounds
5. Tap is usable but ..
6. Usable - but short of being seduceware


## Strobe Tuner
1. Tuner is **awesome**
2. Metronome is **really** basic


## Metronome Online
1. https://www.metronomeonline.com/
2. Very basic
3. NaN ??


## Moises Metronome Online
1. https://moises.ai/features/metronome-online/


## [PolyNome](https://polynome.net)
1. Drummer focused
2. iOS only

## [Metpro34](https://metpro34.com)
1. Very basic.

## [FlashMetro]
1. Existential Audio (Blackhole)
2. https://apps.apple.com/us/app/flash-metro/id1490359765
3. USD 1.99


## Other
1. https://jevontane.com/metrobars
2. http://wellhoefer.info/metro
3. https://www.onlinemetronome.app
4. https://guitarapp.com/metronome.html
5. https://openprocessing.org/sketch/1514409
6. https://github.com/vincentsijben/bpm-timings-for-processing
7. https://github.com/cwilso/metronome
8. (4 Smart Devices Controlled by Touch, Not Screens or Apps)[https://www.yankodesign.com/2025/11/01/4-smart-devices-controlled-by-touch-not-screens-or-apps]


## UX
1. [Are we stuck with the same Desktop UX forever?](https://www.youtube.com/watch?v=1fZTOjd_bOQ)


## References
1. https://stackoverflow.com/questions/10588607/tutorial-for-html5-dragdrop-sortable-list 
2. https://github.com/timruffles/mobile-drag-drop
3. https://music.stackexchange.com/questions/79589/metronome-time-question
4. https://music.stackexchange.com/questions/139650/lilypond-midi-with-metronome
5. https://music.stackexchange.com/questions/70031/sweep-picking-with-metronome?rq=1
6. https://music.stackexchange.com/questions/91171/bar-counting-metronome
7. https://music.stackexchange.com/questions/1683/what-should-i-look-for-in-a-good-metronome
8. https://music.stackexchange.com/questions/131430/metronome-with-built-in-microphone


### 6/8
- https://www.reddit.com/r/pianolearning/comments/13k96g1/how_do_you_set_metronome_for_68
- https://www.reddit.com/r/musictheory/comments/d1mqjo/help_me_understand_68_time_signature
- https://music.stackexchange.com/questions/61139/how-to-count-6-8
- https://tinachristieflute.com/music-theory-for-flutists/counting-rhythms/counting-with-a-system-6-8-time
- https://music.stackexchange.com/questions/98971/how-would-i-convert-6-8-dotted-crotchet-66-to-a-6-8-regular-crotchet-value

### Packaging
- https://www.npmjs.com/package/rollup-plugin-web-worker-loader
- https://github.com/hughrawlinson/rollup-audio-worklet-demo


## Fun stuff

### Halloween theme
      - black and purple
      - little pumpkin beats
          - bats
          - skulls
          - tombstones
      - full moon + witch knob
      - cobwebs
      - screams
      - zombies

### April 1st 
      - weird theme, weird BPM
      - googley eyes/eye rolls
      - dog barks
      - farmyard noises
      - Dali 'Persistence of Memory'
      - hiccoughs
      - squeaky hamster wheel
      - reversed/mirrored/upside-down
      - wind up clock spring before you can use it
      - 3D printed with layer lines + dimensionally inaccurate controls
      - left-handed day (everything reversed including ticks i.e. tock-tock-tock-tick)
      - https://www.youtube.com/watch?v=-OG87X6XSWU

### Pi day
      - 3.1418:4 time
      - pie beats
      - geometry knob
      - https://www.youtube.com/watch?v=-OG87X6XSWU&pp=ugUEEgJlbg%3D%3D

### Other
      - Tinariwen theme
      - Footrot Flats (dog chasing sheep - or vice versa, barking)
      - WIP (half erased pencil sketch, coffee stains)
      - PPC (pink pony club theme)
      - Steampunk!!!
      - Canada Day (maple leaf pads)
      - "3D" red/green or the dots thing
      - Industrial theme
          - https://hackaday.com/wp-content/uploads/2025/05/industrial-design-keeb.webp
      - https://www.youtube.com/watch?v=q3OuCR0EpGo

import { engine } from './audio/engine.js'
import { Offline } from './audio/offline.js'
import * as models from './models/models.js'
import { pads } from './mvc/mvc.js'
import * as datastore from './datastore/datastore.js'
import * as fs from './fs.js'
import { state } from './state.js'
import { settings } from './settings.js'
import * as statistics from './statistics/statistics.js'
import * as log from './log.js'
import { DEFAULT, EVENTS, INF } from './constants.js'

const LOGTAG = 'YAM'
let DEBUG = false
let ERROR = null
let lastSeen = Date.now()

const widgets = {
  info: document.querySelector('yam-info'),
  timeSignature: document.querySelector('div.metrics yam-time-signature'),
  mm: document.querySelector('div.metrics yam-mm'),
  loop: document.querySelector('yam-loop'),
  ding: document.querySelector('yam-ding'),
  knob: document.querySelector('yam-knob'),
  wheel: document.querySelector('yam-wheel'),
  metronome: document.querySelector('yam-metronome'),
  playlists: document.querySelector('yam-playlists'),
  tracks: document.querySelector('yam-playlist-tracks'),
  editor: document.querySelector('yam-editor'),
  windmill: document.querySelector('div.windmill'),
  sparklines: document.querySelector('yam-sparklines'),
}

export function initialise() {
  // ... initialise WebAudio
  const webaudio = !!(window.AudioContext || window.webkitAudioContext || window.mozAudioContext)

  if (!webaudio) {
    window.location = '/unsupported.html'
    return
  }

  // ... attach event handlers
  rewire()

  // ... restore session
  settings.restore()

  engine.BPM = settings.BPM
  engine.timeSignature = settings.timeSignature
  engine.pulse = settings.pulse
  engine.volume = settings.volume
  engine.soundset = settings.soundset

  state.initialise(settings)

  pads.set({
    timeSignature: state.timeSignature,
    pulse: state.pulse,
    pads: null,
  })

  widgets.timeSignature.timeSignature = state.timeSignature
  widgets.timeSignature.track = null

  widgets.mm.pulse = state.pulse
  widgets.mm.BPM = state.BPM
  widgets.mm.track = null

  widgets.loop.loop = state.loop
  widgets.loop.loops = {
    loops: INF,
    count: 0,
  }

  widgets.ding.ding = state.ding
  widgets.ding.track = null

  widgets.knob.BPM = state.BPM
  widgets.knob.tempo = null

  widgets.wheel.BPM = state.BPM
  widgets.wheel.tempo = null

  // ... initialise playlists, tracks and statistics
  Promise.all([models.playlists.restore(), models.tracks.restore(), statistics.restore()])
    .then(([playlists, tracks, statistics]) => {
      playlists.forEach((playlist) => playlist.initialise())
      widgets.playlists.initialise(playlists, tracks)

      // ... playlist in URL?
      const params = new URLSearchParams(`${window.location.search}`)
      if (params.has('playlist')) {
        const playlist = params.get('playlist')

        playlists.forEach((v) => {
          if (v.title === playlist || v.UUID === playlist) {
            settings.playlist = v.UUID
          }
        })
      }

      widgets.playlists.selected = {
        playlist: settings.playlist,
        track: null,
      }

      const playlist = models.playlists.playlist(settings.playlist)

      playlist?.select(null)

      widgets.metronome.bof = playlist?.BOF ?? true
      widgets.metronome.eof = playlist?.EOF ?? true
      widgets.tracks.playlist = { playlist: playlist, selected: null }
      widgets.sparklines.statistics = statistics

      models.playlists.prune(models.tracks.tracks)
      models.tracks.prune(models.playlists)
    })
    .catch((err) => warnf(err))

  // ... setup audio engine
  engine.addEventListener(EVENTS.PLAYING, (event) => onPlaying(event), false)
  engine.addEventListener(EVENTS.STOPPED, (event) => onStopped(event), false)
  engine.addEventListener(EVENTS.CLICK, (event) => onClick(event.detail), false)
  engine.addEventListener(EVENTS.RECORDING, (event) => onRecording(event.detail), false)
  engine.addEventListener(EVENTS.PADS, (event) => onPads(event.detail), false)

  widgets.metronome.enabled = true

  const href = `${window.location.href}`
  const matches = href.match(/(?:.*)(#.*)$/)

  if (matches != null && matches.length == 2) {
    const fragment = matches[1]

    if (fragment === '#playlist') {
      show('playlist')

      window.history.replaceState({}, '', '/index.html')
    }
  }
}

export function reset() {
  const UUID = state.playlist
  const playlist = models.playlists.playlist(UUID)
  const selected = playlist?.selected
  const track = models.tracks.track(selected)

  const f = () => {
    pads.set({
      timeSignature: state.timeSignature,
      pulse: state.pulse,
      pads: null,
    })

    widgets.info.title = state.title
    widgets.timeSignature.timeSignature = state.timeSignature
    widgets.mm.pulse = state.pulse
    widgets.mm.BPM = state.BPM
    widgets.knob.BPM = state.BPM
    widgets.wheel.BPM = state.BPM

    engine.timeSignature = state.timeSignature
    engine.pulse = state.pulse
    engine.BPM = state.BPM
  }

  // ... revert selected track changes
  if (selected != null && track != null && state.modified) {
    state.reset({ title: track.title, BPM: track.BPM, timeSignature: track.timeSignature, pulse: track.pulse })
    f()
    return
  }

  // ... clear selected track
  if (selected != null) {
    playlist?.select(null)
    f()
    return
  }

  // ... revert to stored settings
  const saved = { title: '', BPM: settings.BPM, timeSignature: settings.timeSignature, pulse: settings.pulse }
  if (!state.equals(saved)) {
    state.reset(saved)
    f()
    return
  }

  // ... revert to defaults
  state.reset({ title: '', BPM: 120, timeSignature: '4:4', pulse: 'quarter' })

  f()

  settings.BPM = state.BPM
  settings.timeSignature = state.timeSignature
  settings.pulse = state.pulse
  settings.playlist = state.playlist
  settings.save()
}

export function show(page) {
  const toolbar = document.querySelector('toolbar')
  const metronome = document.querySelector('div.metronome')
  const playlists = document.querySelector('div.playlists')
  const editor = document.querySelector('div.editor')

  if (page === 'metronome') {
    toolbar.classList.add('metronome')
    toolbar.classList.remove('playlist')
    toolbar.classList.remove('editor')

    metronome.classList.remove('hidden')
    playlists.classList.add('hidden')
    editor.classList.add('hidden')
  }

  if (page === 'playlist') {
    toolbar.classList.remove('metronome')
    toolbar.classList.add('playlist')
    toolbar.classList.remove('editor')

    metronome.classList.add('hidden')
    playlists.classList.remove('hidden')
    editor.classList.add('hidden')
  }

  if (page === 'editor') {
    toolbar.classList.remove('metronome')
    toolbar.classList.remove('playlist')
    toolbar.classList.add('editor')

    metronome.classList.add('hidden')
    playlists.classList.add('hidden')
    editor.classList.remove('hidden')
  }
}

export function load() {
  const store = (object) => {
    if (object != null) {
      models.playlists.load(object.playlists, object.tracks)
      models.tracks.load(object.tracks)

      models.playlists.save()
      models.tracks.save()

      state.selected = {
        playlist: DEFAULT.UUID,
        track: null,
      }

      settings.playlist = DEFAULT.UUID
      settings.save()

      widgets.playlists.initialise(models.playlists.playlists, models.tracks.tracks)

      // FIXME pads
      pads.initialise({
        timeSignature: state.timeSignature,
        pulse: state.pulse,
        track: null,
      })

      widgets.info.title = state.title
      widgets.info.track = null

      widgets.timeSignature.timeSignature = state.timeSignature
      widgets.timeSignature.track = null

      widgets.mm.pulse = state.pulse
      widgets.mm.BPM = state.BPM
      widgets.mm.timeSignature = state.timeSignature
      widgets.mm.track = null

      widgets.ding.track = null

      widgets.playlists.selected = {
        playlist: DEFAULT.UUID,
        track: null,
      }

      engine.stop()
      engine.track = null
      widgets.editor.track = null
    }
  }

  const callback = (filename, object, err) => {
    const dialog = document.querySelector('dialog.import')
    const msg = dialog.querySelector('p.message')
    const ok = dialog.querySelector('button[value="ok"]')
    const cancel = dialog.querySelector('button[value="cancel"]')

    if (!!object && !err) {
      ok.disabled = false
      dialog.classList.remove('error')
      msg.textContent = filename ? `Import tracks from '${filename}'?` : `Import tracks from YAM file?`
    } else {
      ok.disabled = true
      dialog.classList.add('error')

      if (!err) {
        msg.textContent = filename ? `'${filename}' is not a valid YAM file` : `Invalid YAM file!`
      } else {
        msg.textContent = filename ? `Error loading file '${filename}'` : `Error loading YAM file!`
      }
    }

    ok.addEventListener('click', (event) => {
      event.preventDefault()
      dialog.close('ok')
    })

    cancel.addEventListener('click', (event) => {
      event.preventDefault()
      dialog.close('cancel')
    })

    dialog.addEventListener('close', () => {
      if (dialog.returnValue === 'ok') {
        store(object)
      }

      return true
    })

    dialog.showModal()
  }

  fs.load(callback)
}

export function save() {
  const object = {
    playlists: models.playlists.object,
    tracks: models.tracks.object,
  }

  fs.save(object)
}

export function record() {
  const button = document.querySelector('#record')

  button.classList.toggle('armed')

  if (!button.classList.contains('armed')) {
    button.classList.remove('recording')
  }

  engine.record(button.classList.contains('armed'))
}

export function onVisibility(state) {
  if (state === 'visible') {
    const interval = Math.max(0, settings.randomise ?? 30)
    const dt = Math.max(0, Math.floor(Date.now() - (lastSeen ?? 0)) / 60000)

    if (interval > 0 && dt > interval) {
      models.playlists.reshuffle()
    }
  }

  lastSeen = Date.now()
}

export async function requestWakeLock() {
  const button = document.querySelector('#wakelock')

  state.requestWakeLock(button)

  document.addEventListener('visibilitychange', async (_e) => {
    if (document.visibilityState === 'visible') {
      state.requestWakeLock(button)
    }
  })
}

export async function toggleWakeLock() {
  const button = document.querySelector('#wakelock')

  state.toggleWakeLock(button)
}

export async function toggleTheme() {
  const theme = document.documentElement.getAttribute('data-theme')

  if (theme === 'default') {
    document.documentElement.setAttribute('data-theme', 'dark')
    settings.theme = 'dark'
  } else {
    document.documentElement.setAttribute('data-theme', 'default')
    settings.theme = 'default'
  }

  settings.save()
  widgets.sparklines.refresh()
}

export async function toggleDebug() {
  const bug = document.querySelector('#debug')

  bug.classList.toggle('enabled')

  if (bug.classList.contains('enabled')) {
    engine.debug = true
  } else {
    engine.debug = false
  }
}

export function onError(err) {
  console.error('ERROR', err)

  ERROR = err

  document.querySelector('#about').classList.add('hidden')
  document.querySelector('#oops').classList.remove('hidden')
  document.querySelector('#oops').title = `${err.message}`
}

export async function showError() {
  if (ERROR != null) {
    try {
      const msg = JSON.stringify(ERROR, null, '  ')

      alert(msg)
      await navigator.clipboard.writeText(msg)
    } catch (err) {
      console.error(err)
    }
  }

  document.querySelector('#about').classList.remove('hidden')
  document.querySelector('#oops').classList.add('hidden')
}

export function debug() {
  DEBUG = !DEBUG

  throw new Error('ooops')
}

// wire up event handlers
function rewire() {
  const knob = document.querySelector('yam-knob')
  const wheel = document.querySelector('yam-wheel')
  const timeSignature = document.querySelector('yam-time-signature')
  const info = document.querySelector('yam-info')

  timeSignature.addEventListener('change', (e) => onTimeSignature(e))
  widgets.mm.addEventListener('change', (e) => onMM(e))
  widgets.loop.addEventListener('change', (e) => onLoop(e))
  widgets.ding.addEventListener('change', (e) => onDing(e))

  knob.addEventListener('change', () => onKnob(false))
  knob.addEventListener('changed', () => onKnob(true))
  wheel.addEventListener('change', () => onWheel(false))
  wheel.addEventListener('changed', () => onWheel(true))

  widgets.playlists.addEventListener('new', (e) => onPlaylistNew(e))
  widgets.playlists.addEventListener(EVENTS.SHUFFLE_PLAYLISTS, (e) => onPlaylistsShuffled(e))
  widgets.playlists.addEventListener(EVENTS.SELECT_PLAYLIST, (e) => onPlaylistSelect(e))
  widgets.playlists.addEventListener(EVENTS.DELETE_PLAYLIST, (e) => onPlaylistDelete(e))
  widgets.playlists.addEventListener(EVENTS.PLAYLIST_STATISTICS, (e) => onPlaylistStatistics(e))
  widgets.playlists.addEventListener(EVENTS.TRACK_SELECT, (e) => onTrackSelect(e))
  widgets.playlists.addEventListener(EVENTS.TRACK_STATISTICS, (e) => onTrackStatistics(e))
  widgets.playlists.addEventListener(EVENTS.TRACK_WAV, (e) => onTrackWAV(e))

  widgets.tracks.addEventListener(EVENTS.TRACK_SELECT, (e) => onTrackSelect(e))
  widgets.tracks.addEventListener(EVENTS.TRACK_STATISTICS, (e) => onTrackStatistics(e))
  widgets.tracks.addEventListener(EVENTS.TRACK_WAV, (e) => onTrackWAV(e))

  widgets.editor.addEventListener(EVENTS.EDIT_SAVE, (e) => onEdited(e))

  info.addEventListener('change', (e) => onTitle(e))
  info.addEventListener('save', (e) => onSave(e))

  widgets.metronome.addEventListener(EVENTS.PLAY, () => onPlay())
  widgets.metronome.addEventListener(EVENTS.STOP, () => onStop())
  widgets.metronome.addEventListener(EVENTS.BACK, () => onBack())
  widgets.metronome.addEventListener(EVENTS.NEXT, () => onNext())

  state.addEventListener('change', (e) => onStateModified(e))

  models.playlists.addEventListener(EVENTS.PLAYLIST_SELECTED, (e) => onPlaylistSelected(e))
  models.playlists.addEventListener(EVENTS.PLAYLIST_CHANGED, (e) => onPlaylistChanged(e))
  models.playlists.addEventListener(EVENTS.PLAYLIST_TRACK_DELETED, (e) => onPlaylistTrackDeleted(e))
  models.playlists.addEventListener(EVENTS.PLAYLIST_TRACK_MUTED, (e) => onMuted(e, true))
  models.playlists.addEventListener(EVENTS.PLAYLIST_TRACK_UNMUTED, (e) => onMuted(e, false))
  models.playlists.addEventListener('added', (e) => onPlaylistAdded(e))
  models.playlists.addEventListener('deleted', (e) => onPlaylistDeleted(e))

  document.addEventListener('keydown', (e) => onKeyDown(e))
}

function onPlaying() {
  widgets.metronome.onPlaying()
}

function onStopped() {
  widgets.metronome.onStopped()
}

function onClick(state) {
  pads.click(state)

  widgets.info.redraw(state)
  widgets.timeSignature.redraw(state)
  widgets.mm.redraw(state)
  widgets.knob.redraw(state)
  widgets.wheel.redraw(state)
  widgets.loop.redraw(state)
}

function onRecording(e) {
  const button = document.querySelector('#record')

  if (e.state === 'recording') {
    button.classList.add('recording')
  } else {
    button.classList.remove('recording')
  }

  if (e.state === 'done') {
    // ... disarm
    button.classList.remove('armed')
    engine.record(false)

    // ... save
    const track = models.tracks.track(state.track)
    const dialog = document.querySelector('dialog.save')
    const ok = dialog.querySelector('button[value="ok"]')
    const cancel = dialog.querySelector('button[value="cancel"]')

    const onOk = (event) => {
      event.preventDefault()
      dialog.close('ok')
    }

    const onCancel = (event) => {
      event.preventDefault()
      dialog.close('cancel')
    }

    ok.addEventListener('click', onOk, { once: true })
    cancel.addEventListener('click', onCancel, { once: true })

    dialog.addEventListener(
      'close',
      () => {
        if (dialog.returnValue === 'ok') {
          if (track == null) {
            fs.saveRecording(`YAM`, e.audio)
          } else {
            fs.saveRecording(track.title, e.audio)
          }
        }

        ok.removeEventListener('click', onOk)
        cancel.removeEventListener('click', onCancel)

        return true
      },
      { once: true },
    )

    dialog.showModal()
  }
}

function onPads(e) {
  if (e.track === state.track) {
    pads.set({
      timeSignature: state.timeSignature,
      pulse: state.pulse,
      pads: e.pads,
    })
  }
}

function onKeyDown(event) {
  if (event.key === ' ') {
    const f = (el) => (el?.shadowRoot?.activeElement ? f(el.shadowRoot.activeElement) : el)
    const active = f(document.activeElement)
    const tag = `${active?.tagName}.${active?.type}`.toLowerCase()
    const ignore = ['input.text', 'input.checkbox', 'input.number']

    if (!ignore.includes(tag)) {
      event.preventDefault()
      engine.toggle()
    }
  }
}

function onTimeSignature() {
  const timeSignature = widgets.timeSignature.timeSignature

  state.timeSignature = timeSignature

  pads.set({
    timeSignature: state.timeSignature,
    pulse: state.pulse,
    pads: null,
  })

  widgets.mm.timeSignature = timeSignature
  engine.timeSignature = timeSignature

  if (state.track === '') {
    settings.timeSignature = timeSignature
    settings.save()
  }
}

// FIXME only update changed field
function onMM() {
  const pulse = widgets.mm.pulse
  const BPM = widgets.mm.BPM

  state.MM = { BPM, pulse }

  pads.set({
    timeSignature: state.timeSignature,
    pulse: state.pulse,
    pads: null,
  })

  widgets.knob.BPM = BPM
  widgets.wheel.BPM = BPM

  engine.BPM = state.BPM
  engine.pulse = state.pulse

  if (state.track === '') {
    settings.BPM = state.BPM
    settings.pulse = state.pulse
    settings.save()
  }
}

function onLoop(event) {
  state.loop = event.detail.loop
  engine.loop = state.loop
}

function onDing(event) {
  state.ding = event.detail.ding
  engine.ding = state.ding
}

// 'changed' is true on mouse-up
function onKnob(changed) {
  const BPM = widgets.knob.BPM

  state.BPM = BPM
  widgets.mm.BPM = BPM
  widgets.wheel.BPM = BPM
  engine.BPM = BPM

  if (state.track === '' && changed) {
    settings.BPM = state.BPM
    settings.save()
  }
}

// 'changed' is true on mouse-up
function onWheel(changed) {
  const BPM = widgets.wheel.BPM

  state.BPM = BPM
  widgets.mm.BPM = BPM
  widgets.knob.BPM = BPM
  engine.BPM = state.BPM

  if (state.track === '' && changed) {
    settings.BPM = state.BPM
    settings.save()
  }
}

function onTitle(event) {
  const title = `${event.detail.title}`.trim()
  const info = document.querySelector('yam-info')

  state.title = title
  info.modified = state.modified
}

function onPlay() {
  engine.play()
}

function onStop() {
  engine.stop()
}

function onBack() {
  const UUID = state.playlist
  const playlist = models.playlists.playlist(UUID)

  if (playlist != null) {
    playlist.back()
  }
}

function onNext() {
  const UUID = state.playlist

  models.playlists.playlist(UUID)?.next()
}

function onTrackSelect(event) {
  const playlist = models.playlists.playlist(event.detail.playlist)
  const track = event.detail.track

  if (playlist?.select(track)) {
    show('metronome')
  }
}

function onMuted(e, muted) {
  const playlist = models.playlists.playlist(event.detail.playlist)
  const track = e.detail.track

  widgets.playlists.mute(playlist, track, muted)
  widgets.tracks.update(playlist)
}

function onTrackStatistics(event) {
  window.location.href = `./statistics.html?track=${event.detail.track}`
}

function onTrackWAV(event) {
  const track = datastore.tracks.get(event.detail.track)
  const engine = new Offline()

  busy()
  engine
    .render(track, settings)
    .then((buffer) => fs.saveWavFile(`${track.title}`, buffer))
    .then(() => unbusy())
}

function onPlaylistSelected(event) {
  const playlist = models.playlists.playlist(event.detail.playlist)
  const track = models.tracks.track(event.detail.track)
  const toolbar = document.querySelector('toolbar')

  if (event.detail.item == null && event.detail.track == null) {
    playlist?.randomise()
  }

  state.selected = {
    playlist: playlist?.UUID,
    track: track,
  }

  widgets.playlists.selected = {
    playlist: playlist?.UUID,
    track: playlist?.selected,
  }

  widgets.tracks.selected = {
    playlist: playlist?.UUID,
    track: playlist?.selected,
  }

  // pads.track = track
  pads.set({
    timeSignature: state.timeSignature,
    pulse: state.pulse,
    pads: track?.pads,
  })

  widgets.info.track = track
  widgets.timeSignature.track = track
  widgets.mm.track = track

  widgets.loop.enabled = track?.loopable ?? false
  widgets.loop.loop = track?.loop ?? false
  widgets.loop.loops = {
    loops: track?.loops ?? INF,
    count: 0,
  }

  widgets.ding.track = track

  widgets.knob.tempo = track?.tempo
  widgets.knob.BPM = track?.BPM

  widgets.wheel.tempo = track?.tempo
  widgets.wheel.BPM = track?.BPM

  widgets.metronome.bof = playlist?.BOF ?? true
  widgets.metronome.eof = playlist?.EOF ?? true

  widgets.sparklines.track = track

  widgets.editor.track = track
  engine.track = track

  if (track == null) {
    toolbar.classList.remove('editable')
  } else {
    toolbar.classList.add('editable')
  }
}

function onPlaylistChanged(e) {
  const playlist = models.playlists.playlist(e.detail.playlist)
  const tracks = models.tracks.tracks

  if (playlist != null) {
    widgets.playlists.update(playlist, tracks)
    widgets.tracks.update(playlist)
  }
}

function onPlaylistTrackDeleted(e) {
  const playlist = models.playlists.playlist(e.detail.playlist)
  const track = event.detail.track
  const tracks = models.tracks.tracks
  const toolbar = document.querySelector('toolbar')

  if (playlist != null) {
    widgets.playlists.update(playlist, tracks)
    widgets.tracks.update(playlist)
  }

  if (state.playlist === event.detail.playlist && state.track === track) {
    state.selected = {
      playlist: playlist.UUID,
      track: null,
    }

    pads.set({
      timeSignature: state.timeSignature,
      pulse: state.pulse,
      pads: null,
    })

    widgets.info.track = null
    widgets.timeSignature.track = null
    widgets.mm.track = null

    widgets.loop.enabled = false
    widgets.loop.loop = false
    widgets.loop.loops = {
      loops: INF,
      count: 0,
    }

    widgets.ding.track = null

    widgets.metronome.bof = playlist?.BOF ?? true
    widgets.metronome.eof = playlist?.EOF ?? true

    widgets.editor.track = null

    toolbar.classList.remove('editable')
  }
}

function onPlaylistDelete(event) {
  const playlist = event.detail.playlist

  models.playlists.delete(playlist)
}

function onPlaylistStatistics(event) {
  window.location.href = `./statistics.html?playlist=${event.detail.playlist}`
}

// NTS: state/track conflict => either need to update only changed fields here
//      or in the original event handlers
function onStateModified() {
  widgets.info.modified = state.modified
}

function onSave() {
  try {
    const object = {
      title: state.title,
      BPM: state.BPM,
      timeSignature: state.timeSignature,
      pulse: state.pulse,
      loop: state.loop,
      ding: state.ding,
    }

    let track = models.tracks.track(state.track)

    if (track == null) {
      track = models.tracks.create(object)

      // ... add to 'All Tracks' playlist
      const all = models.playlists.playlist(DEFAULT.UUID)

      all.add(track)
      all.save()

      // ... add to current playlist
      const playlist = models.playlists.playlist(state.playlist)
      if (playlist != null) {
        playlist.add(track)
        playlist.select(track.UUID)
        playlist.save()
      }

      widgets.playlists.tracklist = models.tracks.tracks
      widgets.editor.track = track

      document.querySelector('toolbar').classList.add('editable')
    } else {
      track.new = false
    }

    track.update(object)
    track.save()

    // ... update state, playlists, editor, audio engine, etc
    const playlist = models.playlists.playlist(state.playlist)

    widgets.playlists.updated(playlist, track)

    state.selected = {
      playlist: playlist?.UUID,
      track: track,
    }

    widgets.playlists.selected = {
      playlist: playlist?.UUID,
      track: playlist?.selected,
    }

    // pads.track = track
    pads.set({
      timeSignature: state.timeSignature,
      pulse: state.pulse,
      pads: track?.pads,
    })

    widgets.info.track = track
    widgets.timeSignature.track = track
    widgets.mm.track = track

    widgets.loop.enabled = track?.loopable ?? false
    widgets.loop.loop = track?.loop ?? false
    widgets.loop.loops = {
      loops: track?.loops ?? INF,
      count: 0,
    }

    widgets.ding.track = track
    widgets.knob.tempo = track?.tempo
    widgets.knob.BPM = track?.BPM
    widgets.wheel.tempo = track?.tempo
    widgets.wheel.BPM = track?.BPM

    widgets.metronome.bof = playlist?.BOF ?? true
    widgets.metronome.eof = playlist?.EOF ?? true

    widgets.editor.update(track)

    // NTS: don't reload engine - presumably the widgets have already updated it
    // engine.track = track
  } catch (err) {
    onError(err)
  }
}

function onEdited(_event) {
  try {
    const track = models.tracks.track(event.detail.track)

    if (track != null) {
      track.new = false

      track.update({
        title: event.detail.title,
        timeSignature: event.detail.timeSignature,
        pulse: event.detail.pulse,
        tempo: event.detail.tempo,
        BPM: event.detail.BPM,
        tags: event.detail.tags,
        loop: event.detail.loop,
        loops: event.detail.loops,
        sections: event.detail.sections,
      })

      track.save()

      // ... update state
      if (state.track === track.UUID) {
        state.title = track.title
        state.timeSignature = track.timeSignature
        state.pulse = track.pulse
        state.BPM = track.BPM
        state.loop = track.loop

        state.commit()

        // ... update widgets
        // pads.track = track
        pads.set({
          timeSignature: state.timeSignature,
          pulse: state.pulse,
          pads: track?.pads,
        })

        widgets.info.track = track
        widgets.timeSignature.track = track
        widgets.mm.track = track

        widgets.info.modified = state.modified
        widgets.knob.BPM = track.BPM
        widgets.knob.tempo = track.tempo
        widgets.wheel.BPM = track.BPM
        widgets.wheel.tempo = track.tempo

        widgets.loop.enabled = track.loopable ?? false
        widgets.loop.loop = track.loop
        widgets.loop.loops = {
          loops: track.loops,
          count: 0,
        }

        // ... update engine
        engine.track = track
        engine.loop = track.loop // FIXME (shouldn't be necessary any more)
      }

      // ... update 'All Tracks' playlist
      const all = models.playlists.playlist(DEFAULT.UUID)

      if (all != null) {
        widgets.playlists.updated(all, track)
        all.save()
      }

      // ... update other playlist
      const playlist = models.playlists.playlist(state.playlist)
      if (playlist != null) {
        widgets.playlists.updated(playlist, track)
        playlist.save()
      }

      // ... update editor
      widgets.editor.update(track)
    }
  } catch (err) {
    onError(err)
  }
}

function onPlaylistsShuffled(event) {
  models.playlists.shuffled(event.detail.playlists)
}

function onPlaylistNew(_event) {
  models.playlists.create()
}

function onPlaylistAdded(event) {
  const UUID = event.detail.playlist
  const playlist = models.playlists.playlist(UUID)
  const tracks = models.tracks.tracks
  const muted = playlist.muted

  widgets.playlists.add(playlist, tracks, muted)

  playlist.select(null)
}

function onPlaylistSelect(event) {
  const playlist = models.playlists.playlist(event.detail.playlist)

  if (playlist?.UUID !== state.playlist) {
    playlist?.select(null)

    widgets.tracks.playlist = { playlist: playlist, selected: null }
    widgets.metronome.bof = playlist?.BOF ?? true
    widgets.metronome.eof = playlist?.EOF ?? true
    widgets.editor.track = null

    settings.playlist = playlist?.UUID
    settings.save()
  }
}

function onPlaylistDeleted(event) {
  const playlist = models.playlists.playlist(event.detail.playlist)

  widgets.playlists.deleted(playlist?.UUID)

  if (state.playlist === playlist.UUID) {
    const playlist = models.playlists.playlist(DEFAULT.UUID)

    playlist?.select(null)

    state.selected = {
      playlist: playlist.UUID,
      track: null,
    }

    settings.playlist = playlist.UUID
    settings.save()

    widgets.playlists.selected = {
      playlist: playlist.UUID,
      track: null,
    }

    widgets.editor.track = null
    widgets.info.track = null
    widgets.timeSignature.track = null
    widgets.mm.track = null

    widgets.metronome.bof = playlist?.BOF ?? true
    widgets.metronome.eof = playlist?.EOF ?? true

    engine.track = null
  }
}

function busy() {
  widgets.windmill.classList.remove('hidden')
}

function unbusy() {
  widgets.windmill.classList.add('hidden')
}

function warnf(err) {
  log.warnf(LOGTAG, `${err}`)
}

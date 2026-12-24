import * as FSM from './FSM.js'
import * as level from './level.js'

import { VM } from '../vm/vm.js'
import { OPCODES, SUBDIVISIONS } from '../vm/constants.js'
import { STATE } from '../shared/constants.js'

const START_DELAY = 250
let DEBUG = false

export class Metronome2 extends AudioWorkletProcessor {
  #time = 0
  #blockSize = 128
  #FSM = new FSM.FSM()

  #script = {
    tempo: null,
    delay: 0,
    loops: Number.POSITIVE_INFINITY,
    script: [],
  }

  #vm = new VM(sampleRate, 128, {})
  #tempo = null
  #timeSignature = null
  #subdivisions = null

  #loops = 0
  #cued = []
  #samples = 0

  #parameters = {
    beats: null,
    divisions: null,
    subdivisions: null,
    loop: false,
    ding: false,
  }

  #level = new level.Level(sampleRate, 128)
  #gain = 0
  #clicks = new Map()

  constructor(options) {
    super()

    if (options.numberOfOutputs > 0) {
      this.#cued = Array.from({ length: options.numberOfOutputs }, () => [])
    }

    this.#blockSize = options?.processorOptions?.blockSize || 128

    this.port.onmessage = (event) => this.#onMessage(event)
  }

  static get parameterDescriptors() {
    return [
      {
        name: 'BPM',
        defaultValue: 120,
        minValue: 40,
        maxValue: 240,
        automationRate: 'k-rate',
      },
    ]
  }

  #onMessage(event) {
    switch (event.data.message) {
      case 'initialise':
        this.initialise(event)
        break

      case 'play':
        this.play()
        break

      case 'stop':
        this.stop()
        break

      case 'toggle':
        if (this.playing) {
          this.stop()
        } else {
          this.play()
        }
        break

      case 'time-signature':
        this.#parameters.beats = event.data.beats
        this.#parameters.divisions = event.data.divisions
        break

      case 'subdivisions':
        this.#parameters.subdivisions = event.data.subdivisions
        break

      case 'loop':
        this.#parameters.loop = event.data.loop === true
        break

      case 'ding':
        this.#parameters.ding = event.data.ding === true
        break

      case 'script':
        this.#script = event.data.script

        this.#tempo = event.data.script.tempo
        this.#parameters.beats = event.data.script?.timeSignature?.beats ?? 4
        this.#parameters.divisions = event.data.script?.timeSignature?.divisions ?? 4
        this.#parameters.subdivisions = event.data.script?.subdivisions ?? SUBDIVISIONS.QUARTER_NOTES

        this.restart()
        break

      case 'debug':
        DEBUG = event.data.debug === true
        break
    }
  }

  initialise(event) {
    // ... get block size
    this.#level = new level.Level(sampleRate, this.#blockSize)

    // ... store samples
    const tick = event.data.tick
    const tock = event.data.tock
    const tack = event.data.tack
    const sticks = event.data.sticks
    const ding = event.data.ding
    const skip = event.data.skip

    this.#clicks = new Map([
      ['default', tock],
      ['tick', tick],
      ['tock', tock],
      ['tack', tack],
      ['sticks', sticks],
      ['ding', ding],
      ['skip', skip],
      [1, tick],
      [2, tock],
      [3, tock],
      [4, tock],
    ])

    this.#FSM.state = STATE.STOPPED
  }

  play() {
    if (this.#FSM.state === STATE.PAUSED || this.#FSM.state === STATE.STOPPED || this.#FSM.state === STATE.STOPPING) {
      this.#FSM.state = STATE.STARTING

      this.#time = 0
      this.#tempo = null
      this.#timeSignature = null
      this.#subdivisions = null
      this.#vm = new VM(sampleRate, this.#blockSize, this.#script)

      this.port.postMessage({
        message: 'ready',
        track: this.#script?.UUID ?? '',
      })
    }
  }

  stop() {
    // NTS: only ever seems to be STATE.PLAYING
    if (this.#FSM.state === STATE.STARTING || this.#FSM.state === STATE.PLAYING) {
      if (this.#FSM.state === STATE.STARTING) {
        this.state = STATE.STOPPED
      }

      if (this.#FSM.state === STATE.PLAYING) {
        this.#FSM.state = STATE.STOPPING
      }

      this.port.postMessage({
        message: 'stopped',
        track: this.#script?.UUID ?? '',
        loops: this.#loops,
      })

      this.port.postMessage({
        message: 'done',
        track: this.#script?.UUID ?? '',
      })

      this.port.postMessage({
        message: 'pads',
        track: this.#script?.UUID ?? '',
        pads: null,
      })

      this.flip({ state: STATE.STOPPED, bar: 0, beat: 0, loops: this.#loops })
    }
  }

  restart() {
    const playing = this.playing

    if (this.#FSM.state === STATE.STARTING || this.#FSM.state === STATE.PLAYING) {
      if (this.#FSM.state === STATE.STARTING) {
        this.state = STATE.STOPPED
      }

      if (this.#FSM.state === STATE.PLAYING) {
        this.#FSM.state = STATE.STOPPING
      }
    }

    this.#time = 0
    this.#loops = 0
    this.#samples = 0

    if (playing) {
      if (this.#FSM.state === STATE.STOPPED || this.#FSM.state === STATE.STOPPING) {
        this.#FSM.state = STATE.STARTING

        this.#tempo = null
        this.#timeSignature = null
        this.#subdivisions = null
        this.#vm = new VM(sampleRate, this.#blockSize, this.#script)
      }
    } else {
      this.#FSM.state = STATE.PAUSED // prevent autoplay if loops and loop enabled
    }
  }

  get starting() {
    return this.#FSM.state === STATE.STARTING
  }

  get playing() {
    return this.#FSM.state === STATE.PLAYING
  }

  #bpm(BPM) {
    const tempo = this.#script?.tempo ?? null
    const bpm = this.#tempo ?? null

    if (tempo != null && bpm != null) {
      return (bpm * BPM) / tempo
    }

    return this.#tempo ?? BPM
  }

  #finished() {
    for (let i = 0; i < this.#cued.length; i++) {
      for (let j = 0; j < this.#cued[i].length; j++) {
        if (!this.#done(this.#cued[i][j])) {
          return false
        }
      }
    }

    return true
  }

  #done(cue) {
    return cue.left.index >= cue.left.buffer.length && cue.right.index >= cue.right.buffer.length
  }

  process(_inputs, outputs, parameters) {
    // ... fade-in/fade-out
    if ((this.starting || this.playing) && this.#gain < 1) {
      this.#gain = this.#level.fadeIn()
    } else if (!this.starting && !this.playing && this.#gain > 0 && this.#finished()) {
      this.#gain = this.#level.fadeOut()
    }

    // ... internal clock
    const dt = (this.#blockSize * 1000) / sampleRate
    const start = this.#time
    const end = start + dt

    this.#process(start, outputs, parameters)

    // ... render
    for (const [ix, out] of outputs.entries()) {
      if (ix < this.#cued.length) {
        const cued = this.#cued[ix]

        for (const v of cued) {
          if (out.length > 0) {
            render(out[0], v.left, this.#gain)
          }

          if (out.length > 1) {
            render(out[1], v.right, this.#gain)
          }
        }
      }
    }

    // ... prune played cues
    for (let ix = 0; ix < this.#cued.length; ix++) {
      const prune = this.#cued[ix].some((v) => this.#done(v))
      if (prune) {
        this.#cued[ix] = this.#cued[ix].filter((v) => !this.#done(v))
      }
    }

    // ... loop?
    const done = this.#cued.every((v) => v.length === 0)

    if (this.#FSM.state === STATE.STOPPED && done && this.#parameters.loop && this.#loops < this.#script.loops) {
      this.#time = 0
      this.#vm.reset()

      if (this.#FSM.state === STATE.STOPPED || this.#FSM.state === STATE.STOPPING) {
        this.#FSM.state = STATE.STARTING
      }
    } else if (this.#FSM.state === STATE.STOPPED && done) {
      this.#FSM.state = STATE.PAUSED
      this.#loops = 0
      this.#time = end
    } else {
      this.#time = end
    }

    return true
  }

  #process(t, outputs, parameters) {
    const N = outputs?.[0]?.[0]?.length ?? 128
    const BPM = this.#bpm(clamp(parameters.BPM[0], 40, 200))
    const beats = this.#timeSignature?.beats ?? this.#parameters.beats ?? 4
    const divisions = this.#timeSignature?.divisions ?? this.#parameters.divisions ?? 4
    const subdivisions = this.#subdivisions ?? this.#parameters.subdivisions ?? SUBDIVISIONS.QUARTER_NOTES

    this.#samples += N > 0 ? N : 0

    // ... 250ms pre-start delay
    if (this.starting) {
      if (t < START_DELAY) {
        return
      }

      this.#FSM.state = STATE.PLAYING
      this.flip({ state: STATE.PLAYING, bar: 0, beat: 0, loops: this.#loops })
      this.port.postMessage({
        message: 'playing',
        track: this.#script?.UUID ?? '',
        loops: this.#loops,
        BPM: Math.round(clamp(parameters.BPM[0], 40, 200)),
      })
    }

    // ... track delay
    if (t < START_DELAY + this.#script.delay) {
      return
    }

    // ... play
    if (this.playing) {
      const { _time, click } = this.#vm.tick(BPM, { beats, divisions }, subdivisions)

      if (click != null) {
        const context = {
          subdivisions: subdivisions,
          ding: this.#parameters.ding,
        }

        const { measure, beat } = this.#vm.click(click, { beats, divisions }, subdivisions)
        const ops = this.#vm.exec({ measure, beat }, { beats, divisions }, context)

        for (const op of ops) {
          this.#exec(op, { measure, beat })
        }
      }
    }
  }

  #exec(opcode, { measure, beat }) {
    const stop = () => {
      // NTS: possibly only ever PLAYING since this is now invoked from the VM
      if (this.#FSM.state === STATE.STARTING || this.#FSM.state === STATE.PLAYING) {
        if (this.#FSM.state === STATE.STARTING) {
          this.state = STATE.STOPPED
        }

        if (this.#FSM.state === STATE.PLAYING) {
          this.#FSM.state = STATE.STOPPING
        }
      }

      // FIXME this should be in process() as should all the stuff below
      if (this.#FSM.state === STATE.STOPPING) {
        this.#FSM.state = STATE.STOPPED
      }

      this.#loops++

      // NTS: update statistics
      this.port.postMessage({
        message: 'done',
        track: this.#script?.UUID ?? '',
      })

      // NTS: reset displayed loop count when all looped out
      if (this.#loops < this.#script.loops) {
        this.flip({ state: STATE.STOPPED, bar: 0, beat: 0, loops: this.#loops })

        this.port.postMessage({
          message: 'stopped',
          track: this.#script?.UUID ?? '',
          loops: this.#loops,
          samples: this.#samples,
          duration: this.#samples / sampleRate,
        })
      } else {
        this.flip({ state: STATE.STOPPED, bar: 0, beat: 0, loops: 0 })

        this.port.postMessage({
          message: 'stopped',
          track: this.#script?.UUID ?? '',
          loops: this.#loops,
          samples: this.#samples,
          duration: this.#samples / sampleRate,
        })
      }
    }

    const cue = () => {
      const click = this.#clicks.get(opcode.sample) ?? this.#clicks.get('default')
      if (click != null) {
        for (const cued of this.#cued) {
          cued.push(sample(click))
        }
      }

      this.flip({ state: STATE.PLAYING, bar: measure, beat: beat, loops: this.#loops })
    }

    const tempo = () => {
      this.#tempo = opcode.tempo
    }

    const timeSignature = () => {
      this.#timeSignature = opcode.timeSignature
    }

    const subdivisions = () => {
      this.#subdivisions = opcode.subdivisions
    }

    const pads = (pads) => {
      this.port.postMessage({
        message: 'pads',
        track: this.#script?.UUID ?? '',
        pads: pads,
      })
    }

    switch (opcode.opcode) {
      case OPCODES.STOP:
        stop()
        break

      case OPCODES.PLAY:
        cue()
        break

      case OPCODES.TEMPO:
        tempo()
        break

      case OPCODES.TIME_SIGNATURE:
        timeSignature()
        break

      case OPCODES.SUBDIVISIONS:
        subdivisions()
        break

      case OPCODES.PADS:
        pads(opcode.pads)
        break
    }
  }

  flip({ state, bar, beat, loops }) {
    const subdivisions = this.#subdivisions ?? this.#parameters.subdivisions ?? SUBDIVISIONS.QUARTER_NOTES

    this.port.postMessage({
      message: 'flipped',
      track: this.#script?.UUID ?? '',
      state,
      bar,
      beat,
      subdivisions,
      loops,
    })
  }
}

function render(out, click, gain) {
  const remaining = click.buffer.length - click.index
  const N = out.length < remaining ? out.length : remaining

  switch (true) {
    case gain === 0:
      break

    case gain === 1:
      out.set(click.buffer.subarray(click.index, click.index + N), 0)
      break

    default:
      for (let ix = 0; ix < N; ix++) {
        out[ix] += gain * click.buffer[click.index + ix]
      }
  }

  click.index += N
}

function sample(object) {
  return {
    left: {
      buffer: object.left,
      index: 0,
    },

    right: {
      buffer: object.right,
      index: 0,
    },
  }
}

function clamp(v, min, max) {
  return Math.min(Math.max(v, min), max)
}

function _log(tag, tick, time, bpm, bar, beat, tactus, figura, pulsus) {
  if (DEBUG) {
    let msg = `>> ${tag}`

    msg += `  TICK:${tick.toFixed(0)}`
    msg += `  TIME:${time.toFixed(0)}`
    msg += `  BAR:${bar}`
    msg += `  BEAT:${beat}`
    msg += `  BPM: ${pulsus} @ ${bpm.toFixed(0)}, ${tactus}/${figura}`

    console.log(msg)
  }
}

registerProcessor('metronome2', Metronome2)

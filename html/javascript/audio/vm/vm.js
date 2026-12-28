import { OPCODES, SUBDIVISIONS } from './constants.js'

const PULSE = new Map([
  ['eighth', 8],
  ['eighth-triplet', 8],
  ['eighth-doublet', 4],
  ['quarter', 4],
  ['dotted-quarter', 8],
  ['half', 2],
])

export class VM {
  #fs = 44100
  #blockSize = 128
  #script = []
  #default = []

  #time = {
    tick: 0,
    t: 0,
    tʼ: 0,
  }

  #state = {
    stopped: false,
  }

  #click = {
    time: Number.NEGATIVE_INFINITY,
    click: 0,
    measure: 0,
    beat: 0,
  }

  constructor(fs, blockSize, script) {
    this.#fs = fs
    this.#blockSize = blockSize
    this.#script = script?.script ?? []
    this.#default = script?.default ?? []

    this.#reset()
  }

  reset() {
    this.#reset()
  }

  tick(BPM, timeSignature = {}, subdivisions = SUBDIVISIONS.QUARTER_NOTES) {
    const dt = (1000 * this.#blockSize) / this.#fs
    const { divisions = 4 } = timeSignature

    this.#time.tick++
    this.#time.t = this.#time.tʼ
    this.#time.tʼ = this.#time.tick * dt

    const start = this.#time.t
    const end = this.#time.tʼ
    const time = this.#time.t / 1000

    let startʼ = Math.round(1000 * start) / 1000
    let endʼ = Math.round(1000 * end) / 1000

    // ... whole beats
    {
      const interval = (() => {
        if (subdivisions === SUBDIVISIONS.DOTTED_QUARTERS && divisions == 4) {
          return 40000 / BPM // ms
        } else if (subdivisions === SUBDIVISIONS.DOTTED_QUARTERS && divisions == 8) {
          return 20000 / BPM // ms
        } else {
          return 60000 / BPM // ms
        }
      })()

      let next = this.#click.time < 0 ? 0.0 : this.#click.time + interval
      let nextʼ = Math.round(1000 * next) / 1000
      while (nextʼ < startʼ) {
        next += interval
        nextʼ = Math.round(1000 * next) / 1000
      }

      // NTS: loop count is never more than 1 or 2 and is mostly 0 so keeping the loop
      // const next = this.#click.time < 0 ? 0.0 : this.#click.time + interval
      // const k = Math.max(0, Math.ceil((startʼ - 0.0005 - next) / interval))
      // const nextʼ = Math.round(1000 * (next + k * interval)) / 1000

      if (nextʼ >= startʼ && nextʼ < endʼ) {
        // console.log('-- whole', { next }, { start }, { end }, this.#click.click + 1)
        this.#click.time = next
        this.#click.click += 1

        return {
          time,
          click: this.#click.click,
        }
      }
    }

    // ... half beats
    {
      const interval = 60000 / BPM / 2 // ms

      let next = this.#click.time < 0 ? 0.0 : this.#click.time + interval
      let nextʼ = Math.round(1000 * next) / 1000
      while (nextʼ < startʼ) {
        next += interval
        nextʼ = Math.round(1000 * next) / 1000
      }

      if (nextʼ >= startʼ && nextʼ < endʼ) {
        return {
          time,
          click: this.#click.click + 0.5,
        }
      }
    }

    // ... eighth triplets
    {
      const interval = (2 * 60000) / BPM / 3 // ms

      let next = this.#click.time < 0 ? 0.0 : this.#click.time + interval
      let nextʼ = Math.round(1000 * next) / 1000
      while (nextʼ < startʼ) {
        next += interval
        nextʼ = Math.round(1000 * next) / 1000
      }

      if (nextʼ >= startʼ && nextʼ < endʼ) {
        return {
          time,
          click: this.#click.click + 0.667,
        }
      }
    }

    {
      const interval = 60000 / BPM / 3 // ms

      let next = this.#click.time < 0 ? 0.0 : this.#click.time + interval
      let nextʼ = Math.round(1000 * next) / 1000
      while (nextʼ < startʼ) {
        next += interval
        nextʼ = Math.round(1000 * next) / 1000
      }

      if (nextʼ >= startʼ && nextʼ < endʼ) {
        return {
          time,
          click: this.#click.click + 0.333,
        }
      }
    }

    // ... default
    return {
      time,
    }
  }

  click(click, { beats, divisions }, subdivisions) {
    const pulse = PULSE.get(subdivisions) ?? 4
    const klick = (() => {
      let k = ((click - 1) * divisions) / pulse

      return +k.toFixed(3)
    })()

    // NTS: FOR FUTURE REFERENCE
    // const q = Math.trunc(klick)
    const r = (() => {
      let k = klick % 1

      return +k.toFixed(3)
    })()

    let measure = this.#click.measure === 0 ? 1 : this.#click.measure
    let beat = this.#click.beat

    if (r === 0) {
      beat += 1
    }

    if (beat > beats) {
      measure += 1
      beat = 1
    } else if (subdivisions === SUBDIVISIONS.EIGHTH_TRIPLETS && beat > beats / 3) {
      measure += 1
      beat = 1
    }

    this.#click.measure = measure
    this.#click.beat = beat

    return {
      measure: measure,
      beat: beat + r,
    }
  }

  exec(at, { _beats, divisions }, { subdivisions, ding }) {
    const context = { ding }
    const ops = []

    const includes = (op, measure) => {
      if (op.at.measure === measure) {
        return true
      }

      if (Array.isArray(op.at.measure) && measure >= op.at.measure[0] && measure <= op.at.measure[1]) {
        return true
      }

      return false
    }

    for (const op of this.#script) {
      const q = Math.trunc(at.beat)
      const r = (() => {
        let k = at.beat % 1

        k = k.toFixed(3)
        k = parseFloat(k)

        return k
      })()

      // ... measure+beat spec e.g. { measure:1, beat:2}
      if (includes(op, at.measure) && op.at.beat === at.beat) {
        this.#exec(op, ops, context)
      }

      // ... measure spec e.g. count-in { measure:1, beat:'*'}
      if (includes(op, at.measure) && op.at.beat === '*') {
        if (divisions === 2 && subdivisions === SUBDIVISIONS.QUARTER_NOTES && (r === 0.0 || r === 0.5)) {
          this.#exec(op, ops, context)
        } else if (subdivisions === SUBDIVISIONS.HALF_NOTES && q % 2 === 0 && r === 0.0) {
          this.#exec(op, ops, context)
        } else if (subdivisions === SUBDIVISIONS.QUARTER_NOTES && r === 0.0) {
          this.#exec(op, ops, context)
        } else if (subdivisions === SUBDIVISIONS.EIGHTH_DOUBLETS && (r === 0.0 || r === 0.5)) {
          this.#exec(op, ops, context)
        } else if (subdivisions === SUBDIVISIONS.EIGHTH_NOTES && r === 0.0) {
          this.#exec(op, ops, context)
        } else if (subdivisions === SUBDIVISIONS.DOTTED_QUARTERS && r === 0.0) {
          this.#exec(op, ops, context)
        } else if (subdivisions === SUBDIVISIONS.EIGHTH_TRIPLETS && r === 0.0) {
          this.#exec(op, ops, context)
        } else if (subdivisions === SUBDIVISIONS.EIGHTH_TRIPLETS && r === 0.333) {
          this.#exec(op, ops, context)
        } else if (subdivisions === SUBDIVISIONS.EIGHTH_TRIPLETS && r === 0.667) {
          this.#exec(op, ops, context)
        }
      }

      // NTS: currently always moved to 'default'
      // // ... beat spec e.g. { measure:'*', beat:1}
      // if (op.at.measure === '*' && op.at.beat === at.beat) {
      //     ...
      // }
      //
      // // ... default i.e. { measure:'*', beat:'*'}
      // if (op.at.measure === '*' && op.at.beat === '*') {
      //     ...
      // }
    }

    for (const op of this.#default) {
      const q = Math.trunc(at.beat)
      const r = (() => {
        let k = at.beat % 1

        k = k.toFixed(3)
        k = parseFloat(k)

        return k
      })()

      // .... beat spec e.g. { measure:'*', beat:1}
      if (op.at.measure === '*' && op.at.beat === at.beat) {
        this.#exec(op, ops, context)
      }

      // ... default i.e. { measure:'*', beat:'*'}
      if (op.at.measure === '*' && op.at.beat === '*') {
        switch (subdivisions) {
          case SUBDIVISIONS.HALF_NOTES:
            if (q % 2 === 0 && r === 0.0) {
              this.#exec(op, ops, context)
            }
            break

          case SUBDIVISIONS.QUARTER_NOTES:
            if (divisions === 2 && (r === 0.0 || r === 0.5)) {
              this.#exec(op, ops, context)
            } else if (divisions !== 8 && r === 0.0) {
              this.#exec(op, ops, context)
            } else if ([1, 3, 5, 7, 9, 11, 13, 15].includes(q) && r === 0.0) {
              this.#exec(op, ops, context)
            }
            break

          case SUBDIVISIONS.EIGHTH_DOUBLETS:
            if (r === 0.0 || r === 0.5) {
              this.#exec(op, ops, context)
            }
            break

          case SUBDIVISIONS.EIGHTH_NOTES:
            if (r === 0.0) {
              this.#exec(op, ops, context)
            }
            break

          case SUBDIVISIONS.DOTTED_QUARTERS:
            if (divisions === 8 && (q - 1) % 3 === 0 && r === 0.0) {
              this.#exec(op, ops, context)
            }
            break

          case SUBDIVISIONS.EIGHTH_TRIPLETS:
            if (r === 0.0 || r === 0.333 || r === 0.667) {
              this.#exec(op, ops, context)
            }
            break
        }
      }
    }

    return ops
  }

  #reset() {
    this.#time.tick = 0
    this.#time.t = 0
    this.#time.tʼ = 0

    this.#state.stopped = false

    this.#click = {
      time: Number.NEGATIVE_INFINITY,
      click: 0,
      measure: 0,
      beat: 0,
    }
  }

  #exec(op, ops, context = {}) {
    const { ding = true } = context

    switch (op.op) {
      case OPCODES.STOP:
        this.#state.stopped = true
        this.#push(ops, { opcode: OPCODES.STOP })
        break

      case OPCODES.TICK:
        if (!this.#state.stopped) {
          this.#push(ops, { opcode: OPCODES.PLAY, sample: 'tick' })
        }
        break

      case OPCODES.TOCK:
        if (!this.#state.stopped) {
          this.#push(ops, { opcode: OPCODES.PLAY, sample: 'tock' })
        }
        break

      case OPCODES.TACK:
        if (!this.#state.stopped) {
          this.#push(ops, { opcode: OPCODES.PLAY, sample: 'tack' })
        }
        break

      case OPCODES.STICKS:
        if (!this.#state.stopped) {
          this.#push(ops, { opcode: OPCODES.PLAY, sample: 'sticks' })
        }
        break

      case OPCODES.DING:
        if (!this.#state.stopped) {
          if (ding) {
            this.#push(ops, { opcode: OPCODES.PLAY, sample: 'ding' })
          }
        }
        break

      case OPCODES.SKIP:
        if (!this.#state.stopped) {
          this.#push(ops, { opcode: OPCODES.PLAY, sample: 'skip' })
        }
        break

      case OPCODES.TEMPO:
        if (!this.#state.stopped) {
          this.#push(ops, { opcode: OPCODES.TEMPO, tempo: op.tempo })
        }
        break

      case OPCODES.TIME_SIGNATURE:
        if (!this.#state.stopped) {
          this.#push(ops, { opcode: OPCODES.TIME_SIGNATURE, timeSignature: op.timeSignature })
        }
        break

      case OPCODES.SUBDIVISIONS:
        if (!this.#state.stopped) {
          this.#push(ops, { opcode: OPCODES.SUBDIVISIONS, subdivisions: op.subdivisions })
        }
        break

      case OPCODES.PADS:
        this.#push(ops, { opcode: OPCODES.PADS, pads: op.pads })
        break
    }

    return null
  }

  #push(ops, op) {
    if (!ops.some((v) => v.opcode === op.opcode)) {
      ops.push(op)
    }
  }
}

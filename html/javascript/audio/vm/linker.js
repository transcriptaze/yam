import { OPCODES } from './constants.js'

const Inf = Number.POSITIVE_INFINITY

// NTS: links the script in-place but also returns the script for chaining calls.
export function link(script) {
  sort(script)
  adjust(script)
  compact(script)
  prune(script)
  restructure(script)

  return script
}

// sort ops into measure + beat order
function sort(script) {
  const compare = (p, q) => {
    if (Number.isNaN(p) && Number.isNaN(q)) {
      return 0
    }

    if (Number.isNaN(p) && !Number.isNaN(q)) {
      return 1
    }

    if (!Number.isNaN(p) && Number.isNaN(q)) {
      return -1
    }

    return p - q
  }

  script.script.sort((p, q) => {
    const measure = {
      p: parseInt(`${p.at.measure}`),
      q: parseInt(`${q.at.measure}`),
    }

    const beat = {
      p: parseFloat(`${p.at.beat}`),
      q: parseFloat(`${q.at.beat}`),
    }

    const u = compare(measure.p, measure.q)

    if (u !== 0) {
      return u
    }

    const v = compare(beat.p, beat.q)

    if (v !== 0) {
      return v
    }

    // ... operator precedence
    // FIXME this is really fragile - it depends on operator precendence to let skip, sticks, etc override e.g. tock
    const precedence = [
      OPCODES.TEMPO,
      OPCODES.TIME_SIGNATURE,
      OPCODES.SUBDIVISIONS,
      OPCODES.PADS,
      OPCODES.DELAY,
      OPCODES.STOP,
      OPCODES.SKIP,
      OPCODES.DING,
      OPCODES.STICKS,
      OPCODES.TACK,
      OPCODES.TICK,
      OPCODES.TOCK,
      OPCODES.PLAY,
    ]

    const ix = precedence.indexOf(p.op)
    const jx = precedence.indexOf(q.op)

    return ix - jx
  })
}

// adjust measure+ ranges
function adjust(script) {
  const set = new Map()

  for (const op of script.script) {
    // ... convert 'interim' measure+ ranges to [start,end]
    const match = /(\d+)[+]/.exec(`${op.at.measure}`)

    if (match != null && match.length > 1) {
      const key = op.at.beat
      const measure = parseInt(match[1])

      if (set.has(key)) {
        const m = set.get(key).measure
        const p = set.get(key).op

        p.at.measure = [m, measure - 1]
      }

      if (key === '*') {
        set.forEach((v, k) => {
          const m = v.measure
          const p = v.op

          if (m < measure) {
            p.at.measure = [m, measure - 1]
            set.delete(k)
          }
        })
      }

      set.set(key, { measure, op })
    }

    // ... stop?
    if (op.op === OPCODES.STOP) {
      const measure = op.at.measure

      set.forEach((v, k) => {
        const m = v.measure
        const p = v.op

        if (m < measure) {
          p.at.measure = [m, measure - 1]
          set.delete(k)
        }
      })
    }
  }

  // ... convert final measure+ ranges to [start,Inf]
  for (const [_, v] of set) {
    v.op.at.measure = [v.measure, Inf]
  }
}

// combine sequential measures into measure ranges
function compact(script) {
  // ... collect measures with the same beat+op
  const set = new Map()

  for (const op of script.script) {
    const key = `${op.at.beat}::${op.op}`

    if (set.has(key)) {
      set.get(key).measures.push(op.at.measure)
    } else {
      set.set(key, { measures: [op.at.measure], beat: op.at.beat, op: op.op })
    }
  }

  // ... build list of consecutive measures
  const list = []

  for (const v of set.values()) {
    const ranges = []
    let range = []
    let ix = 0

    while (ix < v.measures.length) {
      const m = v.measures[ix]
      ix++

      if (isNaN(m)) {
        ranges.push(range)
        range = []
      } else if (range.length > 0 && m != range[range.length - 1] + 1) {
        ranges.push(range)
        range = [m]
      } else {
        range.push(m)
      }
    }

    if (range.length > 0) {
      ranges.push(range)
    }

    // prettier-ignore
    ranges
      .filter((r) => r.length >= 5)
      .forEach((r) => list.push({ measures: r, beat: v.beat, op: v.op }))
  }

  // ... replace in script
  list.forEach((range) => {
    const r = [range.measures[0], range.measures[range.measures.length - 1]]
    for (const op of script.script) {
      if (range.measures.includes(op.at.measure) && op.at.beat === range.beat && op.op === range.op) {
        op.at.measure = r
      }
    }
  })
}

// remove redundant ops, pads, measure ranges, etc
function prune(script) {
  // .. remove overriden pads
  function* e(ops) {
    const list = [...ops]
    const pads = list.filter((op) => op.op === OPCODES.PADS)
    const skip = pads.slice(0, -1).filter((p, i) => p.at.measure === pads[i + 1].at.measure && p.at.beat === pads[i + 1].at.beat)

    for (const op of list) {
      if (op.op === OPCODES.PADS && skip.includes(op)) {
        continue
      }

      yield op
    }
  }

  // .. redundant ops
  function* f(ops) {
    const play = [OPCODES.TICK, OPCODES.TOCK, OPCODES.TACK, OPCODES.STICKS, OPCODES.SKIP]
    const suffix = (op) => (play.includes(op.op) ? 'play' : `${op.op}`)
    const set = new Map()

    for (const op of ops) {
      const key = `${op.at.measure}:${op.at.beat}:${suffix(op)}`

      if (!set.has(key)) {
        set.set(key, op)
        yield op
      }
    }
  }

  // .. redundant pads
  function* g(ops) {
    let pads = script.pads

    for (const op of ops) {
      if (op.op === OPCODES.PADS) {
        const p = Object.keys(op.pads)
        const q = Object.keys(pads)

        if (p.length !== q.length || !p.every((k) => q.includes(k) && op.pads[k] == pads[k])) {
          pads = op.pads
          yield op
        }

        continue
      }

      yield op
    }
  }

  // ... discard any ranges that match the defaults exactly
  function* h(ops) {
    const key = (m) => (Array.isArray(m) ? `${m[0]}:${m[1]}` : null)
    const eq = (p, q) => p.length === q.length && p.every((e, i) => e.at.beat === q[i].at.beat) && p.every((e, i) => e.op === q[i].op)

    // ... get defaults
    const list = [...ops]
    const defaults = list.filter((op) => op.at.measure === '*')

    // ... match ranges against the defaults
    function* hh({ k, op }, hops) {
      let range = [op]

      for (const hop of hops) {
        const l = key(hop.at.measure)

        if (l != null && l === k) {
          range.push(hop)
          continue
        }

        if (!eq(range, defaults)) {
          yield* range
        }

        if (l != null) {
          yield* hh({ k: l, op: hop }, hops)
        } else {
          yield hop
        }

        return
      }

      yield* range
    }

    const it = list[Symbol.iterator]()
    for (const op of it) {
      const k = key(op.at.measure)
      if (k != null) {
        yield* hh({ k, op }, it)
      } else {
        yield op
      }
    }
  }

  script.script = [...h(g(f(e(script.script))))]
}

// Move measure:'*' ops to defaults section
//
// NTS: modifies script in-place and also returns the modified script for chaining.
function restructure(script) {
  const defaults = script.script.filter((v) => v.at.measure === '*')

  script.script = script.script.filter((v) => v.at.measure !== '*')
  script.default = defaults

  return script
}

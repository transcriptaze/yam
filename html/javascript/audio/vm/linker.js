import { OPCODES } from './constants.js'

export function link(script) {
  sort(script)
  adjust(script)
  prune(script)
  compact(script)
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

// remove redundant ops
function prune(script) {
  const suffix = (op) => {
    switch (op.op) {
      case OPCODES.TICK:
      case OPCODES.TOCK:
      case OPCODES.TACK:
      case OPCODES.STICKS:
      case OPCODES.SKIP:
        return 'play'

      default:
        return `${op.op}`
    }
  }

  const set = new Map()
  for (const op of script.script) {
    const key = `${op.at.measure}:${op.at.beat}:${suffix(op)}`

    if (!set.has(key)) {
      set.set(key, op)
    }
  }

  // .. remove redundant PADS
  function* f(ops) {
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

  const ops = [...set.values()]

  script.script = [...f(ops)]
}

// adjust measure+ ranges
function adjust(script) {
  const set = new Map()
  const redundant = new Set()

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

    // ... default measure ?
    if (op.at.measure === '*') {
      for (const [k, v] of set.entries()) {
        if (v.op.at.beat === op.at.beat && v.op.op === op.op) {
          redundant.add(v.op)
        }
      }
    }
  }

  // ... delete redundant measure+ ranges

  // NTS: but IFF everything leftover is redundant (not strictly necessary but is absolutely hellish to debug otherwise)
  if (set.values().every((v) => redundant.has(v.op))) {
    script.script = script.script.filter((op) => !redundant.has(op))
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

  // ... prune redundant entries
  prune(script)
}

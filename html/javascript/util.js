import { DIVISIONS, PULSES } from './constants.js'

export function parseTimeSignature(v) {
  if (`${v}` === 'common') {
    return { beats: 4, divisions: 4 }
  }

  if (`${v}` === 'cut') {
    return { beats: 2, divisions: 2 }
  }

  const matches = `${v}`.match(/([0-9]+):([0-9]+)/)

  if (matches != null) {
    const beats = parseInt(matches[1])
    const divisions = parseInt(matches[2])

    if (!Number.isNaN(beats) && !Number.isNaN(divisions) && beats >= 1 && beats <= 32 && DIVISIONS.includes(divisions)) {
      return {
        beats: beats,
        divisions: divisions,
      }
    }
  }

  return {
    beats: Number.NaN,
    divisions: Number.NaN,
  }
}

export function parsePulse(v) {
  if (PULSES.includes(`${v}`)) {
    return `${v}`
  }

  return null
}

export function durationToMS(v) {
  const value = `${v}`.replace(/\s+/g, '')
  const match = /^([\d.]+)(?:\s*(ms|s))$/.exec(value)

  if (match) {
    const [, nn, unit] = match
    const dt = parseFloat(nn)

    if (!Number.isNaN(dt)) {
      if (unit === 's') {
        return Math.max(0, 1000 * dt)
      }

      if (unit === 'ms') {
        return Math.max(0, dt)
      }

      return Math.max(0, dt)
    }
  }

  return 0
}

export function defaultPads(timeSignature, pulse) {
  const { beats, divisions } = parseTimeSignature(timeSignature)

  // ... 6/8, dotted quarters
  if ([3, 6, 9, 12].includes(beats) && divisions === 8 && pulse === 'dotted-quarter') {
    const pads = [...Array(beats).keys()].map((v) => {
      if ([1, 4].includes(v + 1)) {
        return [v + 1, 'block']
      } else {
        return [v + 1, 'diamond']
      }
    })

    return Object.fromEntries(pads)
  }

  // ... eighth doublets
  if (divisions === 4 && pulse === 'eighth-doublet') {
    const pads = [...Array(beats).keys()]
      .map((v) => {
        return [
          [v + 1, 'block'],
          [v + 1.5, 'diamond'],
        ]
      })
      .flat()

    return Object.fromEntries(pads)
  }

  // ... doubled eighths
  if (divisions === 8 && pulse === 'quarter') {
    const pads = [...Array(beats).keys()].map((v) => (v % 2 === 0 ? [[v + 1, 'block']] : [[v + 1, 'diamond']])).flat()

    return Object.fromEntries(pads)
  }

  // ... default to all blocks
  const pads = [...Array(beats).keys()].map((v) => {
    return [v + 1, 'block']
  })

  return Object.fromEntries(pads)
}

export function clamp(v, min, max) {
  return Math.min(Math.max(v, min), max)
}

export function normaliseTag(tag) {
  if (tag == undefined || tag == null) {
    return ''
  }

  return `${tag}`.trim().replaceAll(/\s+/g, ' ')
}

import * as constants from '../constants.js'
import { parseTimeSignature, defaultPads } from '../util.js'

class Pads {
  #widget = document.querySelector('yam-pads')
  #timeSignature = '4:4'
  #pulse = 'quarter'

  set({ timeSignature, pulse, pads }) {
    // ... time signature
    if (timeSignature) {
      const { beats, divisions } = parseTimeSignature(`${timeSignature}`)
      if (!Number.isNaN(beats) && !Number.isNaN(divisions)) {
        this.#timeSignature = timeSignature
      }
    }

    // ... pulse
    if (constants.PULSES.includes(pulse)) {
      this.#pulse = pulse
    }

    // ... pads
    if (pads != null) {
      this.#widget.layout(transmogrify(pads))
      return
    }

    // ... default to timeSignature + pulse
    const object = defaultPads(this.#timeSignature, this.#pulse)

    this.#widget.layout(transmogrify(object))
  }

  click({ playing, stopped, beat }) {
    if (!playing && stopped) {
      this.#widget.click(0)
    } else {
      this.#widget.click(beat)
    }
  }
}

function transmogrify(pads) {
  if (Array.isArray(pads)) {
    return pads.map((pad, ix) => ({ beat: ix + 1, pad }))
  } else {
    return Object.entries(pads).map(([beat, pad]) => ({ beat, pad }))
  }
}

export const pads = new Pads()

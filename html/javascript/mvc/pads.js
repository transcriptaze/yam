import * as constants from '../constants.js'
import { parseTimeSignature } from '../util.js'

class Pads {
  #widget = document.querySelector('yam-pads')
  #timeSignature = { beats: 4, divisions: 4 }
  #pulse = 'quarter'

  set({ timeSignature, pulse, pads }) {
    let layout = false

    // ... time signature
    if (timeSignature) {
      const { beats, divisions } = parseTimeSignature(`${timeSignature}`)
      if (!Number.isNaN(beats) && !Number.isNaN(divisions)) {
        this.#timeSignature = { beats, divisions }
        layout = true
      }
    }

    // ... pulse
    if (constants.PULSES.includes(pulse)) {
      this.#pulse = pulse
      layout = true
    }

    // ... pads
    if (pads != null) {
      if (Array.isArray(pads)) {
        this.#widget.layout(pads.map((pad, ix) => ({ beat: ix + 1, pad })))
      } else {
        this.#widget.layout(Object.entries(pads).map(([beat, pad]) => ({ beat, pad })))
      }

      return
    }

    // ... default to using timeSignature + pulse
    if (layout) {
      this.#widget.timeSignature = this.#timeSignature
      this.#widget.pulse = this.#pulse
      this.#layout(this.#timeSignature, this.#pulse)
    }
  }

  click({ playing, stopped, beat }) {
    if (!playing && stopped) {
      this.#widget.click(0)
    } else {
      this.#widget.click(beat)
    }
  }

  #layout({ beats, divisions }, pulse) {
    if (divisions === 4 && pulse === 'eighth-doublet') {
      this.#eighthDoublets(beats)
    } else if (divisions === 8 && pulse === 'quarter') {
      this.#doubledEighths(beats)
    } else if ([3, 6, 9, 12].includes(beats) && divisions === 8 && pulse === 'dotted-quarter') {
      this.#dottedQuarter(beats)
    } else if (beats === 5 && divisions === 4 && pulse === 'quarter') {
      this.#fiveFour(beats)
    } else {
      const pads = [...Array(beats).keys()].map((v) => {
        return {
          pad: 'block',
          beat: `${v + 1}`,
        }
      })

      this.#widget.layout(pads)
    }
  }

  #eighthDoublets(beats) {
    const pads = []

    for (let i = 0; i < beats; i++) {
      pads.push({ pad: 'block', beat: `${i + 1}` })
      pads.push({ pad: 'diamond', beat: `${i + 1}.5` })
    }

    this.#widget.layout(pads)
  }

  #doubledEighths(beats) {
    const pads = []

    for (let i = 0; i < beats; i += 2) {
      pads.push({ pad: 'block', beat: `${i + 1}` })
      pads.push({ pad: 'diamond', beat: `${i + 2}` })
    }

    this.#widget.layout(pads)
  }

  #dottedQuarter(beats) {
    const pads = []

    for (let i = 0; i < beats; i++) {
      if ([2, 3, 5, 6, 8, 9, 11, 12].includes(i + 1)) {
        pads.push({ pad: 'diamond', beat: `${i + 1}` })
      } else {
        pads.push({ pad: 'block', beat: `${i + 1}` })
      }
    }

    this.#widget.layout(pads)
  }

  #fiveFour() {
    const pads = []

    for (let i = 0; i < 5; i++) {
      if ([2, 4, 5].includes(i + 1)) {
        pads.push({ pad: 'small-block', beat: `${i + 1}` })
      } else {
        pads.push({ pad: 'block', beat: `${i + 1}` })
      }
    }

    this.#widget.layout(pads)
  }
}

export const pads = new Pads()

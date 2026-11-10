import * as datastore from '../datastore/datastore.js'
import * as constants from '../constants.js'
import { parseTimeSignature } from '../util.js'

class Pads {
  #widget = document.querySelector('yam-pads')
  #track = null
  #timeSignature = { beats: 4, divisions: 4 }
  #pulse = 'quarter'

  #last = {
    beats: -1,
    divisions: -1,
  }

  initialise({ timeSignature, pulse, track }) {
    console.log('>>> initialise')

    this.timeSignature = timeSignature
    this.pulse = pulse
    this.track = track
  }

  reset({ timeSignature, pulse }) {
    console.log('>>> reset')

    this.timeSignature = timeSignature
    this.pulse = pulse
  }

  click({ playing, stopped, bar, beat }) {
    console.log('>>> click')

    const track = this.#track

    if (track == null) {
      this.#widget.click(beat)
      return
    }

    if (!playing && stopped) {
      this.#widget.click(0)
      return
    }

    if (playing && !stopped) {
      const sections = track.sections ?? []
      const section = sections.findLast((v) => v.start <= bar)
      const subsections = section?.subsections ?? []
      const subsection = subsections.findLast((v) => v.start <= bar)

      let timeSignature = this.#timeSignature
      let pulse = this.#pulse

      if (subsection != null) {
        timeSignature = parseTimeSignature(subsection.timeSignature)
        pulse = subsection.pulse
      } else if (section != null) {
        timeSignature = parseTimeSignature(section.timeSignature)
        pulse = section.pulse
      } else {
        // NTS: use #timeSignature and #pulse - tracks without sections/subsections allow the
        //      time signature and pulse to be set from the UI
      }

      const { beats, divisions } = timeSignature

      let invalidate = false

      if (!Number.isNaN(beats) && beats !== this.#last.beats && beats > 0 && beats <= 32) {
        this.#last.beats = beats
        invalidate = true
      }

      if (!Number.isNaN(divisions) && divisions !== this.#last.divisions && divisions > 0 && divisions <= 32) {
        this.#last.divisions = divisions
        invalidate = true
      }

      if (pulse != null && pulse !== this.#last.pulse) {
        this.#last.pulse = pulse
        invalidate = true
      }

      if (invalidate) {
        this.#layout({ beats, divisions }, pulse)
      }

      this.#widget.click(beat)
    }
  }

  set timeSignature(v) {
    console.log('>>> set::time-signature')

    const { beats, divisions } = parseTimeSignature(`${v}`)

    if (!Number.isNaN(beats) && !Number.isNaN(divisions)) {
      this.#timeSignature = { beats, divisions }
      this.#widget.timeSignature = { beats, divisions }

      this.#layout(this.#timeSignature, this.#pulse)
    } else {
      console.error(`invalid time signature pulse ${v}`)
    }
  }

  set pulse(v) {
    console.log('>>> set::pulse')

    if (constants.PULSES.includes(v)) {
      this.#pulse = v
      this.#widget.pulse = v

      this.#layout(this.#timeSignature, this.#pulse)
    } else {
      console.error(`invalid pulse ${v}`)
    }
  }

  set track(v) {
    console.log('>>> set::track')

    const track = datastore.tracks.get(v)

    this.#track = track

    if (track != null) {
      const { beats, divisions } = parseTimeSignature(`${v}`)

      if (!Number.isNaN(beats) && !Number.isNaN(divisions)) {
        this.#timeSignature = { beats, divisions }
        this.#widget.timeSignature = { beats, divisions }
      }

      if (constants.PULSES.includes(track.pulse)) {
        this.#pulse = track.pulse
        this.#widget.pulse = track.pulse
      }

      this.#layout(this.#timeSignature, this.#pulse)
    }
  }

  #layout({ beats, divisions }, pulse) {
    if (divisions === 4 && pulse === 'eighth-doublet') {
      this.#eightDoublets(beats)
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

  #eightDoublets(beats) {
    const pads = []

    for (let i = 0; i < beats; i++) {
      pads.push({ pad: 'block', beat: `${i + 1}` })
      pads.push({ pad: 'diamond', beat: `${i + 1}.5` })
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

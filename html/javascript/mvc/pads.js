import * as datastore from '../datastore/datastore.js'
import { parseTimeSignature } from '../util.js'

class Pads {
  #widget = document.querySelector('yam-pads')
  #track = null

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
      // const sections = track.sections ?? []
      // const section = sections.findLast((v) => v.start <= bar)
      // const subsections = section?.subsections ?? []
      // const subsection = subsections.findLast((v) => v.start <= bar)
      // const _beat = Number.parseFloat(beat, 10)
      //
      // if (subsection != null) {
      //   const { beats, divisions } = parseTimeSignature(subsection.timeSignature)
      //   this.#redraw(beat, { beats, divisions }, subsection.pulse)
      // } else if (section != null) {
      //   const { beats, divisions } = parseTimeSignature(section.timeSignature)
      //   this.#redraw(beat, { beats, divisions }, section.pulse)
      // } else {
      //   // NTS: use this.#timeSignature - tracks without sections/subsections allow the
      //   //      time signature to be set from the UI
      //   this.#redraw(beat, this.#timeSignature, track.pulse)
      // }

      this.#widget.redraw({ playing, stopped, bar, beat })
    }
  }

  set timeSignature(v) {
    console.log('>>> set::time-signature')

    const { beats, divisions } = parseTimeSignature(`${v}`)

    if (!Number.isNaN(beats) && !Number.isNaN(divisions)) {
      this.#widget.timeSignature = { beats, divisions }
    }
  }

  set pulse(v) {
    console.log('>>> set::pulse')
    this.#widget.pulse = v
  }

  set track(v) {
    console.log('>>> set::track')

    const track = datastore.tracks.get(v)

    this.#track = track
    this.#widget.track = track

    if (track != null) {
      const { beats, divisions } = parseTimeSignature(track.timeSignature)
      const pulse = track.pulse

      this.#widget.timeSignature = { beats, divisions }
      this.#widget.pulse = pulse
    }
  }
}

export const pads = new Pads()

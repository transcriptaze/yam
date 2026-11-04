import { parseTimeSignature } from '../util.js'

class Pads {
  #widget = document.querySelector('yam-pads')

  initialise({ timeSignature, pulse, track }) {
    console.log('>>> initialise')

    this.timeSignature = timeSignature
    this.#widget.pulse = pulse
    this.#widget.track = track
  }

  reset({ timeSignature, pulse }) {
    console.log('>>> reset')

    this.timeSignature = timeSignature
    this.#widget.pulse = pulse
  }

  click(state) {
    console.log('>>> click')
    this.#widget.redraw(state)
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
    this.#widget.track = v
  }
}

export const pads = new Pads()

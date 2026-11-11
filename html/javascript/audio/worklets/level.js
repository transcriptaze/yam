const 𝜏 = 0.5
const FADE = 0.064 // 64ms

export class Level {
  #fs = 48000
  #𝛅g = (𝜏 * this.#fs) / 10000
  #𝛵 = 0.6321205588 / this.#𝛅g
  #gain = 0.0
  #eh = 1.03059554475

  constructor(fs) {
    this.#fs = fs
    this.#𝛅g = (𝜏 * fs) / 10000
    this.#𝛵 = 0.6321205588 / this.#𝛅g
    this.#eh = Math.exp((Math.LN2 * 128) / (FADE * fs))
  }

  get level() {
    return this.#gain
  }

  fadeIn() {
    if (this.#gain < 0.999) {
      this.#gain += this.#𝛵 * (1 - this.#gain)
    } else {
      this.#gain = 1
    }

    return this.#gain
  }

  // 1-eˣ
  fadeOut() {
    if (this.#gain > 0.001) {
      const eˣ = Math.min((2 - this.#gain) * this.#eh, 2)

      this.#gain = 2 - eˣ
    } else {
      this.#gain = 0
    }

    return this.#gain
  }
}

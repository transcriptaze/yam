const FADE = 0.064 // 64ms

export class Level {
  #eh = 1.03059554475
  #gain = 0.0

  constructor(fs, blockSize) {
    this.#eh = Math.exp((Math.LN2 * blockSize) / (FADE * fs))
  }

  get level() {
    return this.#gain
  }

  // 1-e⁻ˣ
  fadeIn() {
    const e = Math.max((2 - this.#gain) / this.#eh, 1)

    this.#gain = this.#gain < 0.999 ? 2 - e : 1

    return this.#gain
  }

  // 1-eˣ
  fadeOut() {
    const eˣ = Math.min((2 - this.#gain) * this.#eh, 2)

    this.#gain = this.#gain > 0.001 ? 2 - eˣ : 0

    return this.#gain
  }
}

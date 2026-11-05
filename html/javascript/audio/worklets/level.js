const 𝜏 = 0.5
const EPS = 0.001

export class Level {
  #fs = 44100
  #𝛅g = (𝜏 * this.#fs) / 10000
  #𝛵 = 0.6321205588 / this.#𝛅g
  #gain = 0.0
  #gainʼ = 1.0
  #grow = 1.40189

  constructor(fs) {
    this.#fs = fs
    this.#𝛅g = (𝜏 * fs) / 10000
    this.#𝛵 = 0.6321205588 / this.#𝛅g
    this.#grow = 1 / (1 - this.#𝛵)
  }

  get level() {
    return this.#gain
  }

  fadeIn() {
    if (this.#gain < 0.999) {
      this.#gain += this.#𝛵 * (1 - this.#gain)
      this.#gainʼ = 1 - this.#gain
    } else {
      this.#gain = 1
      this.#gainʼ = 0
    }

    return this.#gain
  }

  // fadeOut() {
  //   if (this.#gain > 0.001) {
  //     this.#gain -= this.#𝛵 * this.#gain
  //   } else {
  //     this.#gain = 0.0
  //   }
  //
  //   return this.#gain
  // }

  // 'reverse exponential'
  fadeOut() {
    if (this.#gainʼ < 0.999) {
      this.#gainʼ = Math.min(Math.max(this.#gainʼ, EPS) * this.#grow, 1)
      this.#gain = 1 - this.#gainʼ
    } else {
      this.#gainʼ = 1
      this.#gain = 0
    }

    return this.#gain
  }
}

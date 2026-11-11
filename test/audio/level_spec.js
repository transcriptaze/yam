import { describe, it } from 'mocha'
import { expect } from 'chai'
import * as level from '../../html/javascript/audio/worklets/level.js'

const FS = 48000

describe('fade-in/fade-out on start/stop', function () {
  it('fade-in', function () {
    const l = new level.Level(FS)

    expect(l.level).to.equal(0)

    // ~64ms to fade in
    expect(l.fadeIn()).to.be.approximately(0.2634, 0.0001)
    expect(l.fadeIn()).to.be.approximately(0.4574, 0.0001)
    expect(l.fadeIn()).to.be.approximately(0.6003, 0.0001)
    expect(l.fadeIn()).to.be.approximately(0.7056, 0.0001)
    expect(l.fadeIn()).to.be.approximately(0.7831, 0.0001)
    expect(l.fadeIn()).to.be.approximately(0.8402, 0.0001)
    expect(l.fadeIn()).to.be.approximately(0.8823, 0.0001)
    expect(l.fadeIn()).to.be.approximately(0.9133, 0.0001)
    expect(l.fadeIn()).to.be.approximately(0.9361, 0.0001)
    expect(l.fadeIn()).to.be.approximately(0.953, 0.0001)
    expect(l.fadeIn()).to.be.approximately(0.9654, 0.0001)
    expect(l.fadeIn()).to.be.approximately(0.9745, 0.0001)
    expect(l.fadeIn()).to.be.approximately(0.9812, 0.0001)
    expect(l.fadeIn()).to.be.approximately(0.9862, 0.0001)
    expect(l.fadeIn()).to.be.approximately(0.9898, 0.0001)
    expect(l.fadeIn()).to.be.approximately(0.9925, 0.0001)
    expect(l.fadeIn()).to.be.approximately(0.9945, 0.0001)
    expect(l.fadeIn()).to.be.approximately(0.9959, 0.0001)
    expect(l.fadeIn()).to.be.approximately(0.997, 0.0001)
    expect(l.fadeIn()).to.be.approximately(0.9978, 0.0001)
    expect(l.fadeIn()).to.be.approximately(0.9984, 0.0001)
    expect(l.fadeIn()).to.be.approximately(0.9988, 0.0001)
    expect(l.fadeIn()).to.be.approximately(0.9991, 0.0001)
    expect(l.fadeIn()).to.be.approximately(1.0, 0.0001)
    expect(l.fadeIn()).to.be.approximately(1.0, 0.0001)
  })

  it('fadeOut::1-eˣ', function () {
    const l = new level.Level(FS)

    while (l.level < 1) {
      l.fadeIn()
    }

    // ?? ms to fade out
    expect(l.level).to.equal(1)
    expect(l.fadeOut()).to.be.approximately(0.9707, 0.0001)
    expect(l.fadeOut()).to.be.approximately(0.9405, 0.0001)
    expect(l.fadeOut()).to.be.approximately(0.9095, 0.0001)
    expect(l.fadeOut()).to.be.approximately(0.8775, 0.0001)
    expect(l.fadeOut()).to.be.approximately(0.8446, 0.0001)
    expect(l.fadeOut()).to.be.approximately(0.8108, 0.0001)
    expect(l.fadeOut()).to.be.approximately(0.7759, 0.0001)
    expect(l.fadeOut()).to.be.approximately(0.7401, 0.0001)
    expect(l.fadeOut()).to.be.approximately(0.7032, 0.0001)
    expect(l.fadeOut()).to.be.approximately(0.6652, 0.0001)
    expect(l.fadeOut()).to.be.approximately(0.626, 0.0001)
    expect(l.fadeOut()).to.be.approximately(0.5858, 0.0001)
    expect(l.fadeOut()).to.be.approximately(0.5443, 0.0001)
    expect(l.fadeOut()).to.be.approximately(0.5017, 0.0001)
    expect(l.fadeOut()).to.be.approximately(0.4578, 0.0001)
    expect(l.fadeOut()).to.be.approximately(0.4126, 0.0001)
    expect(l.fadeOut()).to.be.approximately(0.3661, 0.0001)
    expect(l.fadeOut()).to.be.approximately(0.3182, 0.0001)
    expect(l.fadeOut()).to.be.approximately(0.2689, 0.0001)
    expect(l.fadeOut()).to.be.approximately(0.2182, 0.0001)
    expect(l.fadeOut()).to.be.approximately(0.166, 0.0001)
    expect(l.fadeOut()).to.be.approximately(0.1122, 0.0001)
    expect(l.fadeOut()).to.be.approximately(0.0569, 0.0001)
    expect(l.fadeOut()).to.be.approximately(0, 0.0001)

    // // ?? ms to fade out
    // console.log(l.level)
    // console.log(l.fadeOut())
    // console.log(l.fadeOut())
    // console.log(l.fadeOut())
    // console.log(l.fadeOut())
    // console.log(l.fadeOut())
    // console.log(l.fadeOut())
    // console.log(l.fadeOut())
    // console.log(l.fadeOut())
    // console.log(l.fadeOut())
    // console.log(l.fadeOut())
    // console.log(l.fadeOut())
    // console.log(l.fadeOut())
    // console.log(l.fadeOut())
    // console.log(l.fadeOut())
    // console.log(l.fadeOut())
    // console.log(l.fadeOut())
    // console.log(l.fadeOut())
    // console.log(l.fadeOut())
    // console.log(l.fadeOut())
    // console.log(l.fadeOut())
    // console.log(l.fadeOut())
    // console.log(l.fadeOut())
    // console.log(l.fadeOut())
    // console.log(l.fadeOut())
  })
})

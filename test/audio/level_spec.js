import { describe, it } from 'mocha'
import { expect } from 'chai'
import * as level from '../../html/javascript/audio/worklets/level.js'

const FS = 48000
const BLOCKSIZE = 128

describe('fade-in/fade-out on start/stop', function () {
  it('fade-in', function () {
    const l = new level.Level(FS, BLOCKSIZE)

    // ~64ms to fade in
    expect(l.level).to.equal(0)
    expect(l.fadeIn()).to.be.approximately(0.0569, 0.001)
    expect(l.fadeIn()).to.be.approximately(0.1123, 0.001)
    expect(l.fadeIn()).to.be.approximately(0.166, 0.001)
    expect(l.fadeIn()).to.be.approximately(0.2182, 0.001)
    expect(l.fadeIn()).to.be.approximately(0.2689, 0.001)
    expect(l.fadeIn()).to.be.approximately(0.3182, 0.001)
    expect(l.fadeIn()).to.be.approximately(0.3661, 0.001)
    expect(l.fadeIn()).to.be.approximately(0.4126, 0.001)
    expect(l.fadeIn()).to.be.approximately(0.4578, 0.001)
    expect(l.fadeIn()).to.be.approximately(0.5017, 0.001)
    expect(l.fadeIn()).to.be.approximately(0.5443, 0.001)
    expect(l.fadeIn()).to.be.approximately(0.5858, 0.001)
    expect(l.fadeIn()).to.be.approximately(0.626, 0.001)
    expect(l.fadeIn()).to.be.approximately(0.6652, 0.001)
    expect(l.fadeIn()).to.be.approximately(0.7032, 0.001)
    expect(l.fadeIn()).to.be.approximately(0.7401, 0.001)
    expect(l.fadeIn()).to.be.approximately(0.7759, 0.001)
    expect(l.fadeIn()).to.be.approximately(0.8108, 0.001)
    expect(l.fadeIn()).to.be.approximately(0.8446, 0.001)
    expect(l.fadeIn()).to.be.approximately(0.8775, 0.001)
    expect(l.fadeIn()).to.be.approximately(0.9095, 0.001)
    expect(l.fadeIn()).to.be.approximately(0.9405, 0.001)
    expect(l.fadeIn()).to.be.approximately(0.9707, 0.001)
    expect(l.fadeIn()).to.be.approximately(1.0, 0.001)
    expect(l.fadeIn()).to.be.approximately(1.0, 0.001)
  })

  it('fade-out', function () {
    const l = new level.Level(FS, BLOCKSIZE)

    while (l.level < 1) {
      l.fadeIn()
    }

    // ~64ms to fade out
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
  })
})

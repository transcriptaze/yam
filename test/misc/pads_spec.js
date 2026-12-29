import { describe, it } from 'mocha'
import { expect } from 'chai'
import * as util from '../../html/javascript/util.js'

describe.only('tests default pads', function () {
  it('6/8, dotted quarters', function () {
    const expected = { 1: 'block', 2: 'diamond', 3: 'diamond', 4: 'block', 5: 'diamond', 6: 'diamond' }
    const pads = util.defaultPads('6:8', 'dotted-quarter')

    expect(pads).to.deep.equal(expected)
  })

  it('eighth-doublets', function () {
    const expected = { 1: 'block', 1.5: 'diamond', 2: 'block', 2.5: 'diamond', 3: 'block', 3.5: 'diamond', 4: 'block', 4.5: 'diamond' }
    const pads = util.defaultPads('4:4', 'eighth-doublet')

    expect(pads).to.deep.equal(expected)
  })

  it('doubled eighths', function () {
    const expected = { 1: 'block', 2: 'diamond', 3: 'block', 4: 'diamond', 5: 'block', 6: 'diamond' }
    const pads = util.defaultPads('6:8', 'quarter')

    expect(pads).to.deep.equal(expected)
  })

  it('default', function () {
    const expected = { 1: 'block', 2: 'block', 3: 'block', 4: 'block', 5: 'block' }
    const pads = util.defaultPads('5:4', 'quarter')

    expect(pads).to.deep.equal(expected)
  })
})

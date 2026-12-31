import { describe, it } from 'mocha'
import { expect } from 'chai'
import * as compiler from '../../html/javascript/audio/vm/compiler.js'
import { OPCODES, SUBDIVISIONS } from '../../html/javascript/audio/vm/constants.js'

describe('no track', function () {
  it('1:4, 120BPM, quarter notes', function () {
    // prettier-ignore
    const expected = {
      UUID: '00000000-0000-0000-0000-000000000000',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4},
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      script: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(null)

    expect(script).to.deep.equal(expected)
  })
})

describe('basic track', function () {
  it('1:4, 120BPM, quarter notes', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '2:4',
      pulse: 'quarter',
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 2, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block' },
      script: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('2:4, 120BPM, quarter notes', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '2:4',
      pulse: 'quarter',
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 2, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block' },
      script: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('3:4, 120BPM, quarter notes', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '3:4',
      pulse: 'quarter',
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 3, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block' },
      script: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('4:4, 120BPM, quarter notes', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('5:4, 120BPM, quarter notes', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '5:4',
      pulse: 'quarter',
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 5, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block', 5:'block' },
      script: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('6:8, 120BPM, dotted quarter notes', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '6:8',
      pulse: 'dotted-quarter',
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 6, divisions: 8 },
      subdivisions: SUBDIVISIONS.DOTTED_QUARTERS,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'diamond', 3:'diamond', 4:'block', 5:'diamond', 6:'diamond' },
      script: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK }, // FIXME redundant ops
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: 4   }, op: OPCODES.TOCK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.SKIP },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('sections - 6:8, dotted quarter notes', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          measures: 4,
        },
        {
          measures: 4,
          timeSignature: '6:8',
          pulse: 'dotted-quarter',
        },
        {
          measures: 4,
          timeSignature: '4:4',
          pulse: 'quarter',
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 13,   beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 13,   beat: 1   }, op: OPCODES.PADS,           pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},
        { at: { measure: 5,    beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: { beats:6, divisions:8 }},
        { at: { measure: 9,    beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: { beats:4, divisions:4 }},
        { at: { measure: 5,    beat: 1   }, op: OPCODES.SUBDIVISIONS,   subdivisions: 'dotted-quarter' },
        { at: { measure: 9,    beat: 1   }, op: OPCODES.SUBDIVISIONS,   subdivisions: 'quarter' },
        { at: { measure: 5,    beat: 1   }, op: OPCODES.PADS,           pads: { 1:'block', 2:'diamond', 3:'diamond', 4:'block', 5:'diamond', 6:'diamond' }},
        { at: { measure: 9,    beat: 1   }, op: OPCODES.PADS,           pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},
        { at: { measure: '5+', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '5+', beat: 4   }, op: OPCODES.TOCK },
        { at: { measure: '5+', beat: '*' }, op: OPCODES.SKIP },
        { at: { measure: '9+', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '9+', beat: '*' }, op: OPCODES.TOCK },
        { at: { measure: '*',  beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*',  beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })
})

describe('track with delay', function () {
  it('no delay', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          name: 'count-in',
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('1250ms delay', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          name: 'count-in',
          delay: 1250,
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 1250,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })
})

describe('stop', function () {
  it('unspecified measures', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          name: 'verse',
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('8 bars, no loops', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          name: 'verse',
          measures: 8,
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure:   9, beat: 1   }, op: OPCODES.STOP },
        { at: { measure:   9, beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('default count-in', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          name: 'count-in',
          role: 'count-in',
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 2,   beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 2,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},
        { at: { measure: 1,   beat: '*' }, op: OPCODES.STICKS },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('default pickup', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          name: 'Pickup Bar',
          role: 'anacrusis',
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 2,   beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 2,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},
        { at: { measure: 1,   beat: 4   }, op: OPCODES.TOCK },
        { at: { measure: 1,   beat: '*' }, op: OPCODES.STICKS },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })
})

describe('dings', function () {
  it('track dings', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      dings: ['2:3.5'],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 2,   beat: 3.5 }, op: OPCODES.DING },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('section dings', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          name: 'verse',
          measures: 8,
          dings: ['4:3.5'],
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 9,   beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 9,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},
        { at: { measure: 4,   beat: 3.5 }, op: OPCODES.DING },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('subsection: inherited dings', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          name: 'verse',
          dings: ['4:3.5'],
          subsections: [
            {
              measures: 8,
            },
          ],
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 9,   beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 9,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},
        { at: { measure: 4,   beat: 3.5 }, op: OPCODES.DING },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('subsection dings', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          name: 'verse',
          subsections: [
            {
              measures: 4,
            },
            {
              measures: 4,
              dings: ['1:3.5'],
            },
          ],
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 9,   beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 9,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},
        { at: { measure: 5,   beat: 3.5 }, op: OPCODES.DING },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('multi-section dings', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          name: 'verse',
          measures: 8,
        },
        {
          name: 'verse',
          measures: 8,
          dings: ['5:3.5'],
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 17,  beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 17,  beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},
        { at: { measure: 13,  beat: 3.5 }, op: OPCODES.DING },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('out-of-range dings', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          name: 'verse',
          measures: 8,
        },
        {
          name: 'verse',
          measures: 4,
          dings: ['5:3.5', '4:4'],
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 13,  beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 13,  beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},
        { at: { measure: 12,  beat: 4   }, op: OPCODES.DING },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('duplicate dings', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      dings: ['4:3.5'],
      sections: [
        {
          name: 'verse',
          measures: 8,
          dings: ['4:3.5'],
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 9,   beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 9,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},
        { at: { measure: 4,   beat: 3.5 }, op: OPCODES.DING },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('unordered dings', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      dings: ['5:4.5'],
      sections: [
        {
          name: 'verse',
          measures: 8,
          dings: ['7:1', '2:3.75', '2:3.25'],
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 9,   beat: 1    }, op: OPCODES.STOP },
        { at: { measure: 9,   beat: 1    }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},
        { at: { measure: 2,   beat: 3.25 }, op: OPCODES.DING },
        { at: { measure: 2,   beat: 3.75 }, op: OPCODES.DING },
        { at: { measure: 5,   beat: 4.5  }, op: OPCODES.DING },
        { at: { measure: 7,   beat: 1    }, op: OPCODES.DING },
        { at: { measure: '*', beat: 1    }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*'  }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })
})

describe('count-in', function () {
  it('4:4, 1 bar count-in', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          role: 'count-in',
          measures: 1,
        },
        {
          role: 'verse',
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 1,   beat: '*' }, op: OPCODES.STICKS },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('4:4, 2 bar count-in', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          role: 'count-in',
          measures: 2,
        },
        {
          role: 'verse',
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 1,   beat: '*' }, op: OPCODES.STICKS },
        { at: { measure: 2,   beat: '*' }, op: OPCODES.STICKS },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('4:4, 2 bar 1-2, 1-2-3-4 count-in ', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          role: 'count-in',
          subsections: [
            {
              measures: 1,
              clicks: [1, 3],
            },
            {
              measures: 1,
              clicks: [1, 2, 3, 4],
            },
          ],
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 1,   beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: 1,   beat: 3   }, op: OPCODES.STICKS },
        { at: { measure: 1,   beat: '*' }, op: OPCODES.SKIP },

        { at: { measure: 2,   beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: 2,   beat: 2   }, op: OPCODES.STICKS },
        { at: { measure: 2,   beat: 3   }, op: OPCODES.STICKS },
        { at: { measure: 2,   beat: 4   }, op: OPCODES.STICKS },
        { at: { measure: 2,   beat: '*' }, op: OPCODES.SKIP },

        { at: { measure: 3, beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 3, beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},

        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = sort(compiler.compile(track))

    expect(script).to.deep.equal(expected)
  })
})

describe('anacrusis', function () {
  it('1 bar default pickup @start', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          role: 'anacrusis',
          measures: 1,
        },
        {
          role: 'verse',
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 1,   beat: 4   }, op: OPCODES.TOCK },
        { at: { measure: 1,   beat: '*' }, op: OPCODES.STICKS },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('2 bar default pickup @start', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          role: 'anacrusis',
          measures: 2,
        },
        {
          role: 'verse',
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 2,   beat: 4   }, op: OPCODES.TOCK },
        { at: { measure: 1,   beat: '*' }, op: OPCODES.STICKS },
        { at: { measure: 2,   beat: '*' }, op: OPCODES.STICKS },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('1 bar default pickup somewhere in the middle', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          role: 'verse',
          measures: 4,
        },
        {
          role: 'anacrusis',
          measures: 1,
        },
        {
          role: 'verse',
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 5,   beat: 4   }, op: OPCODES.TOCK },
        { at: { measure: 5,   beat: '*' }, op: OPCODES.STICKS },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('2 bar default pickup somewhere in the middle', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          role: 'verse',
          measures: 4,
        },
        {
          role: 'anacrusis',
          measures: 2,
        },
        {
          role: 'verse',
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 6,   beat: 4   }, op: OPCODES.TOCK },
        { at: { measure: 5,   beat: '*' }, op: OPCODES.STICKS },
        { at: { measure: 6,   beat: '*' }, op: OPCODES.STICKS },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('1 bar pickup with on-beat clicks', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          role: 'anacrusis',
          measures: 1,
          clicks: [3, 4],
        },
        {
          role: 'verse',
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 1,   beat: 3   }, op: OPCODES.TOCK },
        { at: { measure: 1,   beat: 4   }, op: OPCODES.TOCK },
        { at: { measure: 1,   beat: '*' }, op: OPCODES.STICKS },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('1 bar pickup with off-beat clicks', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          role: 'anacrusis',
          measures: 1,
          clicks: [4.5],
        },
        {
          role: 'verse',
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 1,   beat: 4.5 }, op: OPCODES.TOCK },
        { at: { measure: 1,   beat: '*' }, op: OPCODES.STICKS },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })
})

describe('tempo', function () {
  it('120 BPM to 80BPM', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          measures: 4,
        },
        {
          measures: 4,
          tempo: 80,
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 9,   beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 9,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},
        { at: { measure: 5,   beat: 1   }, op: OPCODES.TEMPO, tempo: 80 },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK  },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })
})

describe('time signature', function () {
  it('4:4 to 3:4', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          measures: 4,
        },
        {
          measures: 4,
          timeSignature: '3:4',
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 9,   beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 9,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},
        { at: { measure: 5,   beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: { beats:3, divisions:4 }},
        { at: { measure: 5,   beat: 1   }, op: OPCODES.PADS,           pads: { 1:'block', 2:'block', 3:'block' }},

        { at: { measure: '5+', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '5+', beat: '*' }, op: OPCODES.TOCK },

        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK  },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })
})

describe('subdivisions', function () {
  it('quarter notes to eighth doublets', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          measures: 4,
        },
        {
          measures: 4,
          pulse: 'eighth-doublet',
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 9,   beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 9,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},
        { at: { measure: 5,   beat: 1   }, op: OPCODES.SUBDIVISIONS, subdivisions: 'eighth-doublet' },
        { at: { measure: 5,   beat: 1   }, op: OPCODES.PADS,         pads: { 1:'block', 1.5:'diamond', 2:'block', 2.5:'diamond', 3:'block', 3.5:'diamond', 4:'block', 4.5:'diamond'}},

        { at: { measure: '5+', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '5+', beat: '*' }, op: OPCODES.TOCK },

        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK  },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })
})

describe('clicks', function () {
  it('section: beats array', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          measures: 4,
          clicks: [1, 4],
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 5, beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 5, beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},

        { at: { measure: 1, beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: 1, beat: 4   }, op: OPCODES.TOCK  },
        { at: { measure: 1, beat: '*' }, op: OPCODES.SKIP  },

        { at: { measure: 2, beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: 2, beat: 4   }, op: OPCODES.TOCK  },
        { at: { measure: 2, beat: '*' }, op: OPCODES.SKIP  },

        { at: { measure: 3, beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: 3, beat: 4   }, op: OPCODES.TOCK  },
        { at: { measure: 3, beat: '*' }, op: OPCODES.SKIP  },

        { at: { measure: 4, beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: 4, beat: 4   }, op: OPCODES.TOCK  },
        { at: { measure: 4, beat: '*' }, op: OPCODES.SKIP  },

        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK  },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('section: beats array, infinite measures', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          clicks: [1, 4],
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: '*', beat: 4   }, op: OPCODES.TOCK  },
        { at: { measure: '*', beat: '*' }, op: OPCODES.SKIP  },

        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK  },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('section: beats map', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          measures: 4,
          clicks: {
            1: 'sticks',
            3: 'tack',
            4: 'ding',
          },
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 5, beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 5, beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},

        { at: { measure: 1, beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: 1, beat: 3   }, op: OPCODES.TACK   },
        { at: { measure: 1, beat: 4   }, op: OPCODES.DING   },
        { at: { measure: 1, beat: '*' }, op: OPCODES.SKIP   },

        { at: { measure: 2, beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: 2, beat: 3   }, op: OPCODES.TACK   },
        { at: { measure: 2, beat: 4   }, op: OPCODES.DING   },
        { at: { measure: 2, beat: '*' }, op: OPCODES.SKIP  },

        { at: { measure: 3, beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: 3, beat: 3   }, op: OPCODES.TACK   },
        { at: { measure: 3, beat: 4   }, op: OPCODES.DING   },
        { at: { measure: 3, beat: '*' }, op: OPCODES.SKIP  },

        { at: { measure: 4, beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: 4, beat: 3   }, op: OPCODES.TACK   },
        { at: { measure: 4, beat: 4   }, op: OPCODES.DING   },
        { at: { measure: 4, beat: '*' }, op: OPCODES.SKIP  },

        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK  },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('section: beats map, infinite measures', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          clicks: {
            1: 'sticks',
            3: 'tack',
            4: 'ding',
          },
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: '*', beat: 3   }, op: OPCODES.TACK   },
        { at: { measure: '*', beat: 4   }, op: OPCODES.DING   },
        { at: { measure: '*', beat: '*' }, op: OPCODES.SKIP   },

        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK  },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('track: beats array', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      clicks: [1, 4],
      sections: [
        {
          measures: 4,
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 5,   beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 5,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},

        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: 4   }, op: OPCODES.TOCK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.SKIP },

        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('track: beats map', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      clicks: {
        1: 'sticks',
        4: 'tack',
      },
      sections: [
        {
          measures: 4,
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 5,   beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 5,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},

        { at: { measure: '*', beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: '*', beat: 4   }, op: OPCODES.TACK   },
        { at: { measure: '*', beat: '*' }, op: OPCODES.SKIP   },

        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK  },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('track + section clicks', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      clicks: {
        1: 'sticks',
        4: 'tack',
      },
      sections: [
        {
          measures: 4,
        },
        {
          measures: 4,
          clicks: {
            2: 'ding',
            3: 'tock',
          },
        },
        {
          measures: 4,
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 5, beat: 2   }, op: OPCODES.DING },
        { at: { measure: 5, beat: 3   }, op: OPCODES.TOCK },
        { at: { measure: 5, beat: '*' }, op: OPCODES.SKIP },

        { at: { measure: 6, beat: 2   }, op: OPCODES.DING },
        { at: { measure: 6, beat: 3   }, op: OPCODES.TOCK },
        { at: { measure: 6, beat: '*' }, op: OPCODES.SKIP },

        { at: { measure: 7, beat: 2   }, op: OPCODES.DING },
        { at: { measure: 7, beat: 3   }, op: OPCODES.TOCK },
        { at: { measure: 7, beat: '*' }, op: OPCODES.SKIP },

        { at: { measure: 8, beat: 2   }, op: OPCODES.DING },
        { at: { measure: 8, beat: 3   }, op: OPCODES.TOCK },
        { at: { measure: 8, beat: '*' }, op: OPCODES.SKIP },

        { at: { measure: 13,  beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 13,  beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},

        { at: { measure: '*', beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK }, // pruned by linker
        { at: { measure: '*', beat: 4   }, op: OPCODES.TACK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.SKIP },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK }, // pruned by linker
      ],
    }

    const script = sort(compiler.compile(track))

    expect(script).to.deep.equal(expected)
  })

  it('section clicks with count-in + anacrusis', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          role: 'count-in',
          subsections: [
            {
              measures: 2,
            },
          ],
        },
        {
          role: 'anacrusis',
          clicks: [4.5],
        },
        {
          measures: 4,
        },
        {
          measures: 2,
          clicks: {
            1: 'sticks',
            4: 'tack',
          },
        },
        {
          measures: 4,
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        // ... count-in
        { at: { measure: 1, beat: '*' }, op: OPCODES.STICKS },
        { at: { measure: 2, beat: '*' }, op: OPCODES.STICKS },

        // ... pickup bar
        { at: { measure: 3, beat: 4.5 }, op: OPCODES.TOCK },
        { at: { measure: 3, beat: '*' }, op: OPCODES.STICKS },

        // ... custom clicks
        { at: { measure: 8, beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: 8, beat: 4   }, op: OPCODES.TACK },
        { at: { measure: 8, beat: '*' }, op: OPCODES.SKIP },

        { at: { measure: 9, beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: 9, beat: 4   }, op: OPCODES.TACK },
        { at: { measure: 9, beat: '*' }, op: OPCODES.SKIP },

        // ... stop
        { at: { measure: 14, beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 14, beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},

        // ... default
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = sort(compiler.compile(track))

    expect(script).to.deep.equal(expected)
  })
})

describe('subsections', function () {
  it('tempo', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          measures: 4,
        },
        {
          subsections: [
            {
              measures: 4,
              tempo: 80,
            },
          ],
        },
        {
          measures: 4,
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 13,  beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 13,  beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},
        { at: { measure: 5,   beat: 1   }, op: OPCODES.TEMPO, tempo: 80 },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK  },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('time signature', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          measures: 4,
        },
        {
          subsections: [
            {
              measures: 4,
              timeSignature: '5:4',
            },
          ],
        },
        {
          measures: 4,
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 13,  beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 13,  beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},
        { at: { measure: 5,   beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: { beats:5, divisions:4 }},
        { at: { measure: 5,   beat: 1   }, op: OPCODES.PADS,           pads: { 1:'block', 2:'block', 3:'block', 4:'block', 5:'block' }},

        { at: { measure: '5+', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '5+', beat: '*' }, op: OPCODES.TOCK },

        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK  },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('subdivisions', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          measures: 4,
        },
        {
          subsections: [
            {
              measures: 4,
              pulse: 'dotted-quarter',
            },
          ],
        },
        {
          measures: 4,
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 13,  beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 13,  beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},
        { at: { measure: 5,   beat: 1   }, op: OPCODES.SUBDIVISIONS, subdivisions: 'dotted-quarter' },
        { at: { measure: 5,   beat: 1   }, op: OPCODES.PADS,         pads: { 1:'block', 2:'block', 3:'block', 4:'block' }}, // FIXME 4:4, dotted-quarter ???

        { at: { measure: '5+', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '5+', beat: '*' }, op: OPCODES.TOCK },

        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK  },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })
})

describe('loops', function () {
  it('loops: 5', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      loops: 5,
      sections: [
        {
          role: 'count-in',
          measures: 1,
        },
        {
          measures: 4,
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: 5,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        { at: { measure: 6,   beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 6,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},
        { at: { measure: 1,   beat: '*' }, op: OPCODES.STICKS },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })
})

describe('pads', function () {
  it('track - default pads, 4:4', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block',2:'block',3:'block',4:'block'},
      script: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('track - default pads, 3:4', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '3:4',
      pulse: 'quarter',
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 3, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block',2:'block',3:'block'},
      script: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('track - default pads, 5:4', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '5:4',
      pulse: 'quarter',
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 5, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: {1:'block',2:'block',3:'block',4:'block',5:'block'},
      script: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('track - default pads, 6:8, dotted-quarter', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '6:8',
      pulse: 'dotted-quarter',
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 6, divisions: 8 },
      subdivisions: SUBDIVISIONS.DOTTED_QUARTERS,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: {1:'block',2:'diamond',3:'diamond',4:'block', 5:'diamond', 6:'diamond'},
      script: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: 4   }, op: OPCODES.TOCK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.SKIP },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('track - default pads, 6:8, quarter', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '6:8',
      pulse: 'quarter',
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 6, divisions: 8 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: {1:'block',2:'diamond',3:'block',4:'diamond', 5:'block', 6:'diamond'},
      script: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('track - default pads, 4:4, eighth doublets', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'eighth-doublet',
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 4, divisions: 4 },
      subdivisions: SUBDIVISIONS.EIGHTH_DOUBLETS,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: {1:'block',1.5:'diamond',2:'block', 2.5:'diamond', 3:'block', 3.5:'diamond', 4:'block',4.5:'diamond'},
      script: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('track - pads override', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '5:4',
      pulse: 'quarter',
      pads: ['block', 'small-block', 'block', 'small-block', 'diamond'],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: { beats: 5, divisions: 4 },
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: ['block','small-block','block', 'small-block', 'diamond'],
      script: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('section - time-signature', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          measures: 4,
        },
        {
          measures: 4,
          timeSignature: '5:4',
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: {beats:4, divisions: 4},
            subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block'},
      script: [
        { at: { measure: 9,   beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 9,   beat: 1   }, op: OPCODES.PADS,           pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},
        { at: { measure: 5,   beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: { beats:5, divisions:4 }},
        { at: { measure: 5,   beat: 1   }, op: OPCODES.PADS,           pads: { 1:'block', 2:'block', 3:'block', 4:'block', 5:'block' }},

        { at: { measure: '5+', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '5+', beat: '*' }, op: OPCODES.TOCK },

        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('section - pulse', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          measures: 4,
        },
        {
          measures: 4,
          pulse: 'eighth-doublet',
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: {beats:4, divisions: 4},
            subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block'},
      script: [
        { at: { measure: 9,   beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 9,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block'}},
        { at: { measure: 5,   beat: 1   }, op: OPCODES.SUBDIVISIONS, subdivisions: 'eighth-doublet' },
        { at: { measure: 5,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 1.5:'diamond', 2:'block', 2.5:'diamond', 3:'block', 3.5: 'diamond', 4:'block', 4.5:'diamond' }},

        { at: { measure: '5+', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '5+', beat: '*' }, op: OPCODES.TOCK },

        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('section - time-signature + pulse', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          measures: 4,
        },
        {
          measures: 4,
          timeSignature: '5:4',
          pulse: 'eighth-doublet',
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: {beats:4, divisions: 4},
            subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block'},
      script: [
        { at: { measure: 9,   beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 9,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block'}},
        { at: { measure: 5,   beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: { beats:5, divisions:4 }},
        { at: { measure: 5,   beat: 1   }, op: OPCODES.SUBDIVISIONS,   subdivisions: 'eighth-doublet' },
        { at: { measure: 5,   beat: 1   }, op: OPCODES.PADS,           pads: { 1:'block', 1.5:'diamond', 2:'block', 2.5:'diamond', 3:'block', 3.5:'diamond', 4:'block', 4.5:'diamond', 5:'block', 5.5:'diamond' }},

        { at: { measure: '5+', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '5+', beat: '*' }, op: OPCODES.TOCK },

        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('section - pads override', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          measures: 4,
        },
        {
          measures: 4,
          pads: { 1: 'block', 2: 'small-block', 3: 'block', 4: 'diamond' },
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: {beats:4, divisions: 4},
            subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block'},
      script: [
        { at: { measure: 9, beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 9, beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block'}},
        { at: { measure: 5, beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'small-block', 3:'block', 4:'diamond' }},
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('section - time-signature + pads override', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          measures: 4,
        },
        {
          measures: 4,
          timeSignature: '5:4',
          pads: { 1: 'block', 2: 'small-block', 3: 'block', 4: 'small-block', 5: 'diamond' },
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: {beats:4, divisions: 4},
            subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block'},
      script: [
        { at: { measure: 9, beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 9, beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block'}},

        { at: { measure: 5, beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: { beats:5, divisions:4 }},
        { at: { measure: 5, beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'small-block', 3:'block', 4:'small-block', 5:'diamond' }},
        { at: { measure: '5+', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '5+', beat: '*' }, op: OPCODES.TOCK },

        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('section - pulse + pads override', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          measures: 4,
        },
        {
          measures: 4,
          pulse: 'eighth-doublet',
          pads: { 1: 'block', 2: 'small-block', 3: 'block', 4: 'diamond' },
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: {beats:4, divisions: 4},
            subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block'},
      script: [
        { at: { measure: 9,    beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 9,    beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block'}},

        { at: { measure: 5,    beat: 1   }, op: OPCODES.SUBDIVISIONS, subdivisions: 'eighth-doublet' },
        { at: { measure: 5,    beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'small-block', 3:'block', 4:'diamond' }},
        { at: { measure: '5+', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '5+', beat: '*' }, op: OPCODES.TOCK },

        { at: { measure: '*',  beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*',  beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('subsection - time-signature', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          measures: 4,
        },
        {
          subsections: [
            {
              measures: 4,
              timeSignature: '5:4',
            },
            {
              measures: 4,
            },
          ],
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: {beats:4, divisions: 4},
            subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block'},
      script: [
        { at: { measure: 13,   beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 13,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block'}},

        { at: { measure: 5,    beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: { beats:5, divisions:4 }},
        { at: { measure: 5,    beat: 1   }, op: OPCODES.PADS,           pads: { 1:'block', 2:'block', 3:'block', 4:'block', 5:'block' }},
        { at: { measure: '5+', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '5+', beat: '*' }, op: OPCODES.TOCK },

        { at: { measure: '*',  beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*',  beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('subsection - pulse', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          measures: 4,
        },
        {
          subsections: [
            {
              measures: 4,
              pulse: 'eighth-doublet',
            },
            {
              measures: 4,
            },
          ],
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: {beats:4, divisions: 4},
            subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block'},
      script: [
        { at: { measure: 13,   beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 13,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block'}},

        { at: { measure: 5,    beat: 1   }, op: OPCODES.SUBDIVISIONS, subdivisions: 'eighth-doublet' },
        { at: { measure: 5,    beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 1.5:'diamond', 2:'block', 2.5:'diamond', 3:'block', 3.5: 'diamond', 4:'block', 4.5:'diamond' }},
        { at: { measure: '5+', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '5+', beat: '*' }, op: OPCODES.TOCK },

        { at: { measure: '*',  beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*',  beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('subsection - time-signature + pulse', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          measures: 4,
        },
        {
          subsections: [
            {
              measures: 4,
              timeSignature: '5:4',
              pulse: 'eighth-doublet',
            },
            {
              measures: 4,
            },
          ],
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: {beats:4, divisions: 4},
            subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block'},
      script: [
        { at: { measure: 13,   beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 13,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block'}},

        { at: { measure: 5,    beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: { beats:5, divisions:4 }},
        { at: { measure: 5,    beat: 1   }, op: OPCODES.SUBDIVISIONS,   subdivisions: 'eighth-doublet' },
        { at: { measure: 5,    beat: 1   }, op: OPCODES.PADS,           pads: { 1:'block', 1.5:'diamond', 2:'block', 2.5:'diamond', 3:'block', 3.5:'diamond', 4:'block', 4.5:'diamond', 5:'block', 5.5:'diamond' }},
        { at: { measure: '5+', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '5+', beat: '*' }, op: OPCODES.TOCK },

        { at: { measure: '*',  beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*',  beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  // FIXME subsection pads should override only that subsection
  it('subsection - pads override', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          measures: 4,
        },
        {
          subsections: [
            {
              measures: 4,
            },
            {
              measures: 4,
              pads: { 1: 'block', 2: 'small-block', 3: 'block', 4: 'diamond' },
            },
            {
              measures: 4,
            },
          ],
        },
        {
          measures: 4,
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: {beats:4, divisions: 4},
            subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block'},
      script: [
        { at: { measure: 21,  beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 21,  beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block'}},
        { at: { measure: 9,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'small-block', 3:'block', 4:'diamond' }},
        { at: { measure: 13,  beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('subsection - time-signature + pads override', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          measures: 4,
        },
        {
          subsections: [
            {
              measures: 4,
              timeSignature: '5:4',
              pads: { 1: 'block', 2: 'small-block', 3: 'block', 4: 'small-block', 5: 'diamond' },
            },
            {
              measures: 4,
            },
          ],
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: {beats:4, divisions: 4},
            subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block'},
      script: [
        { at: { measure: 13,  beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 13,  beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block'}},

        { at: { measure: 5,    beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: { beats:5, divisions:4 }},
        { at: { measure: 5,    beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block', 5:'block' }},
        { at: { measure: 5,    beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'small-block', 3:'block', 4:'small-block', 5:'diamond' }},
        { at: { measure: 9,    beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block', 5:'block'}},
        { at: { measure: '5+', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '5+', beat: '*' }, op: OPCODES.TOCK },

        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })

  it('subsection - pulse + pads override', function () {
    const track = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          measures: 4,
        },
        {
          subsections: [
            {
              measures: 4,
              pulse: 'eighth-doublet',
              pads: { 1: 'block', 2: 'small-block', 3: 'block', 4: 'diamond' },
            },
            {
              measures: 4,
            },
          ],
        },
      ],
    }

    // prettier-ignore
    const expected = {
      UUID: 'ad60619f-a1dc-4df9-85d8-c6750fdc32b7',
      tempo: 120,
      timeSignature: {beats:4, divisions: 4},
            subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block'},
      script: [
        { at: { measure: 13,  beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 13,  beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block'}},
        { at: { measure: 5,   beat: 1   }, op: OPCODES.SUBDIVISIONS, subdivisions: 'eighth-doublet' },
        { at: { measure: 5,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 1.5:'diamond', 2:'block', 2.5:'diamond', 3:'block', 3.5:'diamond', 4:'block', 4.5:'diamond' }},
        { at: { measure: 5,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'small-block', 3:'block', 4:'diamond' }},
        { at: { measure: 9,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 1.5:'diamond', 2:'block', 2.5:'diamond', 3:'block', 3.5:'diamond', 4:'block', 4.5:'diamond' }},

        { at: { measure: '5+', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '5+', beat: '*' }, op: OPCODES.TOCK },

        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    expect(script).to.deep.equal(expected)
  })
})

// sort ops into measure + beat order
function sort(script) {
  const compare = (p, q) => {
    if (Number.isNaN(p) && Number.isNaN(q)) {
      return 0
    }

    if (Number.isNaN(p) && !Number.isNaN(q)) {
      return 1
    }

    if (!Number.isNaN(p) && Number.isNaN(q)) {
      return -1
    }

    return p - q
  }

  script.script.sort((p, q) => {
    const measure = {
      p: parseInt(`${p.at.measure}`),
      q: parseInt(`${q.at.measure}`),
    }

    const beat = {
      p: parseFloat(`${p.at.beat}`),
      q: parseFloat(`${q.at.beat}`),
    }

    const u = compare(measure.p, measure.q)

    if (u !== 0) {
      return u
    }

    const v = compare(beat.p, beat.q)

    if (v !== 0) {
      return v
    }

    // // ... operator precedence
    // // FIXME this is really fragile - it depends on operator precendence to let skip, sticks, etc override e.g. tock
    // const precedence = [
    //   OPCODES.TEMPO,
    //   OPCODES.TIME_SIGNATURE,
    //   OPCODES.SUBDIVISIONS,
    //   OPCODES.DELAY,
    //   OPCODES.STOP,
    //   OPCODES.SKIP,
    //   OPCODES.DING,
    //   OPCODES.STICKS,
    //   OPCODES.TACK,
    //   OPCODES.TICK,
    //   OPCODES.TOCK,
    //   OPCODES.PLAY,
    // ]
    //
    // const ix = precedence.indexOf(p.op)
    // const jx = precedence.indexOf(q.op)
    //
    // return ix - jx

    return 0
  })

  return script
}

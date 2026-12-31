import { describe, it } from 'mocha'
import { expect } from 'chai'
import * as linker from '../../html/javascript/audio/vm/linker.js'
import { OPCODES } from '../../html/javascript/audio/vm/constants.js'

const Inf = Number.POSITIVE_INFINITY

describe('linker: sort', function () {
  it('sort measures into executable order', function () {
    // prettier-ignore
    const script = {
      delay: 0,
      script: [
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
        { at: { measure: 2,   beat: '*' }, op: OPCODES.TOCK },
        { at: { measure: 3,   beat: '*' }, op: OPCODES.TOCK },
        { at: { measure: 1,   beat: '*' }, op: OPCODES.STICKS },
      ],
    }

    // prettier-ignore
    const expected = {
      delay: 0,
      script: [
        { at: { measure: 1,   beat: '*' }, op: OPCODES.STICKS },
        { at: { measure: 2,   beat: '*' }, op: OPCODES.TOCK },
        { at: { measure: 3,   beat: '*' }, op: OPCODES.TOCK },
      ],
      default: [
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ]
    }

    linker.link(script)

    console.log(script)

    expect(script).to.deep.equal(expected)
  })

  it('sort measure:* beats into executable order', function () {
    // prettier-ignore
    const script = {
      delay: 0,
      script: [
        { at: { measure: '*', beat: '*' }, op: OPCODES.TICK },
        { at: { measure: '*', beat: 2.5 }, op: OPCODES.TOCK },
        { at: { measure: '*', beat: 2   }, op: OPCODES.TACK },
      ],
    }

    // prettier-ignore
    const expected = {
      delay: 0,
      script: [],
      default: [
        { at: { measure: '*', beat: 2   }, op: OPCODES.TACK },
        { at: { measure: '*', beat: 2.5 }, op: OPCODES.TOCK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TICK },
      ],
    }

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })

  it('sort measure:N beats into executable order', function () {
    // prettier-ignore
    const script = {
      delay: 0,
      script: [
        { at: { measure: 4, beat: '*' }, op: OPCODES.TICK },
        { at: { measure: 4, beat: 2.5 }, op: OPCODES.TOCK },
        { at: { measure: 4, beat: 2   }, op: OPCODES.TACK },
      ],
    }

    // prettier-ignore
    const expected = {
      delay: 0,
      script: [
        { at: { measure: 4, beat: 2   }, op: OPCODES.TACK },
        { at: { measure: 4, beat: 2.5 }, op: OPCODES.TOCK },
        { at: { measure: 4, beat: '*' }, op: OPCODES.TICK },
      ],
      default: [],
    }

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })

  it('sort anacruses into executable order', function () {
    // prettier-ignore
    const script = {
      delay: 0,
      script: [
        { at: { measure: 1,   beat: '*' }, op: OPCODES.STICKS },
        { at: { measure: 1,   beat: 4.5 }, op: OPCODES.TOCK },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    // prettier-ignore
    const expected = {
      delay: 0,
      script: [
        { at: { measure: 1,   beat: 4.5 }, op: OPCODES.TOCK },
        { at: { measure: 1,   beat: '*' }, op: OPCODES.STICKS },
      ],
      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })
})

describe('linker: optimize', function () {
  it('remove redundant ops', function () {
    // prettier-ignore
    const script = {
      delay: 0,
      script: [
        { at: { measure: 5,   beat: 1   }, op: OPCODES.STOP },
        { at: { measure: '*', beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: '*', beat: 4   }, op: OPCODES.TACK   },
        { at: { measure: '*', beat: '*' }, op: OPCODES.SKIP   },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK  },
      ],
    }

    // prettier-ignore
    const expected = {
      delay: 0,
      script: [
        { at: { measure: 5,   beat: 1   }, op: OPCODES.STOP },
      ],
      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: '*', beat: 4   }, op: OPCODES.TACK   },
        { at: { measure: '*', beat: '*' }, op: OPCODES.SKIP   },
      ],
    }

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })

  it('measure ranges', function () {
    // prettier-ignore
    const script = {
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      script: [
        { at: { measure: 6, beat: 1   }, op: OPCODES.STOP },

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

        { at: { measure: 5, beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: 5, beat: 4   }, op: OPCODES.TOCK  },
        { at: { measure: 5, beat: '*' }, op: OPCODES.SKIP  },

        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK  },
      ],
    }

    // prettier-ignore
    const expected = {
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      script: [
        { at: { measure: [1,5], beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: [1,5], beat: 4   }, op: OPCODES.TOCK  },
        { at: { measure: [1,5], beat: '*' }, op: OPCODES.SKIP  },

        { at: { measure: 6, beat: 1   }, op: OPCODES.STOP },
      ],
      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK  },
      ],
    }

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })

  it('multiple measure ranges', function () {
    // prettier-ignore
    const script = {
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      script: [
        { at: { measure: 12, beat: 1   }, op: OPCODES.STOP },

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

        { at: { measure: 5, beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: 5, beat: 4   }, op: OPCODES.TOCK  },
        { at: { measure: 5, beat: '*' }, op: OPCODES.SKIP  },

        { at: { measure: 6, beat: 1   }, op: OPCODES.TACK },

        { at: { measure: 7, beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: 7, beat: 4   }, op: OPCODES.TOCK  },
        { at: { measure: 7, beat: '*' }, op: OPCODES.SKIP  },

        { at: { measure: 8, beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: 8, beat: 4   }, op: OPCODES.TOCK  },
        { at: { measure: 8, beat: '*' }, op: OPCODES.SKIP  },

        { at: { measure: 9, beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: 9, beat: 4   }, op: OPCODES.TOCK  },
        { at: { measure: 9, beat: '*' }, op: OPCODES.SKIP  },

        { at: { measure: 10, beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: 10, beat: 4   }, op: OPCODES.TOCK  },
        { at: { measure: 10, beat: '*' }, op: OPCODES.SKIP  },

        { at: { measure: 11, beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: 11, beat: 4   }, op: OPCODES.TOCK  },
        { at: { measure: 11, beat: '*' }, op: OPCODES.SKIP  },

        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK  },
      ],
    }

    // prettier-ignore
    const expected = {
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      script: [
        { at: { measure: [1,5], beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: [1,5], beat: 4   }, op: OPCODES.TOCK  },
        { at: { measure: [1,5], beat: '*' }, op: OPCODES.SKIP  },

        { at: { measure: 6, beat: 1   }, op: OPCODES.TACK },

        { at: { measure: [7,11], beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: [7,11], beat: 4   }, op: OPCODES.TOCK  },
        { at: { measure: [7,11], beat: '*' }, op: OPCODES.SKIP  },

        { at: { measure: 12, beat: 1   }, op: OPCODES.STOP },
      ],
      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK  },
      ],
    }

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })
})

describe('linker: precedence', function () {
  it('sort metronome ops by precedence: skip', function () {
    // prettier-ignore
    const script = {
      delay: 0,
      script: [
        { at: { measure: 5, beat: 1 }, op: OPCODES.TOCK },
        { at: { measure: 5, beat: 1 }, op: OPCODES.TICK },
        { at: { measure: 5, beat: 1 }, op: OPCODES.TACK },
        { at: { measure: 5, beat: 1 }, op: OPCODES.STICKS },
        { at: { measure: 5, beat: 1 }, op: OPCODES.SKIP },
      ],
      default: [],
    }

    // prettier-ignore
    const expected = {
      delay: 0,
      script: [
        { at: { measure: 5,   beat: 1 }, op: OPCODES.SKIP },
      ],
      default: [],
    }

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })

  it('sort metronome ops by precedence: sticks', function () {
    // prettier-ignore
    const script = {
      delay: 0,
      script: [
        { at: { measure: 5, beat: 1 }, op: OPCODES.TOCK },
        { at: { measure: 5, beat: 1 }, op: OPCODES.TICK },
        { at: { measure: 5, beat: 1 }, op: OPCODES.STICKS },
        { at: { measure: 5, beat: 1 }, op: OPCODES.TACK },
      ],
    }

    // prettier-ignore
    const expected = {
      delay: 0,
      script: [
        { at: { measure: 5,   beat: 1 }, op: OPCODES.STICKS },
      ],
      default: [],
    }

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })

  it('sort metronome ops by precedence: tack', function () {
    // prettier-ignore
    const script = {
      delay: 0,
      script: [
        { at: { measure: 5, beat: 1 }, op: OPCODES.TOCK },
        { at: { measure: 5, beat: 1 }, op: OPCODES.TICK },
        { at: { measure: 5, beat: 1 }, op: OPCODES.TACK },
      ],
      default: [],
    }

    // prettier-ignore
    const expected = {
      delay: 0,
      script: [
        { at: { measure: 5,   beat: 1 }, op: OPCODES.TACK },
      ],
      default: [],
    }

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })

  it('sort metronome ops by precedence: tick', function () {
    // prettier-ignore
    const script = {
      delay: 0,
      script: [
        { at: { measure: 5, beat: 1 }, op: OPCODES.TOCK },
        { at: { measure: 5, beat: 1 }, op: OPCODES.TICK },
      ],
    }

    // prettier-ignore
    const expected = {
      delay: 0,
      script: [
        { at: { measure: 5,   beat: 1 }, op: OPCODES.TICK },
      ],
      default: [],
    }

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })

  it('sort metronome ops by precedence: tick', function () {
    // prettier-ignore
    const script = {
      delay: 0,
      script: [
        { at: { measure: 5, beat: 1 }, op: OPCODES.TICK },
        { at: { measure: 5, beat: 1 }, op: OPCODES.TOCK },
      ],
    }

    // prettier-ignore
    const expected = {
      delay: 0,
      script: [
        { at: { measure: 5,   beat: 1 }, op: OPCODES.TICK },
      ],
      default: [],
    }

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })
})

describe('linker: combined ops', function () {
  it('combined metronome and track ops', function () {
    // prettier-ignore
    const script = {
      delay: 0,
      script: [
        { at: { measure: 5, beat: 1 }, op: OPCODES.TACK },
        { at: { measure: 5, beat: 1 }, op: OPCODES.DELAY },
        { at: { measure: 5, beat: 1 }, op: OPCODES.STOP },
        { at: { measure: 5, beat: 1 }, op: OPCODES.SKIP },
        { at: { measure: 5, beat: 1 }, op: OPCODES.TEMPO },
        { at: { measure: 5, beat: 1 }, op: OPCODES.TIME_SIGNATURE },
        { at: { measure: 5, beat: 1 }, op: OPCODES.SUBDIVISIONS },
        { at: { measure: 5, beat: 1 }, op: OPCODES.DING },
        { at: { measure: 5, beat: 1 }, op: OPCODES.PLAY },
        { at: { measure: 5, beat: 1 }, op: OPCODES.STICKS },
        { at: { measure: 5, beat: 1 }, op: OPCODES.TICK },
        { at: { measure: 5, beat: 1 }, op: OPCODES.TOCK },
      ],
    }

    // prettier-ignore
    const expected = {
      delay: 0,
      script: [
        { at: { measure: 5, beat: 1 }, op: OPCODES.TEMPO },
        { at: { measure: 5, beat: 1 }, op: OPCODES.TIME_SIGNATURE },
        { at: { measure: 5, beat: 1 }, op: OPCODES.SUBDIVISIONS },
        { at: { measure: 5, beat: 1 }, op: OPCODES.DELAY },
        { at: { measure: 5, beat: 1 }, op: OPCODES.STOP },
        { at: { measure: 5, beat: 1 }, op: OPCODES.SKIP },
        { at: { measure: 5, beat: 1 }, op: OPCODES.DING },
      ],
      default: [],
    }

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })
})

describe('linker: pads', function () {
  it('keep required STOP pads', function () {
    // prettier-ignore
    const script = {
      pads: { 1:'block', 2:'block', 3:'block', 4:'block'},
      script: [
        { at: { measure: 13,  beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 13,  beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block'}},
        { at: { measure: 5,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'small-block', 3:'block', 4:'diamond' }},
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    // prettier-ignore
    const expected = {
      pads: { 1:'block', 2:'block', 3:'block', 4:'block'},
      script: [
        { at: { measure: 5,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'small-block', 3:'block', 4:'diamond' }},
        { at: { measure: 13,  beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block'}},
        { at: { measure: 13,  beat: 1   }, op: OPCODES.STOP },
      ],
      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })

  it('remove redundant STOP pads', function () {
    // prettier-ignore
    const script = {
      pads: { 1:'block', 2:'block', 3:'block', 4:'block'},
      script: [
        { at: { measure: 13,  beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 13,  beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block'}},
        { at: { measure: 5,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'small-block', 3:'block', 4:'diamond' }},
        { at: { measure: 9,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block'}},
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    // prettier-ignore
    const expected = {
      pads: { 1:'block', 2:'block', 3:'block', 4:'block'},
      script: [
        { at: { measure: 5,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'small-block', 3:'block', 4:'diamond' }},
        { at: { measure: 9,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block'}},
        // { at: { measure: 13,  beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block'}},
        { at: { measure: 13,  beat: 1   }, op: OPCODES.STOP },
      ],
      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })

  it('remove duplicate section pads', function () {
    // prettier-ignore
    const script = {
      pads: { 1:'block', 2:'block', 3:'block', 4:'block'},
      script: [
        { at: { measure: 13,  beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 13,  beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block'}},
        { at: { measure: 5,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'small-block', 3:'block', 4:'diamond' }},
        { at: { measure: 9,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'small-block', 3:'block', 4:'diamond' }},
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    // prettier-ignore
    const expected = {
      pads: { 1:'block', 2:'block', 3:'block', 4:'block'},
      script: [
        { at: { measure: 5,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'small-block', 3:'block', 4:'diamond' }},
        { at: { measure: 13,  beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block'}},
        { at: { measure: 13,  beat: 1   }, op: OPCODES.STOP },
      ],
      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })

  it('remove redundant section pads', function () {
    // prettier-ignore
    const script = {
      pads: { 1:'block', 2:'block', 3:'block', 4:'block'},
      script: [
        { at: { measure: 13,  beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 13,  beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block'}},
        { at: { measure: 5,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block'}},
        { at: { measure: 9,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'small-block', 3:'block', 4:'diamond' }},
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    // prettier-ignore
    const expected = {
      pads: { 1:'block', 2:'block', 3:'block', 4:'block'},
      script: [
        { at: { measure: 9,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'small-block', 3:'block', 4:'diamond' }},
        { at: { measure: 13,  beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block'}},
        { at: { measure: 13,  beat: 1   }, op: OPCODES.STOP },
      ],
      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })

  it('remove overriden section pads', function () {
    // prettier-ignore
    const script = {
      pads: { 1:'block', 2:'block', 3:'block', 4:'block'},
      script: [
        { at: { measure: 13,  beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 5,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block', 5:'block' }},
        { at: { measure: 5,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'small-block', 3:'block', 4:'small-block', 5:'diamond' }},
        { at: { measure: 9,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block', 5:'block'}},
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    // prettier-ignore
    const expected = {
      pads: { 1:'block', 2:'block', 3:'block', 4:'block'},
      script: [
        { at: { measure: 5,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'small-block', 3:'block', 4:'small-block', 5:'diamond' }},
        { at: { measure: 9,   beat: 1   }, op: OPCODES.PADS, pads: { 1:'block', 2:'block', 3:'block', 4:'block', 5:'block'}},
        { at: { measure: 13,  beat: 1   }, op: OPCODES.STOP },
      ],
      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })
})

describe('linker: adjust measure+ ranges', function () {
  it('convert measure+ range to measure[] range (no STOP)', function () {
    // prettier-ignore
    const script = {
      script: [
        { at: { measure: '5+', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '5+', beat: 4   }, op: OPCODES.TOCK },
        { at: { measure: '5+', beat: '*' }, op: OPCODES.SKIP },
        { at: { measure: '9+', beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: '9+', beat: '*' }, op: OPCODES.TACK },
        { at: { measure: '*',  beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*',  beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    // prettier-ignore
    const expected = {
      script: [
        { at: { measure: [5,8],   beat: 1   }, op: OPCODES.TICK },
        { at: { measure: [5,8],   beat: 4   }, op: OPCODES.TOCK },
        { at: { measure: [5,8],   beat: '*' }, op: OPCODES.SKIP },
        { at: { measure: [9,Inf], beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: [9,Inf], beat: '*' }, op: OPCODES.TACK },
      ],
      default: [
        { at: { measure: '*',     beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*',     beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })

  it('convert final measure+ range with STOP to measure[] range', function () {
    // prettier-ignore
    const script = {
      script: [
        { at: { measure: 13,   beat: 1   }, op: OPCODES.STOP },
        { at: { measure: '5+', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '5+', beat: 4   }, op: OPCODES.TOCK },
        { at: { measure: '5+', beat: '*' }, op: OPCODES.SKIP },
        { at: { measure: '9+', beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: '9+', beat: '*' }, op: OPCODES.TACK },
        { at: { measure: '*',  beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*',  beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    // prettier-ignore
    const expected = {
      script: [
        { at: { measure: [5,8], beat: 1   }, op: OPCODES.TICK },
        { at: { measure: [5,8], beat: 4   }, op: OPCODES.TOCK },
        { at: { measure: [5,8], beat: '*' }, op: OPCODES.SKIP },
        { at: { measure: [9,12],beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: [9,12],beat: '*' }, op: OPCODES.TACK },
        { at: { measure: 13,    beat: 1   }, op: OPCODES.STOP },
      ],
      default: [
        { at: { measure: '*',   beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*',   beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })

  it('prune redundant measure+ ranges', function () {
    // prettier-ignore
    const script = {
      script: [
        { at: { measure: 13,   beat: 1   }, op: OPCODES.STOP },
        { at: { measure: '5+', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '5+', beat: 4   }, op: OPCODES.TOCK },
        { at: { measure: '5+', beat: '*' }, op: OPCODES.SKIP },
        { at: { measure: '9+', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '9+', beat: '*' }, op: OPCODES.TOCK },
        { at: { measure: '*',  beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*',  beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    // prettier-ignore
    const expected = {
      script: [
        { at: { measure: [5,8],  beat: 1   }, op: OPCODES.TICK },
        { at: { measure: [5,8],  beat: 4   }, op: OPCODES.TOCK },
        { at: { measure: [5,8],  beat: '*' }, op: OPCODES.SKIP },
        { at: { measure: 13,     beat: 1   }, op: OPCODES.STOP },
      ],
      default: [
        { at: { measure: '*',    beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*',    beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })

  it('prune ONLY redundant measure+ ranges', function () {
    // prettier-ignore
    const script = {
      pads: { 1:'block', 2:'block', 3:'block', 4:'block'},
      script: [
        { at: { measure: 17,    beat: 1   }, op: OPCODES.STOP },
        { at: { measure: 17,    beat: 1   }, op: OPCODES.PADS,           pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},
        { at: { measure: 1,     beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: { beats: 3, divisions: 4 }},
        { at: { measure: 5,     beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: { beats: 4, divisions: 4 }},
        { at: { measure: 9,     beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: { beats: 5, divisions: 4 }},
        { at: { measure: 13,    beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: { beats: 6, divisions: 8 } },
        { at: { measure: 5,     beat: 1   }, op: OPCODES.SUBDIVISIONS,   subdivisions: 'eighth-doublet' },
        { at: { measure: 9,     beat: 1   }, op: OPCODES.SUBDIVISIONS,   subdivisions: 'quarter'        },
        { at: { measure: 13,    beat: 1   }, op: OPCODES.SUBDIVISIONS,   subdivisions: 'dotted-quarter' },
        { at: { measure: 1,     beat: 1   }, op: OPCODES.PADS,           pads: {1:'block', 2:'block',   3:'block' }},
        { at: { measure: 5,     beat: 1   }, op: OPCODES.PADS,           pads: {1:'block', 2:'block',   3:'block',   4:'block', 1.5:'diamond', 2.5:'diamond', 3.5:'diamond', 4.5:'diamond' }},
        { at: { measure: 9,     beat: 1   }, op: OPCODES.PADS,           pads: {1:'block', 2:'block',   3:'block',   4:'block', 5:'block'}},
        { at: { measure: 13,    beat: 1   }, op: OPCODES.PADS,           pads: {1:'block', 2:'diamond', 3:'diamond', 4:'block', 5:'diamond', 6:'diamond' }},
        { at: { measure: '1+',  beat: 1   }, op: OPCODES.TICK},
        { at: { measure: '1+',  beat: '*' }, op: OPCODES.TOCK},
        { at: { measure: '5+',  beat: 1   }, op: OPCODES.TICK},
        { at: { measure: '5+',  beat: '*' }, op: OPCODES.TOCK},
        { at: { measure: '9+',  beat: 1   }, op: OPCODES.TICK},
        { at: { measure: '9+',  beat: '*' }, op: OPCODES.TOCK},
        { at: { measure: '13+', beat: 1   }, op: OPCODES.TICK},
        { at: { measure: '13+', beat: 4   }, op: OPCODES.TOCK},
        { at: { measure: '13+', beat: '*' }, op: OPCODES.SKIP},
        { at: { measure: '*',   beat: 1   }, op: OPCODES.TICK},
        { at: { measure: '*',   beat: '*' }, op: OPCODES.TOCK}
      ]
    }

    // prettier-ignore
    const expected = {
      pads: { 1:'block', 2:'block', 3:'block', 4:'block'},
      script: [
        { at: { measure: 1,     beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: { beats:3, divisions:4 }},
        { at: { measure: 1,     beat: 1   }, op: OPCODES.PADS,           pads: { '1':'block', '2':'block', '3':'block' }},

        { at: { measure: 5,     beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: { beats:4, divisions:4 }},
        { at: { measure: 5,     beat: 1   }, op: OPCODES.SUBDIVISIONS,   subdivisions:  'eighth-doublet' },
        { at: { measure: 5,     beat: 1   }, op: OPCODES.PADS,           pads: { '1':'block', '2':'block', '3':'block', '4':'block', '1.5':'diamond', '2.5':'diamond', '3.5':'diamond', '4.5':'diamond' }},

        { at: { measure: 9,      beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: { beats:5, divisions:4 }},
        { at: { measure: 9,      beat: 1   }, op: OPCODES.SUBDIVISIONS,   subdivisions:  'quarter' },
        { at: { measure: 9,      beat: 1   }, op: OPCODES.PADS,           pads: { '1': 'block', '2': 'block', '3': 'block', '4':'block', '5':'block' }},

        { at: { measure: 13,      beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: { beats:6, divisions:8 }},
        { at: { measure: 13,      beat: 1   }, op: OPCODES.SUBDIVISIONS,   subdivisions:  'dotted-quarter' },
        { at: { measure: 13,      beat: 1   }, op: OPCODES.PADS,           pads: { '1':'block', '2':'diamond', '3':'diamond', '4':'block', '5':'diamond', '6':'diamond' }},
        { at: { measure: [13,16], beat: 1   }, op: OPCODES.TICK },
        { at: { measure: [13,16], beat: 4   }, op: OPCODES.TOCK },
        { at: { measure: [13,16], beat: '*' }, op: OPCODES.SKIP },

        { at: { measure: 17,  beat: 1   }, op: OPCODES.PADS, pads: { '1':'block', '2':'block', '3':'block', '4':'block' }},
        { at: { measure: 17,  beat: 1   }, op: OPCODES.STOP },
      ],
      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })
})

describe('linker: prune measure ranges', function () {
  it('prune redundant measure ranges at end', function () {
    // prettier-ignore
    const script = {
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      script: [
        { at: { measure: 12,     beat: 1   }, op: OPCODES.STOP },
        { at: { measure: [8,11], beat: 1   }, op: OPCODES.TICK },
        { at: { measure: [8,11], beat: '*' }, op: OPCODES.TOCK },
        { at: { measure: '*',    beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*',    beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    // prettier-ignore
    const expected = {
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      script: [
        { at: { measure: 12,  beat: 1   }, op: OPCODES.STOP },
      ],
      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })
})

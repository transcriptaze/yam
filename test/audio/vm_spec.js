import { describe, it } from 'mocha'
import { expect } from 'chai'
import { VM } from '../../html/javascript/audio/vm/vm.js'
import { OPCODES, SUBDIVISIONS } from '../../html/javascript/audio/vm/constants.js'

const FS = 44100
const BUFFERSIZE = 128
const BPM = 120

describe('tests VM.tick', function () {
  it('tick fs:44100, buffer:128, delay:0', function () {
    // prettier-ignore
    const tests = [
      { tick: 0,   time:    0.0000 },
      { tick: 1,   time:    2.9025 },
      { tick: 2,   time:    5.8050 },
      { tick: 3,   time:    8.7075 },
      { tick: 4,   time:   11.6100 },
      { tick: 5,   time:   14.5125 },
      { tick: 6,   time:   17.4150 },
      { tick: 7,   time:   20.3175 },
      { tick: 8,   time:   23.2200 },
      { tick: 9,   time:   26.1224 },
      { tick: 10,  time:   29.0249 },
    ]

    // ... setup
    const fs = 44100
    const bufferSize = 128
    const vm = new VM(fs, bufferSize, {})

    // ... run
    let tick = 0
    for (const test of tests) {
      while (tick < test.tick) {
        vm.tick(BPM)
        tick++
      }

      const { time } = vm.tick(BPM)
      tick++

      expect(time * 1000).to.be.approximately(test.time, 0.0001)
    }
  })

  it('tick fs:48000, buffer:128, delay:0', function () {
    // prettier-ignore
    const tests = [
      { tick: 0,   time:    0.0000 },
      { tick: 1,   time:    2.6667 },
      { tick: 2,   time:    5.3333 },
      { tick: 3,   time:    8.0000 },
      { tick: 4,   time:   10.6667 },
      { tick: 5,   time:   13.3333 },
      { tick: 6,   time:   16.0000 },
      { tick: 7,   time:   18.6667 },
      { tick: 8,   time:   21.3333 },
      { tick: 9,   time:   24.0000 },
      { tick: 10,  time:   26.6667 },
    ]

    // ... setup
    const fs = 48000
    const bufferSize = 128
    const vm = new VM(fs, bufferSize, {})

    // ... run
    let tick = 0
    for (const test of tests) {
      while (tick < test.tick) {
        vm.tick(BPM)
        tick++
      }

      const { time } = vm.tick(BPM)
      tick++

      expect(time * 1000).to.be.approximately(test.time, 0.0001)
    }
  })

  it('tick fs:48000, buffer:64, delay:0', function () {
    // prettier-ignore
    const tests = [
      { tick: 0,   time:    0.0000 },
      { tick: 1,   time:    1.3333 },
      { tick: 2,   time:    2.6667 },
      { tick: 3,   time:    4.0000 },
      { tick: 4,   time:    5.3333 },
      { tick: 5,   time:    6.6667 },
      { tick: 6,   time:    8.0000 },
      { tick: 7,   time:    9.3333 },
      { tick: 8,   time:   10.6667 },
      { tick: 9,   time:   12.0000 },
      { tick: 10,  time:   13.3333 },
    ]

    // ... setup
    const fs = 48000
    const bufferSize = 64
    const vm = new VM(fs, bufferSize, {})

    // ... run
    let tick = 0
    for (const test of tests) {
      while (tick < test.tick) {
        vm.tick(BPM)
        tick++
      }

      const { time } = vm.tick(BPM)
      tick++

      expect(time * 1000).to.be.approximately(test.time, 0.0001)
    }
  })

  it('tick fs:48000, buffer:256, delay:0', function () {
    // prettier-ignore
    const tests = [
      { tick: 0,   time:    0.0000 },
      { tick: 1,   time:    5.3333 },
      { tick: 2,   time:   10.6667 },
      { tick: 3,   time:   16.0000 },
      { tick: 4,   time:   21.3333 },
      { tick: 5,   time:   26.6667 },
      { tick: 6,   time:   32.0000 },
      { tick: 7,   time:   37.3333 },
      { tick: 8,   time:   42.6667 },
      { tick: 9,   time:   48.0000 },
      { tick: 10,  time:   53.3333 },
    ]

    // ... setup
    const fs = 48000
    const bufferSize = 256
    const vm = new VM(fs, bufferSize, {})

    // ... run
    let tick = 0
    for (const test of tests) {
      while (tick < test.tick) {
        vm.tick(BPM)
        tick++
      }

      const { time } = vm.tick(BPM)
      tick++

      expect(time * 1000).to.be.approximately(test.time, 0.0001)
    }
  })

  it('click 40BPM', function () {
    // prettier-ignore
    const tests = [
      { tick:   0,  bpm: 40, time:  0.0000, click: 1 },
      { tick:   1,  bpm: 40, time:  2.9025 },

      { tick: 171,  bpm: 40, time:  496.3265 },
      { tick: 172,  bpm: 40, time:  499.2290, click: 1.333 },
      { tick: 173,  bpm: 40, time:  502.1315 },

      { tick: 257,  bpm: 40, time:  745.9410 },
      { tick: 258,  bpm: 40, time:  748.8435, click: 1.5 },
      { tick: 258,  bpm: 40, time:  751.7460 },

      { tick: 343,  bpm: 40, time:  995.5556 },
      { tick: 344,  bpm: 40, time:  998.4580, click: 1.667 },
      { tick: 345,  bpm: 40, time: 1001.3605 },

      { tick: 515,  bpm: 40, time: 1494.7846 },
      { tick: 516,  bpm: 40, time: 1497.6871, click: 2 },
      { tick: 517,  bpm: 40, time: 1500.5896 },

      { tick: 688,  bpm: 40, time: 1996.9161 },
      { tick: 689,  bpm: 40, time: 1999.8186, click: 2.333 },
      { tick: 690,  bpm: 40, time: 2002.7211 },

      { tick: 774,  bpm: 40, time: 2246.5306 },
      { tick: 775,  bpm: 40, time: 2249.4331, click: 2.5 },
      { tick: 776,  bpm: 40, time: 2252.3356 },

      { tick: 860,  bpm: 40, time: 2496.1451 },
      { tick: 861,  bpm: 40, time: 2499.0476, click: 2.667 },
      { tick: 862,  bpm: 40, time: 2501.9501 },

      { tick: 1032, bpm: 40, time: 2995.3741 },
      { tick: 1033, bpm: 40, time: 2998.2766, click: 3 },
      { tick: 1034, bpm: 40, time: 3001.1791 },
    ]

    cluck(new VM(FS, BUFFERSIZE, {}), tests)
  })

  it('click 120BPM', function () {
    // prettier-ignore
    const tests = [
      { tick:   0, bpm: 120, time:    0.0000, click: 1 },
      { tick:   1, bpm: 120, time:    2.9025 },

      { tick:  85, bpm: 120, time:   246.7120 },
      { tick:  86, bpm: 120, time:   249.6145, click: 1.5 },
      { tick:  87, bpm: 120, time:   252.5170 },

      { tick: 171, bpm: 120, time:  496.3265 },
      { tick: 172, bpm: 120, time:  499.2290, click: 2  },
      { tick: 173, bpm: 120, time:  502.1315 },

      { tick: 257, bpm: 120, time:  745.9410 },
      { tick: 258, bpm: 120, time:  748.8435, click: 2.5  },
      { tick: 259, bpm: 120, time:  751.7460 },

      { tick: 343, bpm: 120, time:  995.5556 },
      { tick: 344, bpm: 120, time:  998.4580, click: 3 },
      { tick: 345, bpm: 120, time: 1001.3605 },
    ]

    cluck(new VM(FS, BUFFERSIZE, {}), tests)
  })

  it('click 200BPM', function () {
    // prettier-ignore
    const tests = [
      { tick:   0, bpm: 200, time:   0.0000, click: 1 },
      { tick:   1, bpm: 200, time:   2.9025 },

      { tick:  50, bpm: 200, time: 145.1247 },
      { tick:  51, bpm: 200, time: 148.0272, click: 1.5  },
      { tick:  52, bpm: 200, time: 150.9297 },

      { tick: 102, bpm: 200, time: 296.0544 },
      { tick: 103, bpm: 200, time: 298.9569, click: 2  },
      { tick: 104, bpm: 200, time: 301.8594 },

      { tick: 154, bpm: 200, time: 446.9841 },
      { tick: 155, bpm: 200, time: 449.8866, click: 2.5  },
      { tick: 156, bpm: 200, time: 452.7891 },

      { tick: 205, bpm: 200, time: 595.0113 },
      { tick: 206, bpm: 200, time: 597.9138, click: 3 },
      { tick: 207, bpm: 200, time: 600.8163 },
    ]

    cluck(new VM(FS, BUFFERSIZE, {}), tests)
  })

  it('click 120BPM -> 40BPM, on the beat', function () {
    // prettier-ignore
    const tests = [
      { tick:    0, bpm: 120, time:    0.0000, click: 1 },
      { tick:    1, bpm: 120, time:    2.9025 },

      { tick:   85, bpm: 120, time:   246.7120 },
      { tick:   86, bpm: 120, time:   249.6145, click: 1.5 },
      { tick:   87, bpm: 120, time:   252.5170 },

      { tick:  171, bpm: 120, time:  496.3265 },
      { tick:  172, bpm: 120, time:  499.2290, click: 2  },
      { tick:  173, bpm: 120, time:  502.1315 },

      { tick:  257, bpm: 120, time:  745.9410 },
      { tick:  258, bpm: 120, time:  748.8435, click: 2.5  },
      { tick:  259, bpm: 120, time:  751.7460 },

      { tick:  343, bpm: 120, time:  995.5556 },
      { tick:  344, bpm:  40, time:  998.4580, click: 2.333},
      { tick:  345, bpm:  40, time: 1001.3605 },

      { tick:  688, bpm:  40, time: 1996.9161 },
      { tick:  689, bpm:  40, time: 1999.8186, click: 3 },
      { tick:  690, bpm:  40, time: 2002.7211 },

      { tick:  946, bpm:  40, time: 2745.7596 },
      { tick:  947, bpm:  40, time: 2748.6621, click: 3.5 },
      { tick:  946, bpm:  40, time: 2751.5646 },

      { tick: 1204, bpm:  40, time: 3494.6032 },
      { tick: 1205, bpm:  40, time: 3497.5057, click: 4 },
      { tick: 1206, bpm:  40, time: 3500.4082 },
    ]

    cluck(new VM(FS, BUFFERSIZE, {}), tests)
  })

  it('click 120BPM -> 40BPM, on the half-beat', function () {
    // prettier-ignore
    const tests = [
      { tick:    0, bpm: 120, time:    0.0000, click: 1 },
      { tick:    1, bpm: 120, time:    2.9025 },

      { tick:   85, bpm: 120, time:   246.7120 },
      { tick:   86, bpm: 120, time:   249.6145, click: 1.5 },
      { tick:   87, bpm: 120, time:   252.5170 },

      { tick:  171, bpm: 120, time:  496.3265 },
      { tick:  172, bpm: 120, time:  499.2290, click: 2  },
      { tick:  173, bpm: 120, time:  502.1315 },

      { tick:  257, bpm: 120, time:  745.9410 },
      { tick:  258, bpm:  40, time:  748.8435 },
      { tick:  259, bpm:  40, time:  751.7460 },

      { tick:  429, bpm:  40, time: 1245.1701 },
      { tick:  430, bpm:  40, time: 1248.0726, click: 2.5 },
      { tick:  431, bpm:  40, time: 1250.9751 },

      { tick:  688, bpm:  40, time: 1996.9161 },
      { tick:  689, bpm:  40, time: 1999.8186, click: 3 },
      { tick:  690, bpm:  40, time: 2002.7211 },

      { tick:  946, bpm:  40, time: 2745.7596 },
      { tick:  947, bpm:  40, time: 2748.6621, click: 3.5 },
      { tick:  946, bpm:  40, time: 2751.5646 },

      { tick: 1204, bpm:  40, time: 3494.6032 },
      { tick: 1205, bpm:  40, time: 3497.5057, click: 4 },
      { tick: 1206, bpm:  40, time: 3500.4082 },
    ]

    cluck(new VM(FS, BUFFERSIZE, {}), tests)
  })

  it('click 120BPM -> 200BPM, on the beat', function () {
    // prettier-ignore
    const tests = [
      { tick:   0, bpm: 120, time:    0.0000, click: 1 },
      { tick:   1, bpm: 120, time:    2.9025 },

      { tick:  85, bpm: 120, time:   246.7120 },
      { tick:  86, bpm: 120, time:   249.6145, click: 1.5 },
      { tick:  87, bpm: 120, time:   252.5170 },

      { tick: 171, bpm: 120, time:  496.3265 },
      { tick: 172, bpm: 120, time:  499.2290, click: 2  },
      { tick: 173, bpm: 120, time:  502.1315 },

      { tick: 257, bpm: 120, time:  745.9410 },
      { tick: 258, bpm: 120, time:  748.8435, click: 2.5  },
      { tick: 259, bpm: 120, time:  751.7460 },

      { tick: 343, bpm: 120, time:  995.5556 },
      { tick: 344, bpm: 200, time:  998.4580, click: 2.333 },
      { tick: 345, bpm: 200, time: 1001.3605 },

      { tick: 377, bpm: 200, time: 1094.2404 },
      { tick: 378, bpm: 200, time: 1097.1429, click: 3 },
      { tick: 379, bpm: 200, time: 1100.0454 },

      { tick: 429, bpm: 200, time: 1245.1701 },
      { tick: 430, bpm: 200, time: 1248.0726, click: 3.5 },
      { tick: 431, bpm: 200, time: 1250.9751 },

      { tick: 481, bpm: 200, time: 1396.0998 },
      { tick: 482, bpm: 200, time: 1399.0023, click: 4 },
      { tick: 483, bpm: 200, time: 1401.9048 },
    ]

    cluck(new VM(FS, BUFFERSIZE, {}), tests)
  })

  it('click 120BPM -> 200BPM, on the half-beat', function () {
    // prettier-ignore
    const tests = [
      { tick:   0, bpm: 120, time:    0.0000, click: 1 },
      { tick:   1, bpm: 120, time:    2.9025 },

      { tick:  85, bpm: 120, time:   246.7120 },
      { tick:  86, bpm: 120, time:   249.6145, click: 1.5 },
      { tick:  87, bpm: 120, time:   252.5170 },

      { tick: 171, bpm: 120, time:  496.3265 },
      { tick: 172, bpm: 120, time:  499.2290, click: 2  },
      { tick: 173, bpm: 120, time:  502.1315 },

      { tick: 222, bpm: 120, time:  644.3537 },
      { tick: 223, bpm: 200, time:  647.2562, click: 2.5  },
      { tick: 224, bpm: 200, time:  650.1587 },

      { tick: 274, bpm: 200, time: 795.2834},
      { tick: 275, bpm: 200, time: 798.1859, click: 3 },
      { tick: 276, bpm: 200, time: 801.0884 },

      { tick: 326, bpm: 200, time: 946.2132 },
      { tick: 327, bpm: 200, time: 949.1156, click: 3.5 },
      { tick: 328, bpm: 200, time: 952.0181 },

      { tick: 377, bpm: 200, time: 1094.2404 },
      { tick: 378, bpm: 200, time: 1097.1429, click: 4 },
      { tick: 379, bpm: 200, time: 1100.0454 },
    ]

    cluck(new VM(FS, BUFFERSIZE, {}), tests)
  })

  const cluck = (vm, tests) => {
    let tick = 0
    for (const test of tests) {
      while (tick < test.tick) {
        vm.tick(test.bpm)
        tick++
      }

      const { time, click } = vm.tick(test.bpm)
      tick++

      expect(time * 1000).to.be.approximately(test.time, 0.0001)
      expect(click).to.equal(test.click)
    }
  }
})

describe('tests VM.click, quarter notes', function () {
  it('click 2:4', function () {
    // prettier-ignore
    const tests = [
      {click: 1.0, expected: { measure: 1, beat: 1   }},
      {click: 1.5, expected: { measure: 1, beat: 1.5 }},
      {click: 2.0, expected: { measure: 1, beat: 2   }},
      {click: 2.5, expected: { measure: 1, beat: 2.5 }},
      {click: 3.0, expected: { measure: 2, beat: 1   }},
      {click: 3.5, expected: { measure: 2, beat: 1.5 }},
      {click: 4.0, expected: { measure: 2, beat: 2   }},
      {click: 4.5, expected: { measure: 2, beat: 2.5 }},
      {click: 5.0, expected: { measure: 3, beat: 1   }},
      {click: 5.5, expected: { measure: 3, beat: 1.5 }},
      {click: 6.0, expected: { measure: 3, beat: 2   }},
      {click: 6.5, expected: { measure: 3, beat: 2.5 }},
      {click: 7.0, expected: { measure: 4, beat: 1   }},
      {click: 7.5, expected: { measure: 4, beat: 1.5 }},
      {click: 8.0, expected: { measure: 4, beat: 2   }},
      {click: 8.5, expected: { measure: 4, beat: 2.5 }},
      {click: 9.0, expected: { measure: 5, beat: 1   }},
    ]

    // ... setup
    const timeSignature = { beats: 2, divisions: 4 }
    const vm = new VM(FS, BUFFERSIZE, {})

    // ... run
    for (const test of tests) {
      const expected = test.expected
      const { measure, beat } = vm.click(test.click, timeSignature, SUBDIVISIONS.QUARTER_NOTES)

      expect({ measure, beat }).to.deep.equal(expected)
    }
  })

  it('click 3:4', function () {
    // prettier-ignore
    const tests = [
      {click: 1.0, expected: { measure: 1, beat: 1   }},
      {click: 1.5, expected: { measure: 1, beat: 1.5 }},
      {click: 2.0, expected: { measure: 1, beat: 2   }},
      {click: 2.5, expected: { measure: 1, beat: 2.5 }},
      {click: 3.0, expected: { measure: 1, beat: 3   }},
      {click: 3.5, expected: { measure: 1, beat: 3.5 }},
      {click: 4.0, expected: { measure: 2, beat: 1   }},
      {click: 4.5, expected: { measure: 2, beat: 1.5 }},
      {click: 5.0, expected: { measure: 2, beat: 2   }},
      {click: 5.5, expected: { measure: 2, beat: 2.5 }},
      {click: 6.0, expected: { measure: 2, beat: 3   }},
      {click: 6.5, expected: { measure: 2, beat: 3.5 }},
      {click: 7.0, expected: { measure: 3, beat: 1   }},
      {click: 7.5, expected: { measure: 3, beat: 1.5 }},
      {click: 8.0, expected: { measure: 3, beat: 2   }},
      {click: 8.5, expected: { measure: 3, beat: 2.5 }},
      {click: 9.0, expected: { measure: 3, beat: 3   }},
    ]

    // ... setup
    const timeSignature = { beats: 3, divisions: 4 }
    const vm = new VM(FS, BUFFERSIZE, {})

    // ... run
    for (const test of tests) {
      const expected = test.expected
      const { measure, beat } = vm.click(test.click, timeSignature, SUBDIVISIONS.QUARTER_NOTES)

      expect({ measure, beat }).to.deep.equal(expected)
    }
  })

  it('click 4:4', function () {
    // prettier-ignore
    const tests = [
      {click: 1.0, expected: { measure: 1, beat: 1   }},
      {click: 1.5, expected: { measure: 1, beat: 1.5 }},
      {click: 2.0, expected: { measure: 1, beat: 2   }},
      {click: 2.5, expected: { measure: 1, beat: 2.5 }},
      {click: 3.0, expected: { measure: 1, beat: 3   }},
      {click: 3.5, expected: { measure: 1, beat: 3.5 }},
      {click: 4.0, expected: { measure: 1, beat: 4   }},
      {click: 4.5, expected: { measure: 1, beat: 4.5 }},
      {click: 5.0, expected: { measure: 2, beat: 1   }},
      {click: 5.5, expected: { measure: 2, beat: 1.5 }},
      {click: 6.0, expected: { measure: 2, beat: 2   }},
      {click: 6.5, expected: { measure: 2, beat: 2.5 }},
      {click: 7.0, expected: { measure: 2, beat: 3   }},
      {click: 7.5, expected: { measure: 2, beat: 3.5 }},
      {click: 8.0, expected: { measure: 2, beat: 4   }},
      {click: 8.5, expected: { measure: 2, beat: 4.5 }},
      {click: 9.0, expected: { measure: 3, beat: 1   }},
    ]

    // ... setup
    const vm = new VM(FS, BUFFERSIZE, {})
    const timeSignature = { beats: 4, divisions: 4 }
    const subdivisions = SUBDIVISIONS.QUARTER_NOTES

    // ... run
    for (const test of tests) {
      const expected = test.expected
      const { measure, beat } = vm.click(test.click, timeSignature, { subdivisions })

      expect({ measure, beat }).to.deep.equal(expected)
    }
  })

  it('click 4:4 -> 3:4 on beat 1', function () {
    // prettier-ignore
    const tests = [
      {click: 1.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 1   }},
      {click: 1.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 1.5 }},
      {click: 2.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 2   }},
      {click: 2.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 2.5 }},
      {click: 3.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 3   }},
      {click: 3.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 3.5 }},
      {click: 4.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 4   }},
      {click: 4.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 4.5 }},
      {click: 5.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 2, beat: 1   }},
      {click: 5.5, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 2, beat: 1.5 }},
      {click: 6.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 2, beat: 2   }},
      {click: 6.5, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 2, beat: 2.5 }},
      {click: 7.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 2, beat: 3   }},
      {click: 7.5, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 2, beat: 3.5 }},
      {click: 8.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 3, beat: 1   }},
      {click: 8.5, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 3, beat: 1.5 }},
      {click: 9.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 3, beat: 2   }},
    ]

    // ... setup
    const vm = new VM(FS, BUFFERSIZE, {})

    // ... run
    for (const test of tests) {
      const expected = test.expected
      const { measure, beat } = vm.click(test.click, test.timeSignature, SUBDIVISIONS.QUARTER_NOTES)

      expect({ measure, beat }).to.deep.equal(expected)
    }
  })

  it('click 4:4 -> 3:4 on beat 2', function () {
    // prettier-ignore
    const tests = [
      {click: 1.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 1   }},
      {click: 1.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 1.5 }},
      {click: 2.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 2   }},
      {click: 2.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 2.5 }},
      {click: 3.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 3   }},
      {click: 3.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 3.5 }},
      {click: 4.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 4   }},
      {click: 4.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 4.5 }},
      {click: 5.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 1   }},
      {click: 5.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 1.5 }},
      {click: 6.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 2, beat: 2   }},
      {click: 6.5, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 2, beat: 2.5 }},
      {click: 7.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 2, beat: 3   }},
      {click: 7.5, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 2, beat: 3.5 }},
      {click: 8.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 3, beat: 1   }},
      {click: 8.5, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 3, beat: 1.5 }},
      {click: 9.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 3, beat: 2   }},
    ]

    // ... setup
    const vm = new VM(FS, BUFFERSIZE, {})

    // ... run
    for (const test of tests) {
      const expected = test.expected
      const { measure, beat } = vm.click(test.click, test.timeSignature, SUBDIVISIONS.QUARTER_NOTES)

      expect({ measure, beat }).to.deep.equal(expected)
    }
  })

  it('click 4:4 -> 3:4 on beat 3', function () {
    // prettier-ignore
    const tests = [
      {click: 1.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 1   }},
      {click: 1.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 1.5 }},
      {click: 2.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 2   }},
      {click: 2.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 2.5 }},
      {click: 3.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 3   }},
      {click: 3.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 3.5 }},
      {click: 4.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 4   }},
      {click: 4.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 4.5 }},
      {click: 5.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 1   }},
      {click: 5.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 1.5 }},
      {click: 6.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 2   }},
      {click: 6.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 2.5 }},
      {click: 7.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 2, beat: 3   }},
      {click: 7.5, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 2, beat: 3.5 }},
      {click: 8.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 3, beat: 1   }},
      {click: 8.5, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 3, beat: 1.5 }},
      {click: 9.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 3, beat: 2   }},
    ]

    // ... setup
    const vm = new VM(FS, BUFFERSIZE, {})

    // ... run
    for (const test of tests) {
      const expected = test.expected
      const { measure, beat } = vm.click(test.click, test.timeSignature, SUBDIVISIONS.QUARTER_NOTES)

      expect({ measure, beat }).to.deep.equal(expected)
    }
  })

  it('click 4:4 -> 3:4 on beat 4', function () {
    // prettier-ignore
    const tests = [
      {click: 1.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 1   }},
      {click: 1.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 1.5 }},
      {click: 2.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 2   }},
      {click: 2.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 2.5 }},
      {click: 3.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 3   }},
      {click: 3.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 3.5 }},
      {click: 4.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 4   }},
      {click: 4.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 4.5 }},
      {click: 5.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 1   }},
      {click: 5.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 1.5 }},
      {click: 6.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 2   }},
      {click: 6.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 2.5 }},
      {click: 7.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 3   }},
      {click: 7.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 3.5 }},
      {click: 8.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 3, beat: 1   }},
      {click: 8.5, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 3, beat: 1.5 }},
      {click: 9.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 3, beat: 2   }},
    ]

    // ... setup
    const vm = new VM(FS, BUFFERSIZE, {})

    // ... run
    for (const test of tests) {
      const expected = test.expected
      const { measure, beat } = vm.click(test.click, test.timeSignature, SUBDIVISIONS.QUARTER_NOTES)

      expect({ measure, beat }).to.deep.equal(expected)
    }
  })

  it('click 3:4 -> 4:4 on beat 1', function () {
    // prettier-ignore
    const tests = [
      {click: 1.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 1, beat: 1   }},
      {click: 1.5, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 1, beat: 1.5 }},
      {click: 2.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 1, beat: 2   }},
      {click: 2.5, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 1, beat: 2.5 }},
      {click: 3.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 1, beat: 3   }},
      {click: 3.5, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 1, beat: 3.5 }},
      {click: 4.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 4   }},
      {click: 4.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 1, beat: 4.5 }},
      {click: 5.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 1   }},
      {click: 5.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 1.5 }},
      {click: 6.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 2   }},
      {click: 6.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 2.5 }},
      {click: 7.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 3   }},
      {click: 7.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 3.5 }},
      {click: 8.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 4   }},
      {click: 8.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 4.5 }},
      {click: 9.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 3, beat: 1   }},
    ]

    // ... setup
    const vm = new VM(FS, BUFFERSIZE, {})

    // ... run
    for (const test of tests) {
      const expected = test.expected
      const { measure, beat } = vm.click(test.click, test.timeSignature, SUBDIVISIONS.QUARTER_NOTES)

      expect({ measure, beat }).to.deep.equal(expected)
    }
  })

  it('click 3:4 -> 4:4 on beat 2', function () {
    // prettier-ignore
    const tests = [
      {click: 1.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 1, beat: 1   }},
      {click: 1.5, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 1, beat: 1.5 }},
      {click: 2.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 1, beat: 2   }},
      {click: 2.5, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 1, beat: 2.5 }},
      {click: 3.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 1, beat: 3   }},
      {click: 3.5, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 1, beat: 3.5 }},
      {click: 4.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 2, beat: 1   }},
      {click: 4.5, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 2, beat: 1.5 }},
      {click: 5.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 2   }},
      {click: 5.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 2.5 }},
      {click: 6.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 3   }},
      {click: 6.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 3.5 }},
      {click: 7.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 4   }},
      {click: 7.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 4.5 }},
      {click: 8.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 3, beat: 1   }},
      {click: 8.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 3, beat: 1.5 }},
      {click: 9.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 3, beat: 2   }},
      {click: 9.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 3, beat: 2.5 }},
    ]

    // ... setup
    const vm = new VM(FS, BUFFERSIZE, {})

    // ... run
    for (const test of tests) {
      const expected = test.expected
      const { measure, beat } = vm.click(test.click, test.timeSignature, SUBDIVISIONS.QUARTER_NOTES)

      expect({ measure, beat }).to.deep.equal(expected)
    }
  })

  it('click 3:4 -> 4:4 on beat 3', function () {
    // prettier-ignore
    const tests = [
      {click: 1.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 1, beat: 1   }},
      {click: 1.5, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 1, beat: 1.5 }},
      {click: 2.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 1, beat: 2   }},
      {click: 2.5, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 1, beat: 2.5 }},
      {click: 3.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 1, beat: 3   }},
      {click: 3.5, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 1, beat: 3.5 }},
      {click: 4.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 2, beat: 1   }},
      {click: 4.5, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 2, beat: 1.5 }},
      {click: 5.0, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 2, beat: 2   }},
      {click: 5.5, timeSignature: { beats: 3, divisions: 4 }, expected: { measure: 2, beat: 2.5 }},
      {click: 6.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 3   }},
      {click: 6.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 3.5 }},
      {click: 7.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 4   }},
      {click: 7.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 2, beat: 4.5 }},
      {click: 8.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 3, beat: 1   }},
      {click: 8.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 3, beat: 1.5 }},
      {click: 9.0, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 3, beat: 2   }},
      {click: 9.5, timeSignature: { beats: 4, divisions: 4 }, expected: { measure: 3, beat: 2.5 }},
    ]

    // ... setup
    const vm = new VM(FS, BUFFERSIZE, {})

    // ... run
    for (const test of tests) {
      const expected = test.expected
      const { measure, beat } = vm.click(test.click, test.timeSignature, SUBDIVISIONS.QUARTER_NOTES)

      expect({ measure, beat }).to.deep.equal(expected)
    }
  })
})

describe('tests VM.exec', function () {
  it('exec::tick/tock/tack/sticks/ding', function () {
    // prettier-ignore
    const tests = [
      { measure: 1, beat: 1,   expected: [{ opcode:OPCODES.PLAY, sample:'tick' }] },
      { measure: 1, beat: 1.5, expected: [] },
      { measure: 1, beat: 2,   expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 1, beat: 2.5, expected: [] },
      { measure: 1, beat: 3,   expected: [] },
      { measure: 1, beat: 3.5, expected: [] },
      { measure: 1, beat: 4,   expected: [{ opcode:OPCODES.PLAY, sample:'tack' }] },
      { measure: 1, beat: 4.5, expected: [] },
      { measure: 2, beat: 1,   expected: [] },
      { measure: 2, beat: 1.5, expected: [] },
      { measure: 2, beat: 2,   expected: [{ opcode:OPCODES.PLAY, sample:'sticks' }] },
      { measure: 2, beat: 2.5, expected: [] },
      { measure: 2, beat: 3,   expected: [] },
      { measure: 2, beat: 3.5, expected: [] },
      { measure: 2, beat: 4,   expected: [] },
      { measure: 2, beat: 4.5, expected: [{ opcode:OPCODES.PLAY, sample:'ding' }] },
    ]

    // ... setup
    const timeSignature = { beats: 4, divisions: 4 }
    const subdivisions = SUBDIVISIONS.QUARTER_NOTES

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [
        { at: { measure: 1, beat: 1   }, op: OPCODES.TICK },
        { at: { measure: 1, beat: 2   }, op: OPCODES.TOCK },
        { at: { measure: 1, beat: 4   }, op: OPCODES.TACK },
        { at: { measure: 2, beat: 2   }, op: OPCODES.STICKS },
        { at: { measure: 2, beat: 4.5 }, op: OPCODES.DING },
      ],

      default: [],
    })

    // ... run
    for (const test of tests) {
      const click = { measure: test.measure, beat: test.beat }

      expect(vm.exec(click, timeSignature, { subdivisions, ding: true })).to.deep.equal(test.expected)
    }
  })

  it('exec, measure:*, beat:*, quarter notes', function () {
    // prettier-ignore
    const tests = [
      { measure: 1, beat: 1,   expected: [{ opcode:OPCODES.PLAY, sample:'tick' }] },
      { measure: 1, beat: 1.5, expected: []             },
      { measure: 1, beat: 2,   expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 1, beat: 2.5, expected: []             },
      { measure: 1, beat: 3,   expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 1, beat: 3.5, expected: []             },
      { measure: 1, beat: 4,   expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 1, beat: 4.5, expected: []             },

      { measure: 2, beat: 1,   expected: [{ opcode:OPCODES.PLAY, sample:'tick' }] },
      { measure: 2, beat: 1.5, expected: []             },
      { measure: 2, beat: 2,   expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 2, beat: 2.5, expected: []             },
      { measure: 2, beat: 3,   expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 2, beat: 3.5, expected: []             },
      { measure: 2, beat: 4,   expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 2, beat: 4.5, expected: []             },
    ]

    // ... setup
    const timeSignature = { beats: 4, divisions: 4 }
    const subdivisions = SUBDIVISIONS.QUARTER_NOTES

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [],

      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    })

    // ... run
    for (const test of tests) {
      const click = { measure: test.measure, beat: test.beat }

      expect(vm.exec(click, timeSignature, { subdivisions })).to.deep.equal(test.expected)
    }
  })

  it('exec, measure:*, beat:*, eighth-doublets', function () {
    // prettier-ignore
    const tests = [
      { measure: 1, beat: 1,   expected: [{ opcode:OPCODES.PLAY, sample:'tick' }] },
      { measure: 1, beat: 1.5, expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 1, beat: 2,   expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 1, beat: 2.5, expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 1, beat: 3,   expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 1, beat: 3.5, expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 1, beat: 4,   expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 1, beat: 4.5, expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },

      { measure: 2, beat: 1,   expected: [{ opcode:OPCODES.PLAY, sample:'tick' }] },
      { measure: 2, beat: 1.5, expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 2, beat: 2,   expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 2, beat: 2.5, expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 2, beat: 3,   expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 2, beat: 3.5, expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 2, beat: 4,   expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 2, beat: 4.5, expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
    ]

    // ... setup
    const timeSignature = { beats: 4, divisions: 4 }
    const subdivisions = SUBDIVISIONS.EIGHTH_DOUBLETS

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [],

      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    })

    // ... run
    for (const test of tests) {
      const click = { measure: test.measure, beat: test.beat }

      expect(vm.exec(click, timeSignature, { subdivisions })).to.deep.equal(test.expected)
    }
  })

  it('exec, measure:*, beat:*, quarter notes -> eighth doublets', function () {
    // prettier-ignore
    const tests = [
      { measure: 1, beat: 1,   subdivisions: SUBDIVISIONS.QUARTER_NOTES,   expected: [{ opcode:OPCODES.PLAY, sample:'tick' }] },
      { measure: 1, beat: 1.5, subdivisions: SUBDIVISIONS.QUARTER_NOTES,   expected: [] },
      { measure: 1, beat: 2,   subdivisions: SUBDIVISIONS.QUARTER_NOTES,   expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 1, beat: 2.5, subdivisions: SUBDIVISIONS.QUARTER_NOTES,   expected: [] },
      { measure: 1, beat: 3,   subdivisions: SUBDIVISIONS.QUARTER_NOTES,   expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 1, beat: 3.5, subdivisions: SUBDIVISIONS.QUARTER_NOTES,   expected: [] },
      { measure: 1, beat: 4,   subdivisions: SUBDIVISIONS.QUARTER_NOTES,   expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 1, beat: 4.5, subdivisions: SUBDIVISIONS.QUARTER_NOTES,   expected: [] },

      { measure: 2, beat: 1,   subdivisions: SUBDIVISIONS.QUARTER_NOTES,   expected: [{ opcode:OPCODES.PLAY, sample:'tick' }] },
      { measure: 2, beat: 1.5, subdivisions: SUBDIVISIONS.QUARTER_NOTES,   expected: [] },
      { measure: 2, beat: 2,   subdivisions: SUBDIVISIONS.QUARTER_NOTES,   expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 2, beat: 2.5, subdivisions: SUBDIVISIONS.EIGHTH_DOUBLETS, expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 2, beat: 3,   subdivisions: SUBDIVISIONS.EIGHTH_DOUBLETS, expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 2, beat: 3.5, subdivisions: SUBDIVISIONS.EIGHTH_DOUBLETS, expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 2, beat: 4,   subdivisions: SUBDIVISIONS.EIGHTH_DOUBLETS, expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 2, beat: 4.5, subdivisions: SUBDIVISIONS.EIGHTH_DOUBLETS, expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
    ]

    // ... setup
    const timeSignature = { beats: 4, divisions: 4 }

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [],
      default: [
        { at: { measure: '*', beat: 1     }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*'   }, op: OPCODES.TOCK },
      ],
    })

    // ... run
    for (const test of tests) {
      const click = { measure: test.measure, beat: test.beat }
      const subdivisions = test.subdivisions

      expect(vm.exec(click, timeSignature, { subdivisions })).to.deep.equal(test.expected)
    }
  })

  it('exec, measure:*, beat:*, eighth doublets -> quarter notes', function () {
    // prettier-ignore
    const tests = [
      { measure: 1, beat: 1,   subdivisions: SUBDIVISIONS.EIGHTH_DOUBLETS, expected: [{ opcode:OPCODES.PLAY, sample:'tick' }] },
      { measure: 1, beat: 1.5, subdivisions: SUBDIVISIONS.EIGHTH_DOUBLETS, expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 1, beat: 2,   subdivisions: SUBDIVISIONS.EIGHTH_DOUBLETS, expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 1, beat: 2.5, subdivisions: SUBDIVISIONS.EIGHTH_DOUBLETS, expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 1, beat: 3,   subdivisions: SUBDIVISIONS.EIGHTH_DOUBLETS, expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 1, beat: 3.5, subdivisions: SUBDIVISIONS.EIGHTH_DOUBLETS, expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 1, beat: 4,   subdivisions: SUBDIVISIONS.EIGHTH_DOUBLETS, expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 1, beat: 4.5, subdivisions: SUBDIVISIONS.EIGHTH_DOUBLETS, expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },

      { measure: 2, beat: 1,   subdivisions: SUBDIVISIONS.EIGHTH_DOUBLETS, expected: [{ opcode:OPCODES.PLAY, sample:'tick' }] },
      { measure: 2, beat: 1.5, subdivisions: SUBDIVISIONS.EIGHTH_DOUBLETS, expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 2, beat: 2,   subdivisions: SUBDIVISIONS.EIGHTH_DOUBLETS, expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 2, beat: 2.5, subdivisions: SUBDIVISIONS.QUARTER_NOTES,   expected: [] },
      { measure: 2, beat: 3,   subdivisions: SUBDIVISIONS.QUARTER_NOTES,   expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 2, beat: 3.5, subdivisions: SUBDIVISIONS.QUARTER_NOTES,   expected: [] },
      { measure: 2, beat: 4,   subdivisions: SUBDIVISIONS.QUARTER_NOTES,   expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 2, beat: 4.5, subdivisions: SUBDIVISIONS.QUARTER_NOTES,   expected: [] },
    ]

    // ... setup
    const timeSignature = { beats: 4, divisions: 4 }

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [],
      default: [
        { at: { measure: '*', beat: 1     }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*'   }, op: OPCODES.TOCK },
      ],
    })

    // ... run
    for (const test of tests) {
      const click = { measure: test.measure, beat: test.beat }
      const subdivisions = test.subdivisions

      expect(vm.exec(click, timeSignature, { subdivisions })).to.deep.equal(test.expected)
    }
  })

  it('exec, stop', function () {
    // prettier-ignore
    const tests = [
      { measure: 1, beat: 1,   expected: [{ opcode:OPCODES.PLAY, sample:'tick' }] },
      { measure: 1, beat: 1.5, expected: []             },
      { measure: 1, beat: 2,   expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 1, beat: 2.5, expected: []             },
      { measure: 1, beat: 3,   expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 1, beat: 3.5, expected: []             },
      { measure: 1, beat: 4,   expected: [{ opcode:OPCODES.PLAY, sample:'tock' }] },
      { measure: 1, beat: 4.5, expected: []             },

      { measure: 2, beat: 1,   expected: [{ opcode: OPCODES.STOP }] },
      { measure: 2, beat: 1.5, expected: [] },
      { measure: 2, beat: 2,   expected: [] },
      { measure: 2, beat: 2.5, expected: [] },
      { measure: 2, beat: 3,   expected: [] },
      { measure: 2, beat: 3.5, expected: [] },
      { measure: 2, beat: 4,   expected: [] },
      { measure: 2, beat: 4.5, expected: [] },
    ]

    // ... setup
    const timeSignature = { beats: 4, divisions: 4 }
    const subdivisions = SUBDIVISIONS.QUARTER_NOTES

    // prettier-ignore
    const script = {
      script: [
        { at: { measure: 2,   beat: 1   }, op: OPCODES.STOP },
      ],

      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const vm = new VM(FS, BUFFERSIZE, script)

    // ... run
    for (const test of tests) {
      const click = { measure: test.measure, beat: test.beat }

      expect(vm.exec(click, timeSignature, { subdivisions })).to.deep.equal(test.expected)
    }
  })
})

describe('4:4 time', function () {
  it('quarter notes @120BPM', function () {
    const context = {
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
    }

    // prettier-ignore
    const tests = [
      { tick:    0, time:    0.0000, click: 1,     context, expected: { measure: 1, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:   57, time:  165.4422, click: 1.333, context, expected: { measure: 1, beat: 1.333, ops: []             }},
      { tick:   86, time:  249.6145, click: 1.5,   context, expected: { measure: 1, beat: 1.5,   ops: []             }},
      { tick:  114, time:  330.8844, click: 1.667, context, expected: { measure: 1, beat: 1.667, ops: []             }},
      { tick:  172, time:  499.2290, click: 2,     context, expected: { measure: 1, beat: 2,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  258, time:  748.8435, click: 2.5,   context, expected: { measure: 1, beat: 2.5,   ops: []             }},
      { tick:  344, time:  998.4580, click: 3,     context, expected: { measure: 1, beat: 3,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  430, time: 1248.0726, click: 3.5,   context, expected: { measure: 1, beat: 3.5,   ops: []             }},
      { tick:  516, time: 1497.6871, click: 4,     context, expected: { measure: 1, beat: 4,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  602, time: 1747.3016, click: 4.5,   context, expected: { measure: 1, beat: 4.5,   ops: []             }},
      { tick:  689, time: 1999.8186, click: 5,     context, expected: { measure: 2, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:  775, time: 2249.4331, click: 5.5,   context, expected: { measure: 2, beat: 1.5,   ops: []             }},
      { tick:  861, time: 2499.0476, click: 6,     context, expected: { measure: 2, beat: 2,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  947, time: 2748.6621, click: 6.5,   context, expected: { measure: 2, beat: 2.5,   ops: []             }},
      { tick: 1033, time: 2998.2766, click: 7,     context, expected: { measure: 2, beat: 3,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1119, time: 3247.8912, click: 7.5,   context, expected: { measure: 2, beat: 3.5,   ops: []             }},
      { tick: 1205, time: 3497.5057, click: 8,     context, expected: { measure: 2, beat: 4,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1291, time: 3747.1202, click: 8.5,   context, expected: { measure: 2, beat: 4.5,   ops: []             }},
      { tick: 1378, time: 3999.6372, click: 9,     context, expected: { measure: 3, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
    ]

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [
      ],

      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    })

    run(vm, 120, { beats: 4, divisions: 4 }, tests)
  })

  it('eighth-doublets notes @120BPM', function () {
    const context = {
      subdivisions: SUBDIVISIONS.EIGHTH_DOUBLETS,
    }

    // prettier-ignore
    const tests = [
      { tick:    0, time:    0.0000, click: 1,     context, expected: { measure: 1, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:   57, time:  165.4422, click: 1.333, context, expected: { measure: 1, beat: 1.333, ops: []             }},
      { tick:   86, time:  249.6145, click: 1.5,   context, expected: { measure: 1, beat: 1.5,   ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  114, time:  330.8844, click: 1.667, context, expected: { measure: 1, beat: 1.667, ops: []             }},
      { tick:  172, time:  499.2290, click: 2,     context, expected: { measure: 1, beat: 2,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  258, time:  748.8435, click: 2.5,   context, expected: { measure: 1, beat: 2.5,   ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  344, time:  998.4580, click: 3,     context, expected: { measure: 1, beat: 3,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  430, time: 1248.0726, click: 3.5,   context, expected: { measure: 1, beat: 3.5,   ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  516, time: 1497.6871, click: 4,     context, expected: { measure: 1, beat: 4,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  602, time: 1747.3016, click: 4.5,   context, expected: { measure: 1, beat: 4.5,   ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  689, time: 1999.8186, click: 5,     context, expected: { measure: 2, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:  775, time: 2249.4331, click: 5.5,   context, expected: { measure: 2, beat: 1.5,   ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  861, time: 2499.0476, click: 6,     context, expected: { measure: 2, beat: 2,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  947, time: 2748.6621, click: 6.5,   context, expected: { measure: 2, beat: 2.5,   ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1033, time: 2998.2766, click: 7,     context, expected: { measure: 2, beat: 3,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1119, time: 3247.8912, click: 7.5,   context, expected: { measure: 2, beat: 3.5,   ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1205, time: 3497.5057, click: 8,     context, expected: { measure: 2, beat: 4,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1291, time: 3747.1202, click: 8.5,   context, expected: { measure: 2, beat: 4.5,   ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1378, time: 3999.6372, click: 9,     context, expected: { measure: 3, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
    ]

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [
      ],

      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    })

    run(vm, 120, { beats: 4, divisions: 4 }, tests)
  })

  it('count-in', function () {
    const context = {
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
    }

    // prettier-ignore
    const tests = [
      { tick:    0, time:    0.0000, click: 1,     context, expected: { measure: 1, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'sticks' }] }},
      { tick:   57, time:  165.4422, click: 1.333, context, expected: { measure: 1, beat: 1.333, ops: []               }},
      { tick:   86, time:  249.6145, click: 1.5,   context, expected: { measure: 1, beat: 1.5,   ops: []               }},
      { tick:  114, time:  330.8844, click: 1.667, context, expected: { measure: 1, beat: 1.667, ops: []               }},
      { tick:  172, time:  499.2290, click: 2,     context, expected: { measure: 1, beat: 2,     ops: [{ opcode:OPCODES.PLAY, sample:'sticks' }] }},
      { tick:  258, time:  748.8435, click: 2.5,   context, expected: { measure: 1, beat: 2.5,   ops: []               }},
      { tick:  344, time:  998.4580, click: 3,     context, expected: { measure: 1, beat: 3,     ops: [{ opcode:OPCODES.PLAY, sample:'sticks' }] }},
      { tick:  430, time: 1248.0726, click: 3.5,   context, expected: { measure: 1, beat: 3.5,   ops: []               }},
      { tick:  516, time: 1497.6871, click: 4,     context, expected: { measure: 1, beat: 4,     ops: [{ opcode:OPCODES.PLAY, sample:'sticks' }] }},
      { tick:  602, time: 1747.3016, click: 4.5,   context, expected: { measure: 1, beat: 4.5,   ops: []               }},
      { tick:  689, time: 1999.8186, click: 5,     context, expected: { measure: 2, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:  775, time: 2249.4331, click: 5.5,   context, expected: { measure: 2, beat: 1.5,   ops: []               }},
      { tick:  861, time: 2499.0476, click: 6,     context, expected: { measure: 2, beat: 2,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }]   }},
      { tick:  947, time: 2748.6621, click: 6.5,   context, expected: { measure: 2, beat: 2.5,   ops: []               }},
      { tick: 1033, time: 2998.2766, click: 7,     context, expected: { measure: 2, beat: 3,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }]   }},
      { tick: 1119, time: 3247.8912, click: 7.5,   context, expected: { measure: 2, beat: 3.5,   ops: []               }},
      { tick: 1205, time: 3497.5057, click: 8,     context, expected: { measure: 2, beat: 4,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }]   }},
      { tick: 1291, time: 3747.1202, click: 8.5,   context, expected: { measure: 2, beat: 4.5,   ops: []               }},
      { tick: 1378, time: 3999.6372, click: 9,     context, expected: { measure: 3, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }]   }},
    ]

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [
        { at: { measure: 1,   beat: '*' }, op: OPCODES.STICKS },
      ],

      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    })

    run(vm, 120, { beats: 4, divisions: 4 }, tests)
  })
})

describe('2:2 time', function () {
  it('2:2 time, half notes @120BPM', function () {
    const context = {
      subdivisions: SUBDIVISIONS.HALF_NOTES,
    }

    // prettier-ignore
    const tests = [
      { tick:    0, time:    0.0000, click: 1,    context, expected: { measure: 1, beat: 1,   ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:   86, time:  249.6145, click: 1.5,  context, expected: { measure: 1, beat: 1.5, ops: []             }},
      { tick:  172, time:  499.2290, click: 2,    context, expected: { measure: 1, beat: 2,   ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  258, time:  748.8435, click: 2.5,  context, expected: { measure: 1, beat: 2.5, ops: []             }},
      { tick:  344, time:  998.4580, click: 3,    context, expected: { measure: 2, beat: 1,   ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:  430, time: 1248.0726, click: 3.5,  context, expected: { measure: 2, beat: 1.5, ops: []             }},
      { tick:  516, time: 1497.6871, click: 4,    context, expected: { measure: 2, beat: 2,   ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  602, time: 1747.3016, click: 4.5,  context, expected: { measure: 2, beat: 2.5, ops: []             }},
      { tick:  689, time: 1999.8186, click: 5,    context, expected: { measure: 3, beat: 1,   ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:  775, time: 2249.4331, click: 5.5,  context, expected: { measure: 3, beat: 1.5, ops: []             }},
      { tick:  861, time: 2499.0476, click: 6,    context, expected: { measure: 3, beat: 2,   ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  947, time: 2748.6621, click: 6.5,  context, expected: { measure: 3, beat: 2.5, ops: []             }},
      { tick: 1033, time: 2998.2766, click: 7,    context, expected: { measure: 4, beat: 1,   ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick: 1119, time: 3247.8912, click: 7.5,  context, expected: { measure: 4, beat: 1.5, ops: []             }},
      { tick: 1205, time: 3497.5057, click: 8,    context, expected: { measure: 4, beat: 2,   ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1291, time: 3747.1202, click: 8.5,  context, expected: { measure: 4, beat: 2.5, ops: []             }},
      { tick: 1378, time: 3999.6372, click: 9,    context, expected: { measure: 5, beat: 1,   ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
    ]

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [],

      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    })

    run(vm, 120, { beats: 2, divisions: 2 }, tests)
  })

  it('2:2 time, quarter notes @120BPM', function () {
    const context = {
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
    }

    // prettier-ignore
    const tests = [
      { tick:    0, time:    0.0000, click: 1,    context, expected: { measure: 1, beat: 1,    ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:   86, time:  249.6145, click: 1.5,  context, expected: { measure: 1, beat: 1.25, ops: []             }},
      { tick:  172, time:  499.2290, click: 2,    context, expected: { measure: 1, beat: 1.5,  ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  258, time:  748.8435, click: 2.5,  context, expected: { measure: 1, beat: 1.75, ops: []             }},
      { tick:  344, time:  998.4580, click: 3,    context, expected: { measure: 1, beat: 2,    ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  430, time: 1248.0726, click: 3.5,  context, expected: { measure: 1, beat: 2.25, ops: []             }},
      { tick:  516, time: 1497.6871, click: 4,    context, expected: { measure: 1, beat: 2.5,  ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  602, time: 1747.3016, click: 4.5,  context, expected: { measure: 1, beat: 2.75, ops: []             }},
      { tick:  689, time: 1999.8186, click: 5,    context, expected: { measure: 2, beat: 1,    ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:  775, time: 2249.4331, click: 5.5,  context, expected: { measure: 2, beat: 1.25, ops: []             }},
      { tick:  861, time: 2499.0476, click: 6,    context, expected: { measure: 2, beat: 1.5,  ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  947, time: 2748.6621, click: 6.5,  context, expected: { measure: 2, beat: 1.75, ops: []             }},
      { tick: 1033, time: 2998.2766, click: 7,    context, expected: { measure: 2, beat: 2,    ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1119, time: 3247.8912, click: 7.5,  context, expected: { measure: 2, beat: 2.25, ops: []             }},
      { tick: 1205, time: 3497.5057, click: 8,    context, expected: { measure: 2, beat: 2.5,  ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1291, time: 3747.1202, click: 8.5,  context, expected: { measure: 2, beat: 2.75, ops: []             }},
      { tick: 1378, time: 3999.6372, click: 9,    context, expected: { measure: 3, beat: 1,    ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
    ]

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [],

      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    })

    run(vm, 120, { beats: 2, divisions: 2 }, tests)
  })
})

describe('tests VM.click with 6:8 time', function () {
  const context = {
    subdivisions: SUBDIVISIONS.EIGHTH_NOTES,
  }

  it('6:8 time, eighth notes @120BPM', function () {
    // prettier-ignore
    const tests = [
      { tick:    0, time:    0.0000, click: 1,    context, expected: { measure: 1, beat: 1,   ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:   86, time:  249.6145, click: 1.5,  context, expected: { measure: 1, beat: 1.5, ops: []             }},
      { tick:  172, time:  499.2290, click: 2,    context, expected: { measure: 1, beat: 2,   ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  258, time:  748.8435, click: 2.5,  context, expected: { measure: 1, beat: 2.5, ops: []             }},
      { tick:  344, time:  998.4580, click: 3,    context, expected: { measure: 1, beat: 3,   ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  430, time: 1248.0726, click: 3.5,  context, expected: { measure: 1, beat: 3.5, ops: []             }},
      { tick:  516, time: 1497.6871, click: 4,    context, expected: { measure: 1, beat: 4,   ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  602, time: 1747.3016, click: 4.5,  context, expected: { measure: 1, beat: 4.5, ops: []             }},
      { tick:  689, time: 1999.8186, click: 5,    context, expected: { measure: 1, beat: 5,   ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  775, time: 2249.4331, click: 5.5,  context, expected: { measure: 1, beat: 5.5, ops: []             }},
      { tick:  861, time: 2499.0476, click: 6,    context, expected: { measure: 1, beat: 6,   ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  947, time: 2748.6621, click: 6.5,  context, expected: { measure: 1, beat: 6.5, ops: []             }},
      { tick: 1033, time: 2998.2766, click: 7,    context, expected: { measure: 2, beat: 1,   ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick: 1119, time: 3247.8912, click: 7.5,  context, expected: { measure: 2, beat: 1.5, ops: []             }},
      { tick: 1205, time: 3497.5057, click: 8,    context, expected: { measure: 2, beat: 2,   ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1291, time: 3747.1202, click: 8.5,  context, expected: { measure: 2, beat: 2.5, ops: []             }},
      { tick: 1378, time: 3999.6372, click: 9,    context, expected: { measure: 2, beat: 3,   ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1464, time: 4249.2517, click: 9.5,  context, expected: { measure: 2, beat: 3.5, ops: []             }},
      { tick: 1550, time: 4498.8662, click: 10,   context, expected: { measure: 2, beat: 4,   ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1636, time: 4748.4807, click: 10.5, context, expected: { measure: 2, beat: 4.5, ops: []             }},
      { tick: 1722, time: 4998.0952, click: 11,   context, expected: { measure: 2, beat: 5,   ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1808, time: 5247.7098, click: 11.5, context, expected: { measure: 2, beat: 5.5, ops: []             }},
      { tick: 1894, time: 5497.3243, click: 12,   context, expected: { measure: 2, beat: 6,   ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1981, time: 5749.8413, click: 12.5, context, expected: { measure: 2, beat: 6.5, ops: []             }},
      { tick: 2067, time: 5999.4558, click: 13,   context, expected: { measure: 3, beat: 1,   ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
    ]

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [],

      default: [
       { at: { measure: '*', beat: 1 }, op: OPCODES.TICK },
       { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    })

    run(vm, 120, { beats: 6, divisions: 8 }, tests)
  })

  it('6:8 time, eighth doublets @120BPM', function () {
    const context = {
      subdivisions: SUBDIVISIONS.EIGHTH_DOUBLETS,
    }

    // prettier-ignore
    const tests = [
      { tick:    0, time:    0.0000, click: 1,    context, expected: { measure: 1, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:   86, time:  249.6145, click: 1.5,  context, expected: { measure: 1, beat: 2, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  172, time:  499.2290, click: 2,    context, expected: { measure: 1, beat: 3, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  258, time:  748.8435, click: 2.5,  context, expected: { measure: 1, beat: 4, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  344, time:  998.4580, click: 3,    context, expected: { measure: 1, beat: 5, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  430, time: 1248.0726, click: 3.5,  context, expected: { measure: 1, beat: 6, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  516, time: 1497.6871, click: 4,    context, expected: { measure: 2, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:  602, time: 1747.3016, click: 4.5,  context, expected: { measure: 2, beat: 2, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  689, time: 1999.8186, click: 5,    context, expected: { measure: 2, beat: 3, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  775, time: 2249.4331, click: 5.5,  context, expected: { measure: 2, beat: 4, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  861, time: 2499.0476, click: 6,    context, expected: { measure: 2, beat: 5, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  947, time: 2748.6621, click: 6.5,  context, expected: { measure: 2, beat: 6, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1033, time: 2998.2766, click: 7,    context, expected: { measure: 3, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick: 1119, time: 3247.8912, click: 7.5,  context, expected: { measure: 3, beat: 2, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1205, time: 3497.5057, click: 8,    context, expected: { measure: 3, beat: 3, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1291, time: 3747.1202, click: 8.5,  context, expected: { measure: 3, beat: 4, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1378, time: 3999.6372, click: 9,    context, expected: { measure: 3, beat: 5, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1464, time: 4249.2517, click: 9.5,  context, expected: { measure: 3, beat: 6, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1550, time: 4498.8662, click: 10,   context, expected: { measure: 4, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
    ]

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [
      ],

      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    })

    run(vm, 120, { beats: 6, divisions: 8 }, tests)
  })

  it('6:8 time, eighth triplets @40BPM', function () {
    const context = {
      subdivisions: SUBDIVISIONS.EIGHTH_TRIPLETS,
    }

    // prettier-ignore
    const tests = [
      { tick:    0, time:    0.0000, click: 1,     context, expected: { measure: 1, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:  172, time:  499.2290, click: 1.333, context, expected: { measure: 1, beat: 1.333, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  258, time:  748.8435, click: 1.5,   context, expected: { measure: 1, beat: 1.5,   ops: []             }},
      { tick:  344, time:  998.4580, click: 1.667, context, expected: { measure: 1, beat: 1.667, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  516, time: 1497.6871, click: 2,     context, expected: { measure: 1, beat: 2,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  689, time: 1999.8186, click: 2.333, context, expected: { measure: 1, beat: 2.333, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  775, time: 2249.4331, click: 2.5,   context, expected: { measure: 1, beat: 2.5,   ops: []             }},
      { tick:  861, time: 2499.0476, click: 2.667, context, expected: { measure: 1, beat: 2.667, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1033, time: 2998.2766, click: 3,     context, expected: { measure: 2, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick: 1205, time: 3497.5057, click: 3.333, context, expected: { measure: 2, beat: 1.333, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1291, time: 3747.1202, click: 3.5,   context, expected: { measure: 2, beat: 1.5,   ops: []             }},
      { tick: 1378, time: 3999.6372, click: 3.667, context, expected: { measure: 2, beat: 1.667, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1550, time: 4498.8662, click: 4,     context, expected: { measure: 2, beat: 2,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1722, time: 4998.0952, click: 4.333, context, expected: { measure: 2, beat: 2.333, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1808, time: 5247.7098, click: 4.5,   context, expected: { measure: 2, beat: 2.5,   ops: []             }},
      { tick: 1894, time: 5497.3243, click: 4.667, context, expected: { measure: 2, beat: 2.667, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 2067, time: 5999.4558, click: 5,     context, expected: { measure: 3, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
    ]

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [],

      default: [
        { at: { measure: '*', beat: 1 }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    })

    run(vm, 40, { beats: 6, divisions: 8 }, tests)
  })

  it('6:8 time, dotted quarter @40BPM, default', function () {
    const context = {
      subdivisions: SUBDIVISIONS.DOTTED_QUARTERS,
      ding: true,
    }

    // prettier-ignore
    const tests = [
      { tick:    0, time:    0.0000, click: 1,  context, expected: { measure: 1, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:  172, time:  499.2290, click: 2,  context, expected: { measure: 1, beat: 2, ops: [] }},
      { tick:  344, time:  998.4580, click: 3,  context, expected: { measure: 1, beat: 3, ops: [] }},
      { tick:  516, time: 1497.6871, click: 4,  context, expected: { measure: 1, beat: 4, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  689, time: 1999.8186, click: 5,  context, expected: { measure: 1, beat: 5, ops: [] }},
      { tick:  861, time: 2499.0476, click: 6,  context, expected: { measure: 1, beat: 6, ops: [] }},
      { tick: 1033, time: 2998.2766, click: 7,  context, expected: { measure: 2, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick: 1205, time: 3497.5057, click: 8,  context, expected: { measure: 2, beat: 2, ops: [] }},
      { tick: 1378, time: 3999.6372, click: 9,  context, expected: { measure: 2, beat: 3, ops: [] }},
      { tick: 1550, time: 4498.8662, click: 10, context, expected: { measure: 2, beat: 4, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1722, time: 4998.0952, click: 11, context, expected: { measure: 2, beat: 5, ops: [] }},
      { tick: 1894, time: 5497.3243, click: 12, context, expected: { measure: 2, beat: 6, ops: [] }},
      { tick: 2067, time: 5999.4558, click: 13, context, expected: { measure: 3, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
    ]

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [],

      default: [
        { at: { measure: '*', beat: 1 }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    })

    run(vm, 40, { beats: 6, divisions: 8 }, tests)
  })

  it('6:8 time, dotted quarter @40BPM, scripted beats', function () {
    const context = {
      subdivisions: SUBDIVISIONS.DOTTED_QUARTERS,
      ding: true,
    }

    // prettier-ignore
    const tests = [
      { tick:    0, time:    0.0000, click: 1,  context, expected: { measure: 1, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:  172, time:  499.2290, click: 2,  context, expected: { measure: 1, beat: 2, ops: [{ opcode:OPCODES.PLAY, sample:'skip' }] }},
      { tick:  344, time:  998.4580, click: 3,  context, expected: { measure: 1, beat: 3, ops: [{ opcode:OPCODES.PLAY, sample:'skip' }] }},
      { tick:  516, time: 1497.6871, click: 4,  context, expected: { measure: 1, beat: 4, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  689, time: 1999.8186, click: 5,  context, expected: { measure: 1, beat: 5, ops: [{ opcode:OPCODES.PLAY, sample:'skip' }] }},
      { tick:  861, time: 2499.0476, click: 6,  context, expected: { measure: 1, beat: 6, ops: [{ opcode:OPCODES.PLAY, sample:'skip' }] }},
      { tick: 1033, time: 2998.2766, click: 7,  context, expected: { measure: 2, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick: 1205, time: 3497.5057, click: 8,  context, expected: { measure: 2, beat: 2, ops: [{ opcode:OPCODES.PLAY, sample:'skip' }] }},
      { tick: 1378, time: 3999.6372, click: 9,  context, expected: { measure: 2, beat: 3, ops: [{ opcode:OPCODES.PLAY, sample:'skip' }] }},
      { tick: 1550, time: 4498.8662, click: 10, context, expected: { measure: 2, beat: 4, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1722, time: 4998.0952, click: 11, context, expected: { measure: 2, beat: 5, ops: [{ opcode:OPCODES.PLAY, sample:'skip' }] }},
      { tick: 1894, time: 5497.3243, click: 12, context, expected: { measure: 2, beat: 6, ops: [{ opcode:OPCODES.PLAY, sample:'skip' }] }},
      { tick: 2067, time: 5999.4558, click: 13, context, expected: { measure: 3, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
    ]

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [],

      default: [
        { at: { measure: '*', beat: 1 }, op: OPCODES.TICK },
        { at: { measure: '*', beat: 2 }, op: OPCODES.SKIP },
        { at: { measure: '*', beat: 3 }, op: OPCODES.SKIP },
        { at: { measure: '*', beat: 5 }, op: OPCODES.SKIP },
        { at: { measure: '*', beat: 6 }, op: OPCODES.SKIP },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    })

    run(vm, 40, { beats: 6, divisions: 8 }, tests)
  })

  // NTS: tick = floor((beat-1)*(4/divisions)*(60000/BPM)/(128*1000/FS))
  //      time = tick*(128*1000/FS)
  it('6:8 time, quarter notes @40BPM, default', function () {
    const context = {
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
    }

    // prettier-ignore
    const tests = [
      { tick:    0, time:    0.0000, click: 1,   context, expected: { measure: 1, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:  258, time:  748.8435, click: 1.5, context, expected: { measure: 1, beat: 2, ops: [] }},
      { tick:  516, time: 1497.6871, click: 2,   context, expected: { measure: 1, beat: 3, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  775, time: 2249.4331, click: 2.5, context, expected: { measure: 1, beat: 4, ops: [] }},
      { tick: 1033, time: 2998.2766, click: 3,   context, expected: { measure: 1, beat: 5, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1291, time: 3747.1202, click: 3.5, context, expected: { measure: 1, beat: 6, ops: [] }},
      { tick: 1550, time: 4498.8662, click: 4,   context, expected: { measure: 2, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick: 1808, time: 5247.7098, click: 4.5, context, expected: { measure: 2, beat: 2, ops: [] }},
      { tick: 2067, time: 5999.4558, click: 5,   context, expected: { measure: 2, beat: 3, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 2325, time: 6748.2993, click: 5.5, context, expected: { measure: 2, beat: 4, ops: [] }},
      { tick: 2583, time: 7497.1429, click: 6,   context, expected: { measure: 2, beat: 5, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 2842, time: 8248.8889, click: 6.5, context, expected: { measure: 2, beat: 6, ops: [] }},
    ]

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [],

      default: [
        { at: { measure: '*', beat: 1 }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    })

    run(vm, 40, { beats: 6, divisions: 8 }, tests)
  })

  it('6:8 time, quarter notes @40BPM (extended/debug)', function () {
    const fs = 44100
    const BPM = 40
    const beats = 6
    const divisions = 8

    const context = {
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
    }

    // Math.floor((((measure - 1) * beats + (beat - 1)) * (4 / divisions) * (60000 / BPM)) / ((128 * 1000) / fs))
    const TICK = ({ measure, beat }) => {
      const index = BigInt((measure - 1) * beats + (beat - 1))
      const numerator = index * 4n * 60n * BigInt(fs)
      const denominator = BigInt(divisions) * BigInt(BPM) * 128n

      return Number(numerator / denominator)
    }

    const tests = []

    let click = 1
    for (let measure = 1; measure <= 32; measure++) {
      for (let beat = 1; beat <= 6; beat++) {
        const tick = TICK({ measure, beat })
        const time = (tick * 128 * 1000) / fs

        if (beat === 1) {
          tests.push({
            tick,
            time: +time.toFixed(4),
            click,
            context,
            expected: { measure, beat, ops: [{ opcode: OPCODES.PLAY, sample: 'tick' }] },
          })
        } else if (beat === 3 || beat === 5) {
          tests.push({
            tick,
            time: +time.toFixed(4),
            click,
            context,
            expected: { measure, beat, ops: [{ opcode: OPCODES.PLAY, sample: 'tock' }] },
          })
        } else {
          tests.push({ tick, time: +time.toFixed(4), click, context, expected: { measure, beat, ops: [] } })
        }

        click += 0.5
      }
    }

    // prettier-ignore
    const vm = new VM(fs, BUFFERSIZE, {
      script: [],

      default: [
        { at: { measure: '*', beat: 1 }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    })

    run(vm, 40, { beats: 6, divisions: 8 }, tests)
  })

  // Tests floating point edge case
  // half {next: 1999.9999999999998} {start: 1997.3333333333333} {end: 2000}
  //
  // NTS and is no use to man or beast because browser Javascript behaves differently to NodeJS
  it('6:8 time, quarter notes - 48kHz,90BPM (floating point edge cases)', function () {
    const fs = 48000
    const BPM = 90
    const beats = 6
    const divisions = 8

    const context = {
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
    }

    // Math.floor((((measure - 1) * beats + (beat - 1)) * (4 / divisions) * (60000 / BPM)) / ((128 * 1000) / fs))
    const TICK = ({ measure, beat }) => {
      const index = BigInt((measure - 1) * beats + (beat - 1))
      const numerator = index * 4n * 60n * BigInt(fs)
      const denominator = BigInt(divisions) * BigInt(BPM) * 128n

      return Number(numerator / denominator)
    }

    const tests = []

    let click = 1
    for (let measure = 1; measure < 4; measure++) {
      for (let beat = 1; beat <= 6; beat++) {
        const tick = TICK({ measure, beat })
        const time = (tick * 128 * 1000) / fs

        if (beat === 1) {
          tests.push({
            tick,
            time: +time.toFixed(4),
            click,
            context,
            expected: { measure, beat, ops: [{ opcode: OPCODES.PLAY, sample: 'tick' }] },
          })
        } else if (beat === 3 || beat === 5) {
          tests.push({
            tick,
            time: +time.toFixed(4),
            click,
            context,
            expected: { measure, beat, ops: [{ opcode: OPCODES.PLAY, sample: 'tock' }] },
          })
        } else {
          tests.push({ tick, time: +time.toFixed(4), click, context, expected: { measure, beat, ops: [] } })
        }

        click += 0.5
      }
    }

    // prettier-ignore
    const vm = new VM(fs, BUFFERSIZE, {
      script: [],

      default: [
        { at: { measure: '*', beat: 1 }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    })

    run(vm, BPM, { beats: 6, divisions: 8 }, tests)
  })
})

describe('dings', function () {
  it('on beat ding', function () {
    const context = {
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      ding: true,
    }

    // prettier-ignore
    const tests = [
      { tick:    0, time:    0.0000, click: 1,     context, expected: { measure: 1, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:   57, time:  165.4422, click: 1.333, context, expected: { measure: 1, beat: 1.333, ops: []             }},
      { tick:   86, time:  249.6145, click: 1.5,   context, expected: { measure: 1, beat: 1.5,   ops: []             }},
      { tick:  114, time:  330.8844, click: 1.667, context, expected: { measure: 1, beat: 1.667, ops: []             }},
      { tick:  172, time:  499.2290, click: 2,     context, expected: { measure: 1, beat: 2,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  258, time:  748.8435, click: 2.5,   context, expected: { measure: 1, beat: 2.5,   ops: []             }},
      { tick:  344, time:  998.4580, click: 3,     context, expected: { measure: 1, beat: 3,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  430, time: 1248.0726, click: 3.5,   context, expected: { measure: 1, beat: 3.5,   ops: []             }},
      { tick:  516, time: 1497.6871, click: 4,     context, expected: { measure: 1, beat: 4,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  602, time: 1747.3016, click: 4.5,   context, expected: { measure: 1, beat: 4.5,   ops: []             }},
      { tick:  689, time: 1999.8186, click: 5,     context, expected: { measure: 2, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:  775, time: 2249.4331, click: 5.5,   context, expected: { measure: 2, beat: 1.5,   ops: []             }},
      { tick:  861, time: 2499.0476, click: 6,     context, expected: { measure: 2, beat: 2,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  947, time: 2748.6621, click: 6.5,   context, expected: { measure: 2, beat: 2.5,   ops: []             }},
      { tick: 1033, time: 2998.2766, click: 7,     context, expected: { measure: 2, beat: 3,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1119, time: 3247.8912, click: 7.5,   context, expected: { measure: 2, beat: 3.5,   ops: []             }},
      { tick: 1205, time: 3497.5057, click: 8,     context, expected: { measure: 2, beat: 4,     ops: [{ opcode:OPCODES.PLAY, sample:'ding' }] }},
      { tick: 1291, time: 3747.1202, click: 8.5,   context, expected: { measure: 2, beat: 4.5,   ops: []             }},
      { tick: 1378, time: 3999.6372, click: 9,     context, expected: { measure: 3, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
    ]

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [
        { at: { measure: 2,   beat: 4   }, op: OPCODES.DING },
      ],

      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    })

    run(vm, 120, { beats: 4, divisions: 4 }, tests)
  })

  it('off beat ding', function () {
    const context = {
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      ding: true,
    }

    // prettier-ignore
    const tests = [
      { tick:    0, time:    0.0000, click: 1,     context, expected: { measure: 1, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:   57, time:  165.4422, click: 1.333, context, expected: { measure: 1, beat: 1.333, ops: []             }},
      { tick:   86, time:  249.6145, click: 1.5,   context, expected: { measure: 1, beat: 1.5,   ops: []             }},
      { tick:  114, time:  330.8844, click: 1.667, context, expected: { measure: 1, beat: 1.667, ops: []             }},
      { tick:  172, time:  499.2290, click: 2,     context, expected: { measure: 1, beat: 2,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  258, time:  748.8435, click: 2.5,   context, expected: { measure: 1, beat: 2.5,   ops: []             }},
      { tick:  344, time:  998.4580, click: 3,     context, expected: { measure: 1, beat: 3,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  430, time: 1248.0726, click: 3.5,   context, expected: { measure: 1, beat: 3.5,   ops: []             }},
      { tick:  516, time: 1497.6871, click: 4,     context, expected: { measure: 1, beat: 4,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  602, time: 1747.3016, click: 4.5,   context, expected: { measure: 1, beat: 4.5,   ops: []             }},
      { tick:  689, time: 1999.8186, click: 5,     context, expected: { measure: 2, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:  775, time: 2249.4331, click: 5.5,   context, expected: { measure: 2, beat: 1.5,   ops: [{ opcode:OPCODES.PLAY, sample:'ding' }] }},
      { tick:  861, time: 2499.0476, click: 6,     context, expected: { measure: 2, beat: 2,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  947, time: 2748.6621, click: 6.5,   context, expected: { measure: 2, beat: 2.5,   ops: []             }},
      { tick: 1033, time: 2998.2766, click: 7,     context, expected: { measure: 2, beat: 3,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1119, time: 3247.8912, click: 7.5,   context, expected: { measure: 2, beat: 3.5,   ops: []             }},
      { tick: 1205, time: 3497.5057, click: 8,     context, expected: { measure: 2, beat: 4,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1291, time: 3747.1202, click: 8.5,   context, expected: { measure: 2, beat: 4.5,   ops: []             }},
      { tick: 1378, time: 3999.6372, click: 9,     context, expected: { measure: 3, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
    ]

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [
        { at: { measure: 2,   beat: 1.5 }, op: OPCODES.DING },
      ],

      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    })

    run(vm, 120, { beats: 4, divisions: 4 }, tests)
  })

  it('on-beat ding, disabled', function () {
    const dingOn = {
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      ding: true,
    }

    const dingOff = {
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      ding: false,
    }

    // prettier-ignore
    const tests = [
      { tick:    0, time:    0.0000, click: 1,     context: dingOn,  expected: { measure: 1, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:   57, time:  165.4422, click: 1.333, context: dingOn,  expected: { measure: 1, beat: 1.333, ops: []             }},
      { tick:   86, time:  249.6145, click: 1.5,   context: dingOn,  expected: { measure: 1, beat: 1.5,   ops: []             }},
      { tick:  114, time:  330.8844, click: 1.667, context: dingOn,  expected: { measure: 1, beat: 1.667, ops: []             }},
      { tick:  172, time:  499.2290, click: 2,     context: dingOn,  expected: { measure: 1, beat: 2,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  258, time:  748.8435, click: 2.5,   context: dingOn,  expected: { measure: 1, beat: 2.5,   ops: []             }},
      { tick:  344, time:  998.4580, click: 3,     context: dingOn,  expected: { measure: 1, beat: 3,     ops: [{ opcode:OPCODES.PLAY, sample:'ding' }] }},
      { tick:  430, time: 1248.0726, click: 3.5,   context: dingOn,  expected: { measure: 1, beat: 3.5,   ops: []             }},
      { tick:  516, time: 1497.6871, click: 4,     context: dingOn,  expected: { measure: 1, beat: 4,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  602, time: 1747.3016, click: 4.5,   context: dingOn,  expected: { measure: 1, beat: 4.5,   ops: []             }},
      { tick:  689, time: 1999.8186, click: 5,     context: dingOn,  expected: { measure: 2, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:  775, time: 2249.4331, click: 5.5,   context: dingOn,  expected: { measure: 2, beat: 1.5,   ops: []             }},
      { tick:  861, time: 2499.0476, click: 6,     context: dingOn,  expected: { measure: 2, beat: 2,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  947, time: 2748.6621, click: 6.5,   context: dingOn,  expected: { measure: 2, beat: 2.5,   ops: []             }},
      { tick: 1033, time: 2998.2766, click: 7,     context: dingOn,  expected: { measure: 2, beat: 3,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1119, time: 3247.8912, click: 7.5,   context: dingOn,  expected: { measure: 2, beat: 3.5,   ops: []             }},
      { tick: 1205, time: 3497.5057, click: 8,     context: dingOff, expected: { measure: 2, beat: 4,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1291, time: 3747.1202, click: 8.5,   context: dingOff, expected: { measure: 2, beat: 4.5,   ops: []             }},
      { tick: 1378, time: 3999.6372, click: 9,     context: dingOff, expected: { measure: 3, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
    ]

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [
        { at: { measure: 1,   beat: 3   }, op: OPCODES.DING },
        { at: { measure: 2,   beat: 4   }, op: OPCODES.DING },
      ],

      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    })

    run(vm, 120, { beats: 4, divisions: 4 }, tests)
  })

  it('off-beat ding, disabled', function () {
    const dingOn = {
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      ding: true,
    }

    const dingOff = {
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
      ding: false,
    }

    // prettier-ignore
    const tests = [
      { tick:    0, time:    0.0000, context: dingOn,  click: 1,     expected: { measure: 1, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:   57, time:  165.4422, context: dingOn,  click: 1.333, expected: { measure: 1, beat: 1.333, ops: []             }},
      { tick:   86, time:  249.6145, context: dingOn,  click: 1.5,   expected: { measure: 1, beat: 1.5,   ops: []             }},
      { tick:  114, time:  330.8844, context: dingOn,  click: 1.667, expected: { measure: 1, beat: 1.667, ops: []             }},
      { tick:  172, time:  499.2290, context: dingOn,  click: 2,     expected: { measure: 1, beat: 2,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  258, time:  748.8435, context: dingOn,  click: 2.5,   expected: { measure: 1, beat: 2.5,   ops: [{ opcode:OPCODES.PLAY, sample:'ding' }] }},
      { tick:  344, time:  998.4580, context: dingOn,  click: 3,     expected: { measure: 1, beat: 3,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  430, time: 1248.0726, context: dingOn,  click: 3.5,   expected: { measure: 1, beat: 3.5,   ops: []             }},
      { tick:  516, time: 1497.6871, context: dingOn,  click: 4,     expected: { measure: 1, beat: 4,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  602, time: 1747.3016, context: dingOn,  click: 4.5,   expected: { measure: 1, beat: 4.5,   ops: []             }},
      { tick:  689, time: 1999.8186, context: dingOn,  click: 5,     expected: { measure: 2, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:  775, time: 2249.4331, context: dingOn,  click: 5.5,   expected: { measure: 2, beat: 1.5,   ops: []             }},
      { tick:  861, time: 2499.0476, context: dingOn,  click: 6,     expected: { measure: 2, beat: 2,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  947, time: 2748.6621, context: dingOff, click: 6.5,   expected: { measure: 2, beat: 2.5,   ops: []             }},
      { tick: 1033, time: 2998.2766, context: dingOff, click: 7,     expected: { measure: 2, beat: 3,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1119, time: 3247.8912, context: dingOff, click: 7.5,   expected: { measure: 2, beat: 3.5,   ops: []             }},
      { tick: 1205, time: 3497.5057, context: dingOff, click: 8,     expected: { measure: 2, beat: 4,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1291, time: 3747.1202, context: dingOff, click: 8.5,   expected: { measure: 2, beat: 4.5,   ops: []             }},
      { tick: 1378, time: 3999.6372, context: dingOff, click: 9,     expected: { measure: 3, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
    ]

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [
        { at: { measure: 1,   beat: 2.5 }, op: OPCODES.DING },
        { at: { measure: 2,   beat: 2.5 }, op: OPCODES.DING },
      ],

      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    })

    run(vm, 120, { beats: 4, divisions: 4 }, tests)
  })
})

describe('tempo/time-signature/subdivisions', function () {
  it('default -> 80BPM', function () {
    const context = {
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
    }

    // prettier-ignore
    const tests = [
      { tick:    0, time:    0.0000, click: 1,     context, expected: { measure: 1, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:   57, time:  165.4422, click: 1.333, context, expected: { measure: 1, beat: 1.333, ops: []             }},
      { tick:   86, time:  249.6145, click: 1.5,   context, expected: { measure: 1, beat: 1.5,   ops: []             }},
      { tick:  114, time:  330.8844, click: 1.667, context, expected: { measure: 1, beat: 1.667, ops: []             }},
      { tick:  172, time:  499.2290, click: 2,     context, expected: { measure: 1, beat: 2,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  258, time:  748.8435, click: 2.5,   context, expected: { measure: 1, beat: 2.5,   ops: []             }},
      { tick:  344, time:  998.4580, click: 3,     context, expected: { measure: 1, beat: 3,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  430, time: 1248.0726, click: 3.5,   context, expected: { measure: 1, beat: 3.5,   ops: []             }},
      { tick:  516, time: 1497.6871, click: 4,     context, expected: { measure: 1, beat: 4,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  602, time: 1747.3016, click: 4.5,   context, expected: { measure: 1, beat: 4.5,   ops: []             }},
      { tick:  689, time: 1999.8186, click: 5,     context, expected: { measure: 2, beat: 1,     ops: [ {opcode:OPCODES.TEMPO, tempo:80}, { opcode:OPCODES.PLAY, sample:'tick' } ] }},
      { tick:  775, time: 2249.4331, click: 5.5,   context, expected: { measure: 2, beat: 1.5,   ops: []             }},
      { tick:  861, time: 2499.0476, click: 6,     context, expected: { measure: 2, beat: 2,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  947, time: 2748.6621, click: 6.5,   context, expected: { measure: 2, beat: 2.5,   ops: []             }},
      { tick: 1033, time: 2998.2766, click: 7,     context, expected: { measure: 2, beat: 3,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1119, time: 3247.8912, click: 7.5,   context, expected: { measure: 2, beat: 3.5,   ops: []             }},
      { tick: 1205, time: 3497.5057, click: 8,     context, expected: { measure: 2, beat: 4,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1291, time: 3747.1202, click: 8.5,   context, expected: { measure: 2, beat: 4.5,   ops: []             }},
      { tick: 1378, time: 3999.6372, click: 9,     context, expected: { measure: 3, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
    ]

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [
        { at: { measure: 2,   beat: 1   }, op: OPCODES.TEMPO, tempo: 80 },
      ],

      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    })

    run(vm, 120, { beats: 4, divisions: 4 }, tests)
  })

  it('default -> 3:4 time', function () {
    const context = {
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
    }

    // prettier-ignore
    const tests = [
      { tick:    0, time:    0.0000, click: 1,     context, expected: { measure: 1, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:   57, time:  165.4422, click: 1.333, context, expected: { measure: 1, beat: 1.333, ops: []             }},
      { tick:   86, time:  249.6145, click: 1.5,   context, expected: { measure: 1, beat: 1.5,   ops: []             }},
      { tick:  114, time:  330.8844, click: 1.667, context, expected: { measure: 1, beat: 1.667, ops: []             }},
      { tick:  172, time:  499.2290, click: 2,     context, expected: { measure: 1, beat: 2,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  258, time:  748.8435, click: 2.5,   context, expected: { measure: 1, beat: 2.5,   ops: []             }},
      { tick:  344, time:  998.4580, click: 3,     context, expected: { measure: 1, beat: 3,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  430, time: 1248.0726, click: 3.5,   context, expected: { measure: 1, beat: 3.5,   ops: []             }},
      { tick:  516, time: 1497.6871, click: 4,     context, expected: { measure: 1, beat: 4,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  602, time: 1747.3016, click: 4.5,   context, expected: { measure: 1, beat: 4.5,   ops: []             }},
      { tick:  689, time: 1999.8186, click: 5,     context, expected: { measure: 2, beat: 1,     ops: [ { opcode:OPCODES.TIME_SIGNATURE, timeSignature:{beats:3, divisions:4}}, { opcode:OPCODES.PLAY, sample:'tick' } ] }},
      { tick:  775, time: 2249.4331, click: 5.5,   context, expected: { measure: 2, beat: 1.5,   ops: []             }},
      { tick:  861, time: 2499.0476, click: 6,     context, expected: { measure: 2, beat: 2,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  947, time: 2748.6621, click: 6.5,   context, expected: { measure: 2, beat: 2.5,   ops: []             }},
      { tick: 1033, time: 2998.2766, click: 7,     context, expected: { measure: 2, beat: 3,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1119, time: 3247.8912, click: 7.5,   context, expected: { measure: 2, beat: 3.5,   ops: []             }},
      { tick: 1205, time: 3497.5057, click: 8,     context, expected: { measure: 2, beat: 4,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1291, time: 3747.1202, click: 8.5,   context, expected: { measure: 2, beat: 4.5,   ops: []             }},
      { tick: 1378, time: 3999.6372, click: 9,     context, expected: { measure: 3, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
    ]

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [
        { at: { measure: 2,   beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: { beats:3, divisions:4 } },
      ],

      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    })

    run(vm, 120, { beats: 4, divisions: 4 }, tests)
  })

  it('default -> eighth-doublets', function () {
    const context = {
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
    }

    // prettier-ignore
    const tests = [
      { tick:    0, time:    0.0000, click: 1,     context, expected: { measure: 1, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:   57, time:  165.4422, click: 1.333, context, expected: { measure: 1, beat: 1.333, ops: []             }},
      { tick:   86, time:  249.6145, click: 1.5,   context, expected: { measure: 1, beat: 1.5,   ops: []             }},
      { tick:  114, time:  330.8844, click: 1.667, context, expected: { measure: 1, beat: 1.667, ops: []             }},
      { tick:  172, time:  499.2290, click: 2,     context, expected: { measure: 1, beat: 2,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  258, time:  748.8435, click: 2.5,   context, expected: { measure: 1, beat: 2.5,   ops: []             }},
      { tick:  344, time:  998.4580, click: 3,     context, expected: { measure: 1, beat: 3,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  430, time: 1248.0726, click: 3.5,   context, expected: { measure: 1, beat: 3.5,   ops: []             }},
      { tick:  516, time: 1497.6871, click: 4,     context, expected: { measure: 1, beat: 4,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  602, time: 1747.3016, click: 4.5,   context, expected: { measure: 1, beat: 4.5,   ops: []             }},
      { tick:  689, time: 1999.8186, click: 5,     context, expected: { measure: 2, beat: 1,     ops: [{ opcode:OPCODES.SUBDIVISIONS, subdivisions: SUBDIVISIONS.EIGHTH_DOUBLETS}, { opcode:OPCODES.PLAY,         sample:'tick' } ]}},
      { tick:  775, time: 2249.4331, click: 5.5,   context, expected: { measure: 2, beat: 1.5,   ops: []             }},
      { tick:  861, time: 2499.0476, click: 6,     context, expected: { measure: 2, beat: 2,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  947, time: 2748.6621, click: 6.5,   context, expected: { measure: 2, beat: 2.5,   ops: []             }},
      { tick: 1033, time: 2998.2766, click: 7,     context, expected: { measure: 2, beat: 3,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1119, time: 3247.8912, click: 7.5,   context, expected: { measure: 2, beat: 3.5,   ops: []             }},
      { tick: 1205, time: 3497.5057, click: 8,     context, expected: { measure: 2, beat: 4,     ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 1291, time: 3747.1202, click: 8.5,   context, expected: { measure: 2, beat: 4.5,   ops: []             }},
      { tick: 1378, time: 3999.6372, click: 9,     context, expected: { measure: 3, beat: 1,     ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
    ]

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [
        { at: { measure: 2,   beat: 1   }, op: OPCODES.SUBDIVISIONS, subdivisions: SUBDIVISIONS.EIGHTH_DOUBLETS },
      ],

      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    })

    run(vm, 120, { beats: 4, divisions: 4 }, tests)
  })
})

describe('clicks', function () {
  it('section: clicks array', function () {
    const context = {
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
    }

    // prettier-ignore
    const tests = [
      { tick:    0, time:    0.0000, click: 1,  context, expected: { measure: 1, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:  172, time:  499.2290, click: 2,  context, expected: { measure: 1, beat: 2, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  344, time:  998.4580, click: 3,  context, expected: { measure: 1, beat: 3, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  516, time: 1497.6871, click: 4,  context, expected: { measure: 1, beat: 4, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},

      { tick:  689, time: 1999.8186, click: 5,  context, expected: { measure: 2, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:  861, time: 2499.0476, click: 6,  context, expected: { measure: 2, beat: 2, ops: [{ opcode:OPCODES.PLAY, sample:'skip' }] }},
      { tick: 1033, time: 2998.2766, click: 7,  context, expected: { measure: 2, beat: 3, ops: [{ opcode:OPCODES.PLAY, sample:'skip' }] }},
      { tick: 1205, time: 3497.5057, click: 8,  context, expected: { measure: 2, beat: 4, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},

      { tick: 1378, time: 3999.6372, click: 9,  context, expected: { measure: 3, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick: 1550, time: 4498.8662, click: 10, context, expected: { measure: 3, beat: 2, ops: [{ opcode:OPCODES.PLAY, sample:'skip' }] }},
      { tick: 1722, time: 4998.0952, click: 11, context, expected: { measure: 3, beat: 3, ops: [{ opcode:OPCODES.PLAY, sample:'skip' }] }},
      { tick: 1894, time: 5497.3243, click: 12, context, expected: { measure: 3, beat: 4, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},

      { tick: 2067, time: 5999.4558, click: 13, context, expected: { measure: 4, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick: 2239, time: 6498.6848, click: 14, context, expected: { measure: 4, beat: 2, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 2411, time: 6997.9138, click: 15, context, expected: { measure: 4, beat: 3, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 2583, time: 7497.1429, click: 16, context, expected: { measure: 4, beat: 4, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
    ]

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [
        { at: { measure: 5, beat: 1   }, op: OPCODES.STOP },

        { at: { measure: 2, beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: 2, beat: 4   }, op: OPCODES.TOCK  },
        { at: { measure: 2, beat: '*' }, op: OPCODES.SKIP  },

        { at: { measure: 3, beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: 3, beat: 4   }, op: OPCODES.TOCK  },
        { at: { measure: 3, beat: '*' }, op: OPCODES.SKIP  },
      ],

      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK  },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK  },
      ],
    })

    run(vm, 120, { beats: 4, divisions: 4 }, tests)
  })

  it('section: clicks map', function () {
    const context = {
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
    }

    // prettier-ignore
    const tests = [
      { tick:    0, time:    0.0000, click: 1,  context, expected: { measure: 1, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'tick'   }] }},
      { tick:  172, time:  499.2290, click: 2,  context, expected: { measure: 1, beat: 2, ops: [{ opcode:OPCODES.PLAY, sample:'tock'   }] }},
      { tick:  344, time:  998.4580, click: 3,  context, expected: { measure: 1, beat: 3, ops: [{ opcode:OPCODES.PLAY, sample:'tock'   }] }},
      { tick:  516, time: 1497.6871, click: 4,  context, expected: { measure: 1, beat: 4, ops: [{ opcode:OPCODES.PLAY, sample:'tock'   }] }},

      { tick:  689, time: 1999.8186, click: 5,  context, expected: { measure: 2, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'sticks' }] }},
      { tick:  861, time: 2499.0476, click: 6,  context, expected: { measure: 2, beat: 2, ops: [{ opcode:OPCODES.PLAY, sample:'skip'   }] }},
      { tick: 1033, time: 2998.2766, click: 7,  context, expected: { measure: 2, beat: 3, ops: [{ opcode:OPCODES.PLAY, sample:'skip'   }] }},
      { tick: 1205, time: 3497.5057, click: 8,  context, expected: { measure: 2, beat: 4, ops: [{ opcode:OPCODES.PLAY, sample:'ding'   }] }},

      { tick: 1378, time: 3999.6372, click: 9,  context, expected: { measure: 3, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'sticks' }] }},
      { tick: 1550, time: 4498.8662, click: 10, context, expected: { measure: 3, beat: 2, ops: [{ opcode:OPCODES.PLAY, sample:'skip'   }] }},
      { tick: 1722, time: 4998.0952, click: 11, context, expected: { measure: 3, beat: 3, ops: [{ opcode:OPCODES.PLAY, sample:'skip'   }] }},
      { tick: 1894, time: 5497.3243, click: 12, context, expected: { measure: 3, beat: 4, ops: [{ opcode:OPCODES.PLAY, sample:'ding'   }] }},

      { tick: 2067, time: 5999.4558, click: 13, context, expected: { measure: 4, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'tick'   }] }},
      { tick: 2239, time: 6498.6848, click: 14, context, expected: { measure: 4, beat: 2, ops: [{ opcode:OPCODES.PLAY, sample:'tock'   }] }},
      { tick: 2411, time: 6997.9138, click: 15, context, expected: { measure: 4, beat: 3, ops: [{ opcode:OPCODES.PLAY, sample:'tock'   }] }},
      { tick: 2583, time: 7497.1429, click: 16, context, expected: { measure: 4, beat: 4, ops: [{ opcode:OPCODES.PLAY, sample:'tock'   }] }},
    ]

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [
        { at: { measure: 5, beat: 1   }, op: OPCODES.STOP },

        { at: { measure: 2, beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: 2, beat: 4   }, op: OPCODES.DING   },
        { at: { measure: 2, beat: '*' }, op: OPCODES.SKIP   },

        { at: { measure: 3, beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: 3, beat: 4   }, op: OPCODES.DING   },
        { at: { measure: 3, beat: '*' }, op: OPCODES.SKIP   },
      ],

      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },        
      ],
    })

    run(vm, 120, { beats: 4, divisions: 4 }, tests)
  })
})

describe('measure ranges', function () {
  it('section: clicks array', function () {
    const context = {
      subdivisions: SUBDIVISIONS.QUARTER_NOTES,
    }

    // prettier-ignore
    const tests = [
      { tick:    0, time:    0.0000,  click: 1,  context, expected: { measure: 1, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:  172, time:  499.2290,  click: 2,  context, expected: { measure: 1, beat: 2, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  344, time:  998.4580,  click: 3,  context, expected: { measure: 1, beat: 3, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick:  516, time: 1497.6871,  click: 4,  context, expected: { measure: 1, beat: 4, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},

      { tick:  689, time: 1999.8186,  click: 5,  context, expected: { measure: 2, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick:  861, time: 2499.0476,  click: 6,  context, expected: { measure: 2, beat: 2, ops: [{ opcode:OPCODES.PLAY, sample:'skip' }] }},
      { tick: 1033, time: 2998.2766,  click: 7,  context, expected: { measure: 2, beat: 3, ops: [{ opcode:OPCODES.PLAY, sample:'skip' }] }},
      { tick: 1205, time: 3497.5057,  click: 8,  context, expected: { measure: 2, beat: 4, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},

      { tick: 1378, time: 3999.6372,  click: 9,  context, expected: { measure: 3, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick: 1550, time: 4498.8662,  click: 10, context, expected: { measure: 3, beat: 2, ops: [{ opcode:OPCODES.PLAY, sample:'skip' }] }},
      { tick: 1722, time: 4998.0952,  click: 11, context, expected: { measure: 3, beat: 3, ops: [{ opcode:OPCODES.PLAY, sample:'skip' }] }},
      { tick: 1894, time: 5497.3243,  click: 12, context, expected: { measure: 3, beat: 4, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},

      { tick: 2067, time: 5999.4558,  click: 13, context, expected: { measure: 4, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick: 2239, time: 6498.6848,  click: 14, context, expected: { measure: 4, beat: 2, ops: [{ opcode:OPCODES.PLAY, sample:'skip' }] }},
      { tick: 2411, time: 6997.9138,  click: 15, context, expected: { measure: 4, beat: 3, ops: [{ opcode:OPCODES.PLAY, sample:'skip' }] }},
      { tick: 2583, time: 7497.1429,  click: 16, context, expected: { measure: 4, beat: 4, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},

      { tick: 2756, time: 7999.2744,  click: 17, context, expected: { measure: 5, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick: 2928, time: 8498.5034,  click: 18, context, expected: { measure: 5, beat: 2, ops: [{ opcode:OPCODES.PLAY, sample:'skip' }] }},
      { tick: 3100, time: 8997.7324,  click: 19, context, expected: { measure: 5, beat: 3, ops: [{ opcode:OPCODES.PLAY, sample:'skip' }] }},
      { tick: 3273, time: 9499.8639,  click: 20, context, expected: { measure: 5, beat: 4, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},

      { tick: 3445, time: 9999.0930,  click: 21, context, expected: { measure: 6, beat: 1, ops: [{ opcode:OPCODES.PLAY, sample:'tick' }] }},
      { tick: 3617, time: 10498.3220, click: 22, context, expected: { measure: 6, beat: 2, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 3789, time: 10997.5510, click: 23, context, expected: { measure: 6, beat: 3, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
      { tick: 3962, time: 11499.6825, click: 24, context, expected: { measure: 6, beat: 4, ops: [{ opcode:OPCODES.PLAY, sample:'tock' }] }},
    ]

    // prettier-ignore
    const vm = new VM(FS, BUFFERSIZE, {
      script: [
        { at: { measure: [2, 5], beat: 1   }, op: OPCODES.TICK },
        { at: { measure: [2, 5], beat: 4   }, op: OPCODES.TOCK },
        { at: { measure: [2, 5], beat: '*' }, op: OPCODES.SKIP },

        { at: { measure: 7, beat: 1 }, op: OPCODES.STOP },
      ],

      default: [
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    })

    run(vm, 120, { beats: 4, divisions: 4 }, tests)
  })
})

function run(vm, bpm, timeSignature, tests) {
  let tick = 0
  for (const test of tests) {
    const subdivisions = test.context.subdivisions

    while (tick < test.tick) {
      vm.tick(bpm, timeSignature, subdivisions)
      tick++
    }

    const { time, click } = vm.tick(bpm, timeSignature, subdivisions)
    const { measure, beat } = vm.click(click, timeSignature, subdivisions)
    const ops = vm.exec({ measure, beat }, timeSignature, test.context)

    tick++

    expect(time * 1000).to.be.approximately(test.time, 0.0001, 'time')
    expect(click).to.equal(test.click, 'click')
    expect({ measure, beat, ops }).to.deep.equal(test.expected, '{measure, beat, ops}')
  }
}

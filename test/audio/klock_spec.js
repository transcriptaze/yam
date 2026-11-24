import { describe, it } from 'mocha'
import { expect } from 'chai'
import * as compiler from '../../html/javascript/audio/vm/compiler.js'
import * as linker from '../../html/javascript/audio/vm/linker.js'
import { OPCODES, SUBDIVISIONS } from '../../html/javascript/audio/vm/constants.js'

describe('legacy tracks', function () {
  it('Jukskei', function () {
    const track = {
      UUID: '5304dd6e-32ac-4e53-8a3b-7f246cb77820',
      version: 0,
      title: 'Jukskei',
      tempo: 160,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          role: 'count-in',
          delay: '500ms',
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
        {
          name: 'Intro',
          role: 'intro',
          subsections: [
            {
              measures: 8,
            },
          ],
        },
        {
          name: 'Verse 1',
          role: 'verse',
          subsections: [
            {
              name: 'lead-in',
              measures: 8,
            },
            {
              name: 'verse',
              measures: 16,
            },
          ],
        },
        {
          name: 'Chorus 1',
          role: 'chorus',
          subsections: [
            {
              measures: 8,
            },
          ],
        },
        {
          name: 'Verse 2',
          role: 'verse',
          subsections: [
            {
              name: 'lead-in',
              measures: 8,
            },
            {
              name: 'verse',
              measures: 16,
            },
          ],
        },
        {
          name: 'Chorus 2',
          role: 'chorus',
          subsections: [
            {
              measures: 8,
            },
          ],
        },
        {
          name: '(fermata)',
          role: 'fermata',
          dings: [],
          subsections: [
            {
              measures: 1,
              timeSignature: '5:4',
              clicks: {
                1: 'sticks',
                2: 'sticks',
                3: 'sticks',
                4: 'sticks',
                5: 'tack',
              },
              colour: 'red',
            },
          ],
          timeSignature: '5:4',
        },
        {
          name: 'Mid-Eight',
          role: 'mid-eight',
          subsections: [
            {
              measures: 8,
              timeSignature: '4:4',
            },
            {
              measures: 8,
            },
          ],
          timeSignature: '4:4',
        },
        {
          name: 'Bridge',
          role: 'bridge',
          subsections: [
            {
              measures: 12,
            },
            {
              measures: 12,
            },
          ],
        },
        {
          name: 'Chorus X',
          role: 'chorus',
          subsections: [
            {
              measures: 8,
            },
          ],
        },
        {
          name: 'Last Verse',
          role: 'verse',
          subsections: [
            {
              name: 'lead-in',
              measures: 8,
            },
            {
              name: 'verse',
              measures: 16,
            },
          ],
        },
        {
          name: 'Last Chorus',
          role: 'chorus',
          subsections: [
            {
              measures: 8,
            },
            {
              measures: 8,
            },
          ],
        },
        {
          name: 'Outro',
          role: 'outro',
          subsections: [
            {
              measures: 2,
            },
            {
              measures: 1,
              tempo: 80,
              pulse: 'eighth-doublet',
              clicks: {
                1: 'tick',
                2: 'sticks',
                3: 'sticks',
                4: 'sticks',
                4.5: 'tack',
              },
            },
            {
              measures: 2,
              tempo: 160,
              pulse: 'quarter',
              clicks: {
                1: 'sticks',
                2: 'sticks',
                3: 'sticks',
                4: 'sticks',
              },
            },
          ],
        },
      ],
      tags: [],
      metronome: {
        BPM: 161,
        loop: false,
        ding: false,
      },
    }

    // prettier-ignore
    const expected = {
      UUID: '5304dd6e-32ac-4e53-8a3b-7f246cb77820',
      tempo: 160,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        // ... count-in
        { at: { measure: 1,   beat: 1 }, op: OPCODES.STICKS },
        { at: { measure: 1,   beat: 3 }, op: OPCODES.STICKS },
        { at: { measure: 1,   beat: '*' }, op: OPCODES.SKIP },

        { at: { measure: 2,   beat: 1 }, op: OPCODES.STICKS },
        { at: { measure: 2,   beat: 2 }, op: OPCODES.STICKS },
        { at: { measure: 2,   beat: 3 }, op: OPCODES.STICKS },
        { at: { measure: 2,   beat: 4 }, op: OPCODES.STICKS },
        { at: { measure: 2,   beat: '*' }, op: OPCODES.SKIP },

        // ... fermata
        { at: { measure: 75,  beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: {beats:5, divisions:4} },
        { at: { measure: 75,  beat: 1   }, op: OPCODES.PADS,           pads: { 1:'block', 2:'block', 3:'block', 4:'block', 5:'block' }},
        { at: { measure: 75,  beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: 75,  beat: 2   }, op: OPCODES.STICKS },
        { at: { measure: 75,  beat: 3   }, op: OPCODES.STICKS },
        { at: { measure: 75,  beat: 4   }, op: OPCODES.STICKS },
        { at: { measure: 75,  beat: 5   }, op: OPCODES.TACK   },
        { at: { measure: 75,  beat: '*' }, op: OPCODES.SKIP   },

        { at: { measure: 76,  beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: {beats:4, divisions:4} },
        { at: { measure: 76,  beat: 1   }, op: OPCODES.PADS,           pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},

        // ... outro
        { at: { measure: 166,  beat: 1   }, op: OPCODES.TEMPO, tempo: 80 },
        { at: { measure: 166,  beat: 1   }, op: OPCODES.SUBDIVISIONS, subdivisions: SUBDIVISIONS.EIGHTH_DOUBLETS },
        { at: { measure: 166,  beat: 1   }, op: OPCODES.PADS,         pads: { 1:'block', 1.5:'diamond', 2:'block', 2.5:'diamond', 3:'block', 3.5:'diamond', 4:'block', 4.5:'diamond' }},
        { at: { measure: 166,  beat: 1   }, op: OPCODES.TICK },
        { at: { measure: 166,  beat: 2   }, op: OPCODES.STICKS },
        { at: { measure: 166,  beat: 3   }, op: OPCODES.STICKS },
        { at: { measure: 166,  beat: 4   }, op: OPCODES.STICKS },
        { at: { measure: 166,  beat: 4.5 }, op: OPCODES.TACK },
        { at: { measure: 166,  beat: '*' }, op: OPCODES.SKIP },

        { at: { measure: 167,  beat: 1   }, op: OPCODES.TEMPO, tempo: 160 },
        { at: { measure: 167,  beat: 1   }, op: OPCODES.SUBDIVISIONS, subdivisions: SUBDIVISIONS.QUARTER_NOTES },
        { at: { measure: 167,  beat: 1   }, op: OPCODES.PADS,         pads: { 1:'block', 2:'block', 3:'block', 4:'block' }},
        { at: { measure: 167,  beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: 167,  beat: 2   }, op: OPCODES.STICKS },
        { at: { measure: 167,  beat: 3   }, op: OPCODES.STICKS },
        { at: { measure: 167,  beat: 4   }, op: OPCODES.STICKS },
        { at: { measure: 167,  beat: '*' }, op: OPCODES.SKIP },

        { at: { measure: 168,  beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: 168,  beat: 2   }, op: OPCODES.STICKS },
        { at: { measure: 168,  beat: 3   }, op: OPCODES.STICKS },
        { at: { measure: 168,  beat: 4   }, op: OPCODES.STICKS },
        { at: { measure: 168,  beat: '*' }, op: OPCODES.SKIP },

        // ... rest
        { at: { measure: 169, beat: 1   }, op: OPCODES.STOP },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })

  it('Kierboom', function () {
    const track = {
      UUID: 'd76f150d-8461-4fd9-a934-da7bf2699132',
      version: 0,
      title: 'Kierboom',
      tempo: 123,
      timeSignature: '6:8',
      pulse: 'dotted-quarter',
      sections: [
        {
          role: 'count-in',
          delay: '500ms',
          measures: 2,
          subsections: [
            {
              measures: 2,
            },
          ],
        },
        {
          role: 'intro',
          measures: 8,
          subsections: [
            {
              measures: 8,
            },
          ],
        },
        {
          name: 'Verse 1',
          role: 'verse',
          subsections: [
            {
              measures: 8,
            },
            {
              measures: 16,
            },
          ],
        },
        {
          name: 'Verse 2',
          role: 'verse',
          measures: 12,
          dings: [12.1],
          subsections: [
            {
              measures: 12,
            },
          ],
        },
        {
          name: 'Bridge 1A',
          role: 'bridge',
          measures: 12,
          dings: [1.3],
          subsections: [
            {
              measures: 12,
            },
          ],
        },
        {
          name: 'Bridge 1B',
          role: 'bridge',
          measures: 16,
          subsections: [
            {
              measures: 16,
            },
          ],
        },
        {
          name: 'Solo (main)',
          role: 'other',
          measures: 24,
          subsections: [
            {
              measures: 24,
            },
          ],
        },
        {
          name: 'Solo (variation)',
          role: 'other',
          measures: 8,
          subsections: [
            {
              measures: 8,
            },
          ],
        },
        {
          name: 'Verse 3',
          role: 'verse',
          measures: 24,
          subsections: [
            {
              measures: 24,
            },
          ],
        },
        {
          name: 'Verse 4',
          role: 'verse',
          measures: 12,
          dings: [12.1],
          subsections: [
            {
              measures: 12,
            },
          ],
        },
        {
          name: 'Bridge 2A',
          role: 'bridge',
          measures: 12,
          dings: [1.3],
          subsections: [
            {
              measures: 12,
            },
          ],
        },
        {
          name: 'Bridge 2B',
          role: 'bridge',
          measures: 16,
          subsections: [
            {
              measures: 16,
            },
          ],
        },
        {
          name: 'Dramatic Pause',
          role: 'anacrusis',
          measures: 1,
          timeSignature: '3:8',
          subsections: [
            {
              measures: 1,
              timeSignature: '3:8',
            },
          ],
        },
        {
          name: 'Outro',
          role: 'outro',
          measures: 20,
          timeSignature: '6:8',
          subsections: [
            {
              measures: 11,
              timeSignature: '6:8',
            },
          ],
        },
      ],
      tags: [],
      metronome: {
        BPM: 113,
        loop: false,
        ding: true,
      },
    }

    // prettier-ignore
    const expected = {
      UUID: 'd76f150d-8461-4fd9-a934-da7bf2699132',
      tempo: 123,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'diamond', 3:'diamond', 4:'block', 5:'diamond', 6:'diamond' },
      script: [
        // ... count-in
        { at: { measure: 1, beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: 1, beat: 4   }, op: OPCODES.STICKS },
        { at: { measure: 1, beat: '*' }, op: OPCODES.SKIP },

        { at: { measure: 2, beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: 2, beat: 4   }, op: OPCODES.STICKS },
        { at: { measure: 2, beat: '*' }, op: OPCODES.SKIP },

        // ... dings
        { at: { measure: 46,  beat: 1 }, op: OPCODES.DING },
        { at: { measure: 47,  beat: 3 }, op: OPCODES.DING },
        { at: { measure: 142, beat: 1 }, op: OPCODES.DING },
        { at: { measure: 143, beat: 3 }, op: OPCODES.DING },

        // ... dramatic pause
        { at: { measure: 171, beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: { beats:3, divisions: 8 } },
        { at: { measure: 171, beat: 1   }, op: OPCODES.PADS,           pads: { 1:'block', 2:'diamond', 3:'diamond' } },
        { at: { measure: 171, beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: 171, beat: '*' }, op: OPCODES.SKIP },

        { at: { measure: 172, beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: { beats:6, divisions: 8 } },
        { at: { measure: 172, beat: 1   }, op: OPCODES.PADS,           pads:          { 1:'block', 2:'diamond', 3:'diamond', 4:'block', 5:'diamond', 6:'diamond' }},

        // ... rest
        { at: { measure: 183, beat: 1   }, op: OPCODES.STOP },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: 4   }, op: OPCODES.TOCK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.SKIP },
      ],
    }

    const script = compiler.compile(track)

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })

  it('Greensleeves', function () {
    const track = {
      UUID: 'f9534f96-0893-4d7a-ac2a-bbd774734d1b',
      version: 0,
      title: 'Greensleeves',
      tempo: 69,
      timeSignature: '3:4',
      pulse: 'eighth-doublet',
      sections: [
        {
          role: 'anacrusis',
          measures: 1,
          clicks: [3, 3.5],
          subsections: [
            {
              measures: 1,
            },
          ],
        },
        {
          name: 'Verse 1',
          role: 'verse',
          measures: 8,
          subsections: [
            {
              measures: 8,
            },
          ],
        },
        {
          name: 'Verse 2',
          role: 'verse',
          measures: 8,
          subsections: [
            {
              measures: 8,
            },
          ],
        },
        {
          name: 'Chorus 1',
          role: 'chorus',
          measures: 8,
          subsections: [
            {
              measures: 8,
            },
          ],
        },
        {
          name: 'Chorus 2',
          role: 'chorus',
          measures: 8,
          subsections: [
            {
              measures: 8,
            },
          ],
        },
      ],
      tags: [],
      metronome: {
        BPM: 55,
        loop: true,
        loops: 3,
        ding: false,
      },
    }

    // prettier-ignore
    const expected = {
      UUID: 'f9534f96-0893-4d7a-ac2a-bbd774734d1b',
      tempo: 69,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 1.5:'diamond', 2:'block', 2.5:'diamond', 3:'block', 3.5:'diamond' },
      script: [
        // ... pickup
        { at: { measure: 1, beat: 3   }, op: OPCODES.TOCK },
        { at: { measure: 1, beat: 3.5 }, op: OPCODES.TOCK },
        { at: { measure: 1, beat: '*' }, op: OPCODES.STICKS },

        // ... rest
        { at: { measure: 34,  beat: 1   }, op: OPCODES.STOP },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })

  it('Floating', function () {
    const track = {
      UUID: '4bdbf20a-744c-43f2-b54c-bd05f785a61c',
      version: 0,
      title: 'Floating',
      tempo: 96,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          role: 'count-in',
          delay: '500ms',
          subsections: [
            {
              measures: 1,
              clicks: [1, 2, 3, 4],
            },
          ],
        },
        {
          name: 'Intro',
          role: 'intro',
          measures: 2,
          subsections: [
            {
              measures: 2,
            },
          ],
        },
        {
          name: 'Verse 1A',
          role: 'verse',
          measures: 8,
          subsections: [
            {
              measures: 8,
            },
          ],
        },
        {
          role: 'anacrusis',
          measures: 1,
          clicks: [3, 4],
          subsections: [
            {
              measures: 1,
            },
          ],
        },
        {
          name: 'Verse 1B',
          role: 'verse',
          measures: 10,
          subsections: [
            {
              measures: 10,
            },
          ],
        },
        {
          name: 'Verse 1C',
          role: 'verse',
          measures: 6,
          subsections: [
            {
              measures: 6,
            },
          ],
        },
        {
          name: 'Verse 2A',
          role: 'verse',
          measures: 8,
          subsections: [
            {
              measures: 8,
            },
          ],
        },
        {
          role: 'anacrusis',
          measures: 1,
          clicks: [3, 4],
          subsections: [
            {
              measures: 1,
            },
          ],
        },
        {
          name: 'Verse 2B',
          role: 'verse',
          measures: 10,
          subsections: [
            {
              measures: 10,
            },
          ],
        },
        {
          name: 'Verse 2C',
          role: 'verse',
          measures: 6,
          subsections: [
            {
              measures: 6,
            },
          ],
        },
        {
          name: 'Outro',
          role: 'outro',
          measures: 2,
          subsections: [
            {
              measures: 2,
            },
          ],
        },
      ],
      tags: ['ok', 'drop D'],
      metronome: {
        BPM: 96,
        loop: false,
        loops: 2,
        ding: false,
      },
    }

    // prettier-ignore
    const expected = {
      UUID: '4bdbf20a-744c-43f2-b54c-bd05f785a61c',
      tempo: 96,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: { 1:'block', 2:'block', 3:'block', 4:'block' },
      script: [
        // ... count-in
        { at: { measure: 1, beat: 1   }, op: OPCODES.STICKS },
        { at: { measure: 1, beat: 2   }, op: OPCODES.STICKS },
        { at: { measure: 1, beat: 3   }, op: OPCODES.STICKS },
        { at: { measure: 1, beat: 4   }, op: OPCODES.STICKS },
        { at: { measure: 1, beat: '*' }, op: OPCODES.SKIP },

        // ... markers
        { at: { measure: 12, beat: 3   }, op: OPCODES.TOCK },
        { at: { measure: 12, beat: 4   }, op: OPCODES.TOCK },
        { at: { measure: 12, beat: '*' }, op: OPCODES.STICKS },

        { at: { measure: 37, beat: 3   }, op: OPCODES.TOCK },
        { at: { measure: 37, beat: 4   }, op: OPCODES.TOCK },
        { at: { measure: 37, beat: '*' }, op: OPCODES.STICKS },

        // ... rest
        { at: { measure: 56,  beat: 1   }, op: OPCODES.STOP },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })

  it('Baby Elephant Walk', function () {
    const track = {
      UUID: '4b6d4905-e18b-4568-b48d-367c79674381',
      version: 0,
      title: 'Baby Elephant Walk',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'eighth-doublet',
      sections: [
        {
          role: 'anacrusis',
          clicks: [4.5],
        },
        {
          role: 'intro',
          name: 'Intro',
          measures: 4,
        },
        {
          role: 'verse',
          name: 'Verse 1',
          subsections: [
            {
              measures: 4,
            },
            {
              measures: 12,
            },
          ],
        },
        {
          role: 'verse',
          name: 'Verse 2',
          subsections: [
            {
              measures: 4,
            },
            {
              measures: 12,
            },
          ],
        },
        {
          role: 'bridge',
          name: 'Bridge 1',
          subsections: [
            {
              measures: 3,
              timeSignature: '4:4',
            },
            {
              measures: 1,
              timeSignature: '5:4',
            },
            {
              measures: 4,
              timeSignature: '4:4',
            },
          ],
        },
        {
          role: 'bridge',
          name: 'Bridge 2',
          subsections: [
            {
              measures: 3,
              timeSignature: '4:4',
            },
            {
              measures: 1,
              timeSignature: '5:4',
            },
            {
              measures: 4,
              timeSignature: '4:4',
            },
          ],
        },
        {
          role: 'verse',
          name: 'Verse 3',
          subsections: [
            {
              measures: 4,
            },
            {
              measures: 12,
            },
          ],
        },
        {
          name: 'Outro',
          role: 'outro',
          measures: 2,
        },
      ],
      tags: [],
      metronome: {
        BPM: 66,
        loop: false,
        ding: false,
      },
    }

    // prettier-ignore
    const expected = {
      UUID: '4b6d4905-e18b-4568-b48d-367c79674381',
      tempo: 120,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads: {1:'block', 1.5:'diamond', 2:'block', 2.5:'diamond', 3:'block', 3.5:'diamond', 4:'block', 4.5:'diamond'},
      script: [
        // ... pickup
        { at: { measure: 1, beat: 4.5   }, op: OPCODES.TOCK },
        { at: { measure: 1, beat: '*' }, op: OPCODES.STICKS },

        // ... FIXME - entirely redundant
        { at: { measure: [41,41], beat: 1   }, op: OPCODES.TICK },
        { at: { measure: [41,41], beat: '*' }, op: OPCODES.TOCK },
        { at: { measure: [42,48], beat: 1   }, op: OPCODES.TICK },
        { at: { measure: [42,48], beat: '*' }, op: OPCODES.TOCK },

        { at: { measure: [49,49], beat: 1   }, op: OPCODES.TICK },
        { at: { measure: [49,49], beat: '*' }, op: OPCODES.TOCK },
        { at: { measure: '50+',   beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '50+',   beat: '*' }, op: OPCODES.TOCK },

        // ... rest
        { at: { measure: 72,  beat: 1   }, op: OPCODES.STOP },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    linker.link(script)

    console.log(script.script)

    expect(script).to.deep.equal(expected)
  })

  it('pads - sections', function () {
    const track = {
      UUID: '16fbecb9-3231-4a77-bfed-1b1b0b961b23',
      version: 0,
      title: 'pads - sections',
      tempo: 120,
      timeSignature: '4:4',
      pulse: 'quarter',
      sections: [
        {
          name: '3/4 time',
          role: 'other',
          measures: 4,
          timeSignature: '3:4',
          subsections: [
            {
              measures: 4,
              timeSignature: '3:4',
            },
          ],
        },
        {
          name: '4/4',
          role: 'other',
          measures: 4,
          pulse: 'eighth-doublet',
          timeSignature: '4:4',
          subsections: [
            {
              measures: 4,
              timeSignature: '4:4',
              pulse: 'eighth-doublet',
            },
          ],
        },
        {
          name: '5/4',
          role: 'other',
          measures: 4,
          pulse: 'quarter',
          timeSignature: '5:4',
          subsections: [
            {
              measures: 4,
              timeSignature: '5:4',
              pulse: 'quarter',
            },
          ],
        },
        {
          name: '6/8, dotted-quarters',
          role: 'other',
          measures: 4,
          pulse: 'dotted-quarter',
          timeSignature: '6:8',
          subsections: [
            {
              measures: 4,
              timeSignature: '6:8',
              pulse: 'dotted-quarter',
            },
          ],
        },
      ],
      tags: [],
      metronome: {
        BPM: 120,
        loop: false,
        ding: false,
      },
    }

    // prettier-ignore
    const expected = {
      UUID: '16fbecb9-3231-4a77-bfed-1b1b0b961b23',
      tempo: 120,
      delay: 0,
      loops: Number.POSITIVE_INFINITY,
      pads:  { '1': 'block', '2': 'block', '3': 'block', '4': 'block' },
      script: [
        // 3:4
        { at: { measure: 1,     beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: { beats:3, divisions:4 }},
        { at: { measure: 1,     beat: 1   }, op: OPCODES.PADS,           pads:  { '1':'block', '2':'block', '3':'block' }},
        { at: { measure: [1,4], beat: 1   }, op: OPCODES.TICK },
        { at: { measure: [1,4], beat: '*' }, op: OPCODES.TOCK },

        // 4:4
        { at: { measure: 5,     beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: { beats:4, divisions:4 }},
        { at: { measure: 5,     beat: 1   }, op: OPCODES.SUBDIVISIONS,   subdivisions:  'eighth-doublet' },
        { at: { measure: 5,     beat: 1   }, op: OPCODES.PADS,           pads: { '1':'block', '2':'block', '3':'block', '4':'block', '1.5':'diamond', '2.5':'diamond', '3.5':'diamond', '4.5':'diamond' }},
        { at: { measure: [5,8], beat: 1   }, op: OPCODES.TICK },
        { at: { measure: [5,8], beat: '*' }, op: OPCODES.TOCK },

        // 5:4
        { at: { measure: 9,      beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: { beats:5, divisions:4 }},
        { at: { measure: 9,      beat: 1   }, op: OPCODES.SUBDIVISIONS,   subdivisions:  'quarter' },
        { at: { measure: 9,      beat: 1   }, op: OPCODES.PADS,           pads:  { '1': 'block', '2': 'block', '3': 'block', '4':'block', '5':'block' }},
        { at: { measure: [9,12], beat: 1   }, op: OPCODES.TICK },
        { at: { measure: [9,12], beat: '*' }, op: OPCODES.TOCK },

        // 6:8
        { at: { measure: 13,    beat: 1   }, op: OPCODES.TIME_SIGNATURE, timeSignature: { beats:6, divisions:8 }},
        { at: { measure: 13,    beat: 1   }, op: OPCODES.SUBDIVISIONS,   subdivisions:  'dotted-quarter' },
        { at: { measure: 13,    beat: 1   }, op: OPCODES.PADS,           pads:  { '1':'block', '2':'diamond', '3':'diamond', '4':'block', '5':'diamond', '6':'diamond' }},
        { at: { measure: '13+', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '13+', beat: 4   }, op: OPCODES.TOCK },
        { at: { measure: '13+', beat: '*' }, op: OPCODES.SKIP },

        // ... rest
        { at: { measure: 17,  beat: 1   }, op: OPCODES.PADS, pads:  { '1':'block', '2':'block', '3':'block', '4':'block' }},
        { at: { measure: 17,  beat: 1   }, op: OPCODES.STOP },
        { at: { measure: '*', beat: 1   }, op: OPCODES.TICK },
        { at: { measure: '*', beat: '*' }, op: OPCODES.TOCK },
      ],
    }

    const script = compiler.compile(track)

    linker.link(script)

    expect(script).to.deep.equal(expected)
  })
})

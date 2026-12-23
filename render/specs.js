// Facade descriptions for each tower, read off the company's artwork. Faces run left to right as seen from outside.
const tan = '#b39468', terra = '#a65f42', cream = '#ddd0b2', white = '#ebe8e0', olive = '#918f5c', grey = '#94989b', sage = '#98a68f', amber = '#bd8a48', yellow = '#d0b36c', red = '#a04c3a', blue = '#93a4b1', brown = '#5f3a26';
export const SPECS = {
  rose: {
    w: 20, d: 17, N: 9, white, green: .35, shut: .05,
    faces: {
      f: [{ w: 2.7, t: 'wall', c: tan, out: .25, top: 1.8 }, { w: 4.6, t: 'win', n: 1, ww: 1.5, c: white }, { w: 1.5, t: 'small', c: white }, { w: 1.9, t: 'rec', c: terra, rail: 'solid', rc: terra }, { w: 1.9, t: 'rec', c: terra, rail: 'solid', rc: terra }, { w: 4.6, t: 'wall', c: f => [3, 4, 5].includes(f) ? terra : tan, out: .25, top: 1.8 }, { w: 2.6, t: 'balc', c: tan, o: 1.2 }],
      l: [{ w: 1.8, t: 'balc', c: terra, o: .9 }, { w: 2.2, t: 'small', c: tan, out: .15 }, { w: 6.6, t: 'win', n: 2, ww: 1.4, c: white }, { w: 2.8, t: 'balc', c: white, c2: brown, o: 1.2, rail: 'bars' }],
      r: [{ w: 2.6, t: 'balc', c: tan, o: 1.2 }, { w: 6, t: 'win', n: 2, c: white }, { w: 2.4, t: 'small', c: tan }, { w: 2.4, t: 'win', c: terra }, { w: 3, t: 'win', c: white }]
    },
    roof: { perg: [-10.6, 9.4, 2.5, 9.2, 2.4], sx: 3 }
  },
  famous: {
    w: 15, d: 25, N: 10, white, green: .3, shut: .5,
    faces: {
      f: [{ w: 3.4, t: 'balc', c: f => f > 4 || f < 2 ? olive : white, o: 1.7, can: .35, rail: 'bars' }, { w: 8, t: 'win', ww: 1.5, wh: .5, hood: .25, c: f => f >= 2 && f <= 4 ? terra : '#cfae78', out: .5, top: 1.2 }, { w: 3.4, t: 'balc', c: f => f > 4 || f < 2 ? olive : white, o: 1.7, can: .35, rail: 'bars' }],
      l: [{ w: 2.4, t: 'win', c: f => f >= 2 && f <= 3 ? terra : white }, { w: 3.2, t: 'win', c: white }, { w: 2.4, t: 'rec', c: grey }, { w: 3.4, t: 'win', c: grey }, { w: 4.2, t: 'win', n: 1, c: white }, { w: 2, t: 'small', c: white }, { w: 3.6, t: 'win', c: grey, out: .2 }, { w: 2.8, t: 'win', c: f => f > 4 || f < 2 ? olive : white }],
    },
    roof: { perg: [-8.6, 8.6, 5.6, 13.6, 2.6], sx: -1, sz: -4 }
  },
  apon: {
    w: 24, d: 22, N: 11, white, green: .4, shut: .1,
    faces: {
      f: [{ w: 2.6, t: 'balc', c: cream, o: 1.15, rail: 'glass' }, { w: 5.4, t: 'wall', c: 'brick#a05a42', out: .35, top: 2.6, bo: .1 }, { w: 2.5, t: 'balc', c: cream, o: .95, rail: 'glass' }, { w: 1.2, t: 'slit', ww: .7, c: terra }, { w: 2.5, t: 'balc', c: cream, o: .95, rail: 'glass' }, { w: 5.4, t: 'wall', c: 'brick#a05a42', out: .35, top: 2.6, bo: .1 }, { w: 2.6, t: 'balc', c: cream, o: 1.15, rail: 'glass' }],
      l: [{ w: 3.4, t: 'win', c: grey }, { w: 3, t: 'win', c: '#8d8b6c' }, { w: 4, t: 'win', c: white }, { w: 2, t: 'small', c: white }, { w: 4, t: 'win', n: 2, ww: .9, c: '#7d6b4c' }, { w: 3.4, t: 'win', n: 2, ww: .9, c: '#7d6b4c' }]
    },
    roof: { sx: 0, roofTrees: 1 },
    second: { x: -27, z: -17, w: 17, d: 15, N: 10, faces: { f: [{ w: 2.6, t: 'balc', c: white, o: 1, rail: 'glass' }, { w: 2, t: 'win', c: white }, { w: 6, t: 'win', n: 2, c: brown }, { w: 3, t: 'win', c: white }, { w: 1.6, t: 'small', c: white }], l: [{ w: 5, t: 'win', n: 2, c: white }, { w: 4, t: 'win', c: white }] } }
  },
  twin: {
    w: 22, d: 17, N: 12, white, green: .2, shut: .3,
    faces: {
      f: [{ w: 2.4, t: 'balc', c: sage, o: .95 }, { w: 3.6, t: 'win', c: f => f >= 5 && f <= 7 ? amber : white, out: .25, top: 1.5 }, { w: 2.2, t: 'rec', c: amber }, { w: 3.6, t: 'win', c: white }, { w: 3.4, t: 'win', c: sage, out: .25, top: 2 }, { w: 3, t: 'balc', c: f => f > 8 || f < 3 ? amber : white, o: .95 }, { w: 1, t: 'wall', c: amber, out: .3, top: 2 }],
      l: [{ w: 3, t: 'win', c: sage }, { w: 4, t: 'win', n: 2, c: white }, { w: 2.4, t: 'balc', c: amber, o: .9 }, { w: 4, t: 'win', n: 2, c: white }, { w: 3, t: 'win', c: sage }]
    },
    second: { x: -29, z: -3, N: 12 }
  },
  view: {
    w: 21, d: 16, N: 9, white, green: .75, shut: .1,
    faces: {
      f: [{ w: 3.4, t: 'balc', c: white, o: 1.1, rail: 'glass' }, { w: 3.2, t: 'win', ww: 1.2, out: .55, c: f => f % 2 ? red : white, bo: .02 }, { w: 2.4, t: 'balc', c: white, o: .7, rail: 'glass' }, { w: 3.2, t: 'win', ww: 1.2, out: .55, c: f => f % 2 ? white : red, bo: .02 }, { w: 2.4, t: 'balc', c: white, o: .7, rail: 'glass' }, { w: 3.2, t: 'win', ww: 1.2, out: .55, c: f => f % 2 ? red : white, bo: .02 }, { w: 3.4, t: 'balc', c: white, o: 1.1, rail: 'glass' }],
      l: [{ w: 16, t: 'win', n: 5, ww: 1.8, c: '#c9ccc9' }]
    }, roof: { perg: [-10.8, 10.8, 4, 8.4, 3.2] }
  },
  tower: {
    w: 19, d: 17, N: 9, white: '#eee3c2', green: .4, shut: .2,
    faces: {
      f: [{ w: 2.8, t: 'balc', c: cream, o: 1, rail: 'solid' }, { w: 3.2, t: 'win', ww: 1.1, c: f => f > 5 ? yellow : '#d8c28e', out: .3, top: 1.2 }, { w: 2.4, t: 'balc', c: cream, o: .7, rail: 'glass' }, { w: 2.4, t: 'balc', c: cream, o: .7, rail: 'glass' }, { w: 3.2, t: 'win', ww: 1.1, c: f => f > 5 ? yellow : '#d8c28e', out: .3, top: 2.6 }, { w: 3.2, t: 'balc', c: cream, o: 1.3, rail: 'solid' }],
      l: [{ w: 4, t: 'win', n: 2, c: cream }, { w: 2.4, t: 'small', c: yellow }, { w: 4, t: 'win', n: 2, c: cream }, { w: 3, t: 'balc', c: cream, o: 1, rail: 'solid' }]
    }, roof: { perg: [-10, 10, 4.5, 9.3, 2.8] }
  },
  garden: {
    w: 18, d: 21, N: 9, white, green: .25, shut: .1,
    faces: {
      f: [{ w: 3, t: 'balc', c: cream, o: 1.1, rail: 'solid', rc: white }, { w: 2.8, t: 'wall', c: f => f > 2 && f < 6 ? terra : tan, out: .3, top: 1 }, { w: 2.6, t: 'balc', c: cream, o: .8, rail: 'solid', rc: white }, { w: 3, t: 'wall', c: f => f > 5 ? blue : '#cfae72', out: .3, top: 1 }, { w: 3.2, t: 'balc', c: cream, o: 1.1, rail: 'solid', rc: white }],
      l: [{ w: 4, t: 'win', n: 2, c: '#c3cbd0' }, { w: 2, t: 'small', c: '#7c8fa0' }, { w: 4, t: 'win', n: 2, c: '#c3cbd0' }, { w: 2, t: 'rec', c: '#7c8fa0' }, { w: 5, t: 'win', n: 2, c: '#c3cbd0' }]
    }
  },
  palace: {
    w: 14, d: 22, N: 9, white, green: .5, shut: .4,
    faces: {
      f: [{ w: 5.6, t: 'win', n: 2, ww: 1.1, c: f => f > 2 && f < 7 ? red : white, out: .15, bc: white }, { w: 2, t: 'slit', ww: .7, c: '#7d8c64', out: .35, top: 2 }, { w: 4.4, t: 'win', n: 2, ww: 1, c: f => f > 2 && f < 7 ? red : white, out: .15 }],
      l: [{ w: 3, t: 'win', c: white }, { w: 2.6, t: 'balc', c: cream, o: 1 }, { w: 3, t: 'win', c: white }, { w: 1.6, t: 'small', c: amber, out: .2, top: 1.6 }, { w: 2.6, t: 'balc', c: cream, o: 1 }, { w: 4, t: 'win', n: 2, c: f => f > 2 && f < 7 ? red : white }]
    }
  },
  concept: { // the building that goes up in the construction film
    w: 19, d: 14.5, N: 8, f0: 3.1, white, green: .3, shut: .2, dirt: .06,
    faces: {
      f: [{ w: 3.6, t: 'balc', c: white, o: 1.1, rail: 'glass' }, { w: 4, t: 'win', ww: 1.7, c: 'brick#a05a42', out: .2, top: 1.3 }, { w: 4.2, t: 'balc', c: white, o: 1.1, rail: 'glass' }, { w: 4, t: 'win', ww: 1.7, c: 'brick#a05a42', out: .2, top: 1.3 }, { w: 3.6, t: 'balc', c: white, o: 1.1, rail: 'glass' }],
      l: [{ w: 4, t: 'win', n: 1, c: white }, { w: 2.4, t: 'small', c: 'brick#a05a42', out: .1 }, { w: 4, t: 'win', c: white }, { w: 3, t: 'win', c: white }]
    }, roof: { perg: [-9.6, 3, 1.5, 7.4, 2.9], sx: 5 }
  }
};

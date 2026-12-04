// Game data storage for passing between modules
export const gameData = {
  side: 1,
  opt: { tracks: true, circle: true, rot: true, wheels: true, sound: true },
  zoom: 1.5
};

export const gameState = {
  car: { x: 0, y: 0, th: 0, v: 0, steer: 0 },
  cam: { x: 0, y: 0, r: -Math.PI / 2 },
  K: {},
  cur: 0,
  score: 0,
  onboard: 0,
  kerbs: 0,
  bumps: 0,
  legK: 0,
  legB: 0,
  wasKerb: false,
  lastHit: -9,
  dockT: 0,
  board: null,
  ind: 0,
  indArm: false,
  lastInd: { '-1': -99, '1': -99 },
  t: 0,
  paused: false,
  started: false,
  shake: 0,
  speedT: 0,
  lastPen: -99,
  beepT: 0,
  lastPose: null,
  last: 0,
  blinkOn: false,
  tracks: [[], [], [], [], [], [], [], []],
  lastTr: null,
  logs: [],
  STOPS: [],
  BLD: [],
  TREES: []
};

export const D2R = Math.PI / 180;
export const M = 12;
export const WW = 3200;
export const WH = 2400;
export const HW = 48;
export const SW = 60;
export const FR = 72;
export const BD = 28;
export const BL = 180;
export const BT = 50;

export const RB = {
  x: 1900,
  y: 1200,
  ro: 190,
  ra: 125,
  ri: 95,
  rf: 60
};

export const SMALL_RBS = [
  { x: 1000, y: 700, ro: 85, ra: 55, ri: 40, rf: 30 },
  { x: 2500, y: 700, ro: 85, ra: 55, ri: 40, rf: 30 },
  { x: 1000, y: 1200, ro: 85, ra: 55, ri: 40, rf: 30 },
  { x: 2500, y: 1200, ro: 85, ra: 55, ri: 40, rf: 30 }
];

export const SEG = [
  [250, 250, 2950, 250],
  [250, 1200, 2950, 1200],
  [250, 2150, 2950, 2150],
  [250, 700, 1900, 700],
  [250, 250, 250, 2150],
  [1000, 250, 1000, 2150],
  [1900, 250, 1900, 2150],
  [2950, 250, 2950, 2150],
  [2500, 1200, 2500, 2150]
];

export const BUS = {
  L: 4.3,
  fo: 1.0,
  ro: 1.7,
  w: 2.1,
  tr: 1.8,
  max: 38 * D2R
};

export const CARC = ['#e63946', '#457b9d', '#f4a261', '#8338ec', '#2a9d8f', '#ff006e'];

export const PAL = [
  ['#ff8a65', '#ffab91'],
  ['#4dd0c4', '#86e3da'],
  ['#ffd166', '#ffe39f'],
  ['#b39ddb', '#cfc0ec'],
  ['#64b5f6', '#98cdf9'],
  ['#f78fb3', '#fab4cc'],
  ['#9ccc65', '#bddf94'],
  ['#ffb74d', '#ffcf85']
];

export const SKIN = ['#f1c27d', '#e0ac69', '#c68642', '#8d5524', '#ffdbac'];
export const SHIRT = ['#e63946', '#3a86ff', '#8338ec', '#06d6a0', '#ff9f1c', '#ff006e'];

export const DK = '#2b2d42';

export const PARK = { x: 1100, y: 1300, w: 700, h: 760 };
export const PD = { x: 1440, y: 1690 };

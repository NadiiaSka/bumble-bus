// Game constants - all configuration in one place
export const D2R = Math.PI / 180;
export const M = 12; // pixels per meter

// World dimensions
export const WW = 3200;
export const WH = 2400;

// Road dimensions
export const HW = 48; // half-width of road
export const SW = 60; // sidewalk width
export const FR = 72; // fillet radius
export const BD = 28; // bus bay depth
export const BL = 180; // bus bay length
export const BT = 50; // bus bay taper

// Main roundabout
export const RB = {
  x: 1900,
  y: 1200,
  ro: 190, // radius outer
  ra: 125, // radius apron
  ri: 95,  // radius inner
  rf: 60   // radius fillet
};

// Small roundabouts at intersections
export const SMALL_RBS = [
  { x: 1000, y: 700, ro: 85, ra: 55, ri: 40, rf: 30 },
  { x: 2500, y: 700, ro: 85, ra: 55, ri: 40, rf: 30 },
  { x: 1000, y: 1200, ro: 85, ra: 55, ri: 40, rf: 30 },
  { x: 2500, y: 1200, ro: 85, ra: 55, ri: 40, rf: 30 }
];

// Road segments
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

// Bus dimensions
export const BUS = {
  L: 4.3,    // length (meters)
  fo: 1.0,   // front overhang
  ro: 1.7,   // rear overhang
  w: 2.1,    // width
  tr: 1.8,   // track (distance between wheels)
  max: 38 * D2R // max steering angle
};

// Bus stops
export const STOPS = [
  ['Library', 1450, 700, 0],
  ['Market', 1900, 1750, 90],
  ['Harbour', 2200, 2150, 0],
  ['Hospital', 2500, 1650, 270],
  ['Station', 2950, 700, 270],
  ['Museum', 1450, 250, 180],
  ['School', 250, 1650, 90],
  ['Town Hall', 600, 1200, 0]
].map(([n, x, y, a]) => ({
  n,
  x,
  y,
  a: a * D2R,
  pax: [],
  refill: 0
}));

// Car colors
export const CAR_COLORS = [
  '#e63946', '#457b9d', '#f4a261', '#8338ec', '#2a9d8f', '#ff006e'
];

// Parked cars
export const PARKED = [
  [1230, 1165, 0],
  [1300, 1165, 0],
  [965, 900, 90],
  [965, 965, 90],
  [1400, 2185, 0],
  [1470, 2185, 0],
  [1540, 2185, 0],
  [2985, 1500, 90],
  [2985, 1570, 90],
  [600, 215, 0],
  [670, 215, 0],
  [1690, 735, 0]
].map(([x, y, a], i) => ({
  x,
  y,
  a: a * D2R,
  c: CAR_COLORS[i % CAR_COLORS.length]
}));

// Building color palettes
export const PALETTES = [
  ['#ff8a65', '#ffab91'],
  ['#4dd0c4', '#86e3da'],
  ['#ffd166', '#ffe39f'],
  ['#b39ddb', '#cfc0ec'],
  ['#64b5f6', '#98cdf9'],
  ['#f78fb3', '#fab4cc'],
  ['#9ccc65', '#bddf94'],
  ['#ffb74d', '#ffcf85']
];

// Skin tones and shirt colors
export const SKIN_COLORS = ['#f1c27d', '#e0ac69', '#c68642', '#8d5524', '#ffdbac'];
export const SHIRT_COLORS = ['#e63946', '#3a86ff', '#8338ec', '#06d6a0', '#ff9f1c', '#ff006e'];

// Dark color
export const DK = '#2b2d42';

// Park location
export const PARK = { x: 1100, y: 1300, w: 700, h: 760 };
export const PD = { x: 1440, y: 1690 };

// Collision mask scaling
export const MS = 0.5;
export const MW = WW * MS;
export const MH = WH * MS;

// Default game options
export const DEFAULT_OPTIONS = {
  tracks: true,
  circle: true,
  rot: true,
  wheels: true,
  sound: true
};

// Speed limit (km/h)
export const SPEED_LIMIT = 40;

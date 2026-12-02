// Utility functions
import { RB, SMALL_RBS } from './constants.js';

export const $ = id => document.getElementById(id);

// Seeded random number generator
export const rng = (seed = Math.random() * 1000) => {
  return () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = t + Math.imul(t ^ (t >>> 7), 61 | t) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

// Get roundabout at position (main or small)
export const getRB = (x, y) => {
  if (RB.x === x && RB.y === y) return RB;
  return SMALL_RBS.find(rb => rb.x === x && rb.y === y);
};

// Check if position is on a roundabout
export const isRB = (x, y) => getRB(x, y) !== undefined;

// Round-rect helper
export const rr = (c, x, y, w, h, r) => {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
};

// Draw disc/circle
export const disc = (c, x, y, r, col) => {
  c.beginPath();
  c.arc(x, y, r, 0, 7);
  c.fillStyle = col;
  c.fill();
};

// Convert canvas coordinates to world coordinates
export const toW = (car, cOff, bx, by) => {
  const c = Math.cos(car.th);
  const s = Math.sin(car.th);
  return [car.x + c * bx - s * by, car.y + s * bx + c * by];
};

// Stop guide helper
export const sg = (s) => {
  const h = [Math.cos(s.a), Math.sin(s.a)];
  const side = 1; // TODO: get from game state
  return { h, n: [side * h[1], -side * h[0]] };
};

// Stop location helper
export const loc = (s, u, v) => {
  return [
    s.x + Math.cos(s.a) * u - Math.sin(s.a) * v,
    s.y + Math.sin(s.a) * u + Math.cos(s.a) * v
  ];
};

// Format angle in degrees
export const formatAngle = (radians) => {
  return (radians * 180 / Math.PI).toFixed(0);
};

// Distance between two points
export const distance = (x1, y1, x2, y2) => {
  return Math.hypot(x2 - x1, y2 - y1);
};

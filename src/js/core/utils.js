import { D2R, BUS, BUS, M, WW, WH, HW, BD, BL, SKIN, SHIRT, DK } from './constants.js';

export function getRB(x, y) {
  const { RB, SMALL_RBS } = window.gameData;
  if (RB.x === x && RB.y === y) return RB;
  return SMALL_RBS.find(rb => rb.x === x && rb.y === y);
}

export function isRB(x, y) {
  return getRB(x, y) !== undefined;
}

export function rng(s) {
  return () => {
    s = s + 0x6D2B79F5 | 0;
    let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

export function sg(s) {
  const { side } = window.gameData;
  const h = [Math.cos(s.a), Math.sin(s.a)];
  return { h, n: [side * h[1], -side * h[0]] };
}

export function loc(s, u, v) {
  return [
    s.x + Math.cos(s.a) * u - Math.sin(s.a) * v,
    s.y + Math.sin(s.a) * u + Math.cos(s.a) * v
  ];
}

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

export function disc(c, x, y, r, col) {
  c.beginPath();
  c.arc(x, y, r, 0, 7);
  c.fillStyle = col;
  c.fill();
}

export function bayPath(c, s, g) {
  const { h, n } = sg(s);
  const P = (u, v) => [
    s.x + h[0] * u + n[0] * v,
    s.y + h[1] * u + n[1] * v
  ];
  c.beginPath();
  [P(-BL / 2 - BT - g, HW - 4), P(-BL / 2 - g * 0.4, HW + BD + g), P(BL / 2 + g * 0.4, HW + BD + g), P(BL / 2 + BT + g, HW - 4)].forEach((p, i) =>
    i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])
  );
  c.closePath();
}

export function startPose() {
  const { side } = window.gameData;
  return { x: 420, y: 700 - side * HW / 2, th: 0 };
}

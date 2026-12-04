import { D2R, WW, WH, HW, SW, FR, BL, BD, BT, BUS, SEG, RB, SMALL_RBS, PARKED, CARC, PAL, SKIN, SHIRT, DK, PARK, PD, M } from '../core/constants.js';
import { rng, rr, disc, bayPath, isRB, getRB, sg, loc } from '../core/utils.js';

const MS = 0.5;
const MW = WW * MS;
const MH = WH * MS;

let mask = null;
let world = null;
let mini = null;

const PARKED = [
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
].map(([x, y, a], i) => ({ x, y, a: a * D2R, c: CARC[i % 6] }));

let INT = [];

function initIntersections() {
  INT = [];
  for (const h of SEG) {
    if (h[1] === h[3]) {
      for (const v of SEG) {
        if (v[0] === v[2]) {
          const x = v[0];
          const y = h[1];
          if (x >= h[0] && x <= h[2] && y >= v[1] && y <= v[3]) {
            INT.push({
              x,
              y,
              E: x < h[2],
              W: x > h[0],
              S: y < v[3],
              N: y > v[1]
            });
          }
        }
      }
    }
  }
}

export function buildMask() {
  const cv = document.createElement('canvas');
  cv.width = MW;
  cv.height = MH;
  const c = cv.getContext('2d');
  c.scale(MS, MS);
  c.fillStyle = '#000';
  c.fillRect(0, 0, WW, WH);
  paintSide(c, 0, '#0f0');
  paintRoad(c, 0, '#f00');
  disc(c, RB.x, RB.y, RB.ra, '#00f');
  disc(c, RB.x, RB.y, RB.ri, '#0f0');
  for (const rb of SMALL_RBS) {
    disc(c, rb.x, rb.y, rb.ra, '#00f');
    disc(c, rb.x, rb.y, rb.ri, '#0f0');
  }
  c.fillStyle = '#000';
  for (const p of PARKED) {
    c.save();
    c.translate(p.x, p.y);
    c.rotate(p.a);
    c.fillRect(-27, -11, 54, 22);
    c.restore();
  }
  mask = c.getImageData(0, 0, MW, MH).data;
}

export function cls(x, y) {
  if (x < 0 || y < 0 || x >= WW || y >= WH) return 0;
  const i = ((y * MS | 0) * MW + (x * MS | 0)) * 4;
  return mask[i] > 110 ? 1 : mask[i + 2] > 110 ? 3 : mask[i + 1] > 110 ? 2 : 0;
}

function paintSide(c, g, col) {
  c.fillStyle = col;
  c.beginPath();
  const e = HW + SW + g;
  for (const [x1, y1, x2, y2] of SEG) {
    c.rect(x1 - e, y1 - e, x2 - x1 + 2 * e, y2 - y1 + 2 * e);
  }
  c.moveTo(RB.x + RB.ro + SW + g, RB.y);
  c.arc(RB.x, RB.y, RB.ro + SW + g, 0, 7);
  for (const rb of SMALL_RBS) {
    c.moveTo(rb.x + rb.ro + SW + g, rb.y);
    c.arc(rb.x, rb.y, rb.ro + SW + g, 0, 7);
  }
  c.fill();
}

function paintRoad(c, g, col) {
  c.fillStyle = col;
  c.beginPath();
  const e = HW + g;
  for (const [x1, y1, x2, y2] of SEG) {
    c.rect(x1 - e, y1 - e, x2 - x1 + 2 * e, y2 - y1 + 2 * e);
  }
  c.moveTo(RB.x + RB.ro + g, RB.y);
  c.arc(RB.x, RB.y, RB.ro + g, 0, 7);
  for (const rb of SMALL_RBS) {
    c.moveTo(rb.x + rb.ro + g, rb.y);
    c.arc(rb.x, rb.y, rb.ro + g, 0, 7);
  }
  c.fill();
  for (const s of window.gameState.STOPS) {
    bayPath(c, s, g);
    c.fill();
  }
  for (const p of INT) {
    if (isRB(p.x, p.y)) continue;
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        if (!((sx > 0 ? p.E : p.W) && (sy > 0 ? p.S : p.N))) continue;
        const cx = p.x + sx * (HW + FR);
        const cy = p.y + sy * (HW + FR);
        const kx = p.x + sx * e;
        const ky = p.y + sy * e;
        const x0 = Math.min(kx, cx);
        const y0 = Math.min(ky, cy);
        const w = Math.abs(cx - kx);
        const h = Math.abs(cy - ky);
        c.save();
        c.beginPath();
        c.rect(x0, y0, w, h);
        c.clip();
        c.beginPath();
        c.rect(x0 - 2, y0 - 2, w + 4, h + 4);
        c.moveTo(cx + FR - g, cy);
        c.arc(cx, cy, FR - g, 0, 7);
        c.fill('evenodd');
        c.restore();
      }
    }
  }
  drawRoundaboutExits(c, RB, g);
  for (const rb of SMALL_RBS) {
    drawRoundaboutExits(c, rb, g);
  }
}

function drawRoundaboutExits(c, rb, g) {
  const al = Math.sqrt((rb.ro + rb.rf) ** 2 - (HW + rb.rf) ** 2);
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    for (const s of [-1, 1]) {
      const px = dy * s;
      const py = dx * s;
      const fx = rb.x + dx * al + px * (HW + rb.rf);
      const fy = rb.y + dy * al + py * (HW + rb.rf);
      const ex = rb.x + dx * al + px * (HW + g);
      const ey = rb.y + dy * al + py * (HW + g);
      const tri = () => {
        c.moveTo(rb.x, rb.y);
        c.lineTo(ex, ey);
        c.lineTo(fx, fy);
        c.closePath();
      };
      c.save();
      c.beginPath();
      tri();
      c.clip();
      c.beginPath();
      tri();
      c.moveTo(fx + rb.rf - g, fy);
      c.arc(fx, fy, rb.rf - g, 0, 7);
      c.fill('evenodd');
      c.restore();
    }
  }
}

export function buildWorld() {
  world = world || document.createElement('canvas');
  world.width = WW;
  world.height = WH;
  const c = world.getContext('2d');
  const R = rng(5);

  c.fillStyle = '#8ccf68';
  c.fillRect(0, 0, WW, WH);

  for (let i = 0; i < 1100; i++) {
    c.fillStyle = R() < 0.5 ? 'rgba(255,255,255,.08)' : 'rgba(30,100,30,.08)';
    c.beginPath();
    c.ellipse(R() * WW, R() * WH, 10 + R() * 40, 8 + R() * 25, R() * 3, 0, 7);
    c.fill();
  }

  const pc = document.createElement('canvas');
  pc.width = pc.height = 24;
  const q = pc.getContext('2d');
  q.fillStyle = '#efe4cf';
  q.fillRect(0, 0, 24, 24);
  q.strokeStyle = '#dccdb1';
  q.lineWidth = 1.5;
  q.strokeRect(0.75, 0.75, 24, 24);

  paintSide(c, 3, '#3d3a4b');
  paintSide(c, 0, c.createPattern(pc, 'repeat'));
  paintRoad(c, 7, '#3d3a4b');
  paintRoad(c, 4, '#fbf6ea');
  paintRoad(c, 0, '#5d6475');

  for (const s of window.gameState.STOPS) {
    bayPath(c, s, 0);
    c.fillStyle = '#6a7084';
    c.fill();
  }

  drawCentreLines(c);
  drawZebraCrossings(c);
  drawRoundaboutMarkings(c);
  drawBuildings(c);
  drawTrees(c);
  drawParkedCars(c);
  drawBusBays(c);
  drawPark(c);

  mini = mini || document.createElement('canvas');
  mini.width = 240;
  mini.height = 180;
  mini.getContext('2d').drawImage(world, 0, 0, 240, 180);
}

function drawCentreLines(c) {
  c.strokeStyle = 'rgba(255,255,255,.9)';
  c.lineWidth = 3;
  c.setLineDash([22, 18]);
  for (const [x1, y1, x2, y2] of SEG) {
    const hz = y1 === y2;
    const ts = INT.filter(p =>
      hz ? p.y === y1 && p.x >= x1 && p.x <= x2 : p.x === x1 && p.y >= y1 && p.y <= y2
    ).sort((a, b) => (hz ? a.x - b.x : a.y - b.y));

    for (let i = 0; i < ts.length - 1; i++) {
      const A = ts[i];
      const B = ts[i + 1];
      const a = (hz ? A.x : A.y) + (isRB(A.x, A.y) ? RB.ro + 100 : HW + FR + 8);
      const b = (hz ? B.x : B.y) - (isRB(B.x, B.y) ? RB.ro + 100 : HW + FR + 8);
      if (b <= a) continue;
      c.beginPath();
      if (hz) {
        c.moveTo(a, y1);
        c.lineTo(b, y1);
      } else {
        c.moveTo(x1, a);
        c.lineTo(x1, b);
      }
      c.stroke();
    }
  }
  c.setLineDash([]);
}

function drawZebraCrossings(c) {
  c.fillStyle = 'rgba(255,255,255,.92)';
  for (const p of INT.filter(p => p.x === 1000 && p.E && p.W && p.N && p.S)) {
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      c.save();
      c.translate(p.x + dx * (HW + FR + 24), p.y + dy * (HW + FR + 24));
      c.rotate(Math.atan2(dy, dx));
      for (let k = -HW + 6; k < HW - 6; k += 14) {
        c.fillRect(-13, k, 26, 8);
      }
      c.restore();
    }
  }
}

function drawRoundaboutMarkings(c) {
  const { side } = window.gameData;
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    c.save();
    c.translate(RB.x, RB.y);
    c.rotate(Math.atan2(dy, dx));
    c.beginPath();
    c.moveTo(RB.ro - 2, -11);
    c.lineTo(RB.ro + 95, 0);
    c.lineTo(RB.ro - 2, 11);
    c.quadraticCurveTo(RB.ro - 12, 0, RB.ro - 2, -11);
    c.fillStyle = '#fbf6ea';
    c.fill();
    c.lineWidth = 2;
    c.strokeStyle = '#3d3a4b';
    c.stroke();

    const u = Math.sqrt(RB.ro ** 2 - (HW / 2) ** 2) + 12;
    c.strokeStyle = '#fff';
    c.lineWidth = 5;
    c.setLineDash([7, 6]);
    c.beginPath();
    c.moveTo(u, side * 14);
    c.lineTo(u, side * (HW - 4));
    c.stroke();
    c.setLineDash([]);

    const tx = u + 50;
    const ty = side * (HW / 2 + 6);
    c.beginPath();
    c.moveTo(tx - 12, ty);
    c.lineTo(tx + 14, ty - 10);
    c.lineTo(tx + 14, ty + 10);
    c.closePath();
    c.fillStyle = '#fff';
    c.fill();
    c.restore();
  }

  for (let k = 0; k < 4; k++) {
    const an = (45 + 90 * k) * D2R;
    const rm = (RB.ro + RB.ra) / 2;
    c.save();
    c.translate(RB.x + Math.cos(an) * rm, RB.y + Math.sin(an) * rm);
    c.rotate(an + side * Math.PI / 2);
    c.beginPath();
    c.moveTo(16, 0);
    c.lineTo(2, -11);
    c.lineTo(2, -4);
    c.lineTo(-14, -4);
    c.lineTo(-14, 4);
    c.lineTo(2, 4);
    c.lineTo(2, 11);
    c.closePath();
    c.fillStyle = 'rgba(255,255,255,.9)';
    c.fill();
    c.restore();
  }
}

function drawBuildings(c) {
  const { BLD } = window.gameState;
  for (const b of BLD) {
    const [base, lite] = b.p;
    c.fillStyle = 'rgba(43,35,70,.22)';
    rr(c, b.x + 9, b.y + 11, b.w, b.h, 8);
    c.fill();
    rr(c, b.x, b.y, b.w, b.h, 8);
    c.fillStyle = base;
    c.fill();
    c.lineWidth = 3;
    c.strokeStyle = DK;
    c.stroke();

    if (b.k === 3) {
      const hz = b.w > b.h;
      c.save();
      rr(c, b.x, b.y, b.w, b.h, 8);
      c.clip();
      c.fillStyle = 'rgba(0,0,0,.13)';
      hz ? c.fillRect(b.x, b.y + b.h / 2, b.w, b.h / 2) : c.fillRect(b.x + b.w / 2, b.y, b.w / 2, b.h);
      c.restore();
      c.beginPath();
      hz ? (c.moveTo(b.x + 12, b.y + b.h / 2), c.lineTo(b.x + b.w - 12, b.y + b.h / 2)) : (c.moveTo(b.x + b.w / 2, b.y + 12), c.lineTo(b.x + b.w / 2, b.y + b.h - 12));
      c.stroke();
    } else {
      rr(c, b.x + 9, b.y + 9, b.w - 18, b.h - 18, 5);
      c.fillStyle = lite;
      c.fill();
      if (b.k === 0) {
        for (let i = 0; i < 1 + (b.s * 3 | 0) && 18 + i * 26 + 20 < b.w; i++) {
          rr(c, b.x + 18 + i * 26, b.y + 18, 20, 16, 3);
          c.fillStyle = '#eef1f6';
          c.fill();
          c.lineWidth = 2;
          c.stroke();
          c.beginPath();
          c.arc(b.x + 28 + i * 26, b.y + 26, 4.5, 0, 7);
          c.stroke();
        }
      }
      if (b.k === 1) {
        for (let yy = b.y + 18; yy + 12 < b.y + b.h - 16; yy += 16) {
          for (let xx = b.x + 18; xx + 20 < b.x + b.w - 16; xx += 24) {
            c.fillStyle = '#3d5a9e';
            c.fillRect(xx, yy, 20, 12);
            c.strokeStyle = '#9bb8f0';
            c.lineWidth = 1;
            c.strokeRect(xx + 0.5, yy + 0.5, 19, 11);
          }
        }
      }
      if (b.k === 2) {
        rr(c, b.x + 16, b.y + 16, b.w - 32, b.h - 32, 5);
        c.fillStyle = '#8bd36b';
        c.fill();
        for (let i = 0; i < 4; i++) {
          disc(c, b.x + 24 + (b.w - 48) * ((i * 0.37 + b.s) % 1), b.y + 24 + (b.h - 48) * ((i * 0.61 + b.s) % 1), 6, '#4caf50');
        }
      }
    }
  }
}

function drawTrees(c) {
  const { TREES } = window.gameState;
  for (const t of TREES) {
    disc(c, t.x + 6, t.y + 8, t.r, 'rgba(30,50,25,.25)');
    c.beginPath();
    c.arc(t.x, t.y, t.r, 0, 7);
    c.fillStyle = t.c < 0.33 ? '#3fa34d' : t.c < 0.66 ? '#2f9e6a' : '#56b847';
    c.fill();
    c.lineWidth = 2.5;
    c.strokeStyle = '#24452f';
    c.stroke();
    disc(c, t.x - t.r * 0.28, t.y - t.r * 0.28, t.r * 0.55, 'rgba(255,255,255,.16)');
    if (t.c > 0.85) {
      for (let i = 0; i < 3; i++) {
        disc(c, t.x + Math.cos(i * 2.1) * t.r * 0.5, t.y + Math.sin(i * 2.1) * t.r * 0.5, 2.6, '#ff6b6b');
      }
    }
  }
}

function drawParkedCars(c) {
  for (const p of PARKED) {
    drawCar(c, p.x, p.y, p.a, p.c);
  }
}

function drawCar(c, x, y, a, col) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.fillStyle = 'rgba(30,25,60,.25)';
  rr(c, -23, -8, 54, 22, 6);
  c.fill();
  rr(c, -27, -11, 54, 22, 6);
  c.fillStyle = col;
  c.fill();
  c.lineWidth = 2.5;
  c.strokeStyle = DK;
  c.stroke();
  rr(c, -12, -8, 22, 16, 4);
  c.fillStyle = 'rgba(255,255,255,.35)';
  c.fill();
  c.fillStyle = '#2b3a5c';
  c.fillRect(8, -8, 5, 16);
  c.fillRect(-16, -8, 4, 16);
  c.restore();
}

function drawBusBays(c) {
  const { side } = window.gameData;
  for (const s of window.gameState.STOPS) {
    c.save();
    c.translate(s.x, s.y);
    c.rotate(s.a);
    const yb = -side * (HW + BD / 2);

    c.strokeStyle = '#ffd166';
    c.lineWidth = 3;
    c.setLineDash([10, 8]);
    c.strokeRect(-BL / 2, Math.min(-side * HW, -side * (HW + BD - 2)), BL, BD - 2);
    c.setLineDash([]);

    c.save();
    c.translate(0, yb);
    c.rotate(Math.PI / 2);
    c.fillStyle = '#ffd166';
    c.font = '800 15px "Baloo 2",sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('BUS', 0, 1);
    c.restore();

    const ys = -side * (HW + BD + 18);
    c.fillStyle = 'rgba(30,25,60,.25)';
    c.fillRect(-28, ys - 7, 80, 22);
    rr(c, -34, ys - 10, 80, 20, 5);
    c.fillStyle = '#1fb5a8';
    c.fill();
    c.lineWidth = 2.5;
    c.strokeStyle = DK;
    c.stroke();
    c.fillStyle = '#7fe0d6';
    c.fillRect(-30, ys - 2, 72, 4);

    c.save();
    c.translate(-60, -side * (HW + BD + 12));
    c.rotate(-s.a);
    c.beginPath();
    c.arc(0, 0, 9, 0, 7);
    c.fillStyle = '#ffd166';
    c.fill();
    c.lineWidth = 2.5;
    c.stroke();
    c.fillStyle = DK;
    c.font = '800 11px "Baloo 2",sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('B', 0, 1);
    c.restore();

    c.restore();
  }
}

function drawPark(c) {
  c.lineWidth = 22;
  c.strokeStyle = '#3d3a4b';
  c.beginPath();
  c.ellipse(PD.x, PD.y, 215, 160, 0, 0, 7);
  c.stroke();
  c.lineWidth = 16;
  c.strokeStyle = '#f1e3c4';
  c.stroke();
  c.beginPath();
  c.ellipse(PD.x, PD.y, 153, 98, 0, 0, 7);
  c.fillStyle = '#3d3a4b';
  c.fill();
  c.beginPath();
  c.ellipse(PD.x, PD.y, 150, 95, 0, 0, 7);
  c.fillStyle = '#5ec8f2';
  c.fill();
  c.beginPath();
  c.ellipse(PD.x - 30, PD.y - 25, 90, 45, 0, 0, 7);
  c.fillStyle = 'rgba(255,255,255,.25)';
  c.fill();
  for (const [x, y] of [[-90, 30], [-70, 45], [80, -40], [100, 20]]) {
    disc(c, PD.x + x, PD.y + y, 10, '#4caf50');
  }
  for (const [x, y] of [[30, 10], [55, 30]]) {
    disc(c, PD.x + x, PD.y + y, 7, '#ffd166');
    disc(c, PD.x + x + 5, PD.y + y - 3, 3.5, '#fff3c4');
    disc(c, PD.x + x + 9, PD.y + y - 2, 1.6, '#ff8a00');
  }
}

export function getWorldCanvas() {
  return world;
}

export function getMiniCanvas() {
  return mini;
}

export { PARKED, INT };

initIntersections();

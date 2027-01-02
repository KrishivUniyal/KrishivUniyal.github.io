// Paints the Journey section's scenery: storybook gouache over pencil (anidoodle, folk-tale hand).
// Everything is drawn in code and seeded, so the same source gives the same picture.
// The ridge comes from js/journey.js (see build.mjs), so the painted path is the one the kid walks.
import { gouache, pencil, stroke, lighten, darken, sunflower } from "ANIDOODLE/engine/src/canvas-core/folkTaleKit";
import { mix } from "ANIDOODLE/engine/src/canvas-core/gallery";
type P = [number, number]; type C = CanvasRenderingContext2D;
declare const GEO: { route: P[]; pos: P[]; valleys: P[]; W: number };
const H = 900, INK = "#4a4238";
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const rng = (s: number) => { let q = (s * 7919 + 13) % 2147483647; return () => ((q = (q * 16807) % 2147483647) - 1) / 2147483646; };
// value noise, 0..1
const hsh = (x: number, y: number, s: number) => { let h = (x * 374761393 + y * 668265263 + s * 1274126177) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
const vn = (x: number, y: number, s: number) => { const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, p = u * u * (3 - 2 * u), q = v * v * (3 - 2 * v); const t = hsh(a, b, s), w = hsh(a + 1, b, s), z = hsh(a, b + 1, s), k = hsh(a + 1, b + 1, s); return t + (w - t) * p + (z - t) * q + (t - w - z + k) * p * q; };
const fb = (x: number, y: number, s: number, o = 3) => { let r = 0, a = .5, n = 0; for (let i = 0; i < o; i++) { r += a * vn(x, y, s + i); n += a; x *= 2.03; y *= 2.03; a *= .5; } return r / n; };
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const canvas = (w: number, k: number) => { const e = document.createElement("canvas"); e.width = Math.round(w * k); e.height = Math.round(H * k); const c = e.getContext("2d")! as C; c.scale(k, k); return [e, c] as const; };

// ---------------------------------------------------------------- mountains
type Pal = { snowL: string; snowS: string; rockL: string; rockM: string; rockS: string; lowL: string; lowS: string };
type Range = { ridge: P[]; tops: P[]; dips: P[]; pal: Pal; seed: number; snow: number; low: number; lowF?: (x: number) => number; rib: number; haze?: [string, number, number]; cap?: (i: number) => number };
// Each summit sends an arete down toward us and each dip a gully. Between them lie a sunlit face
// (left) and a shaded one (right), broken by smaller ribs. Tones are laid flat, as gouache is.
function range(e: HTMLCanvasElement, c: C, k: number, R: Range) {
  const w = e.width, h = e.height, m = document.createElement("canvas"); m.width = w; m.height = h; const mc = m.getContext("2d")!; mc.scale(k, k);
  mc.beginPath(); R.ridge.forEach(([x, y], i) => i ? mc.lineTo(x, y) : mc.moveTo(x, y)); mc.lineTo(w / k + 50, H); mc.lineTo(-50, H); mc.closePath(); mc.fill();
  const im = mc.getImageData(0, 0, w, h), d = im.data, top = new Float32Array(w).fill(h);
  for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) if (d[(y * w + x) * 4 + 3] > 100) { top[x] = y / k; break; }
  const pal = Object.fromEntries(Object.entries(R.pal).map(([a, b]) => [a, hex(b)])) as Record<keyof Pal, number[]>, hz = R.haze && hex(R.haze[0]);
  // creases, alternating dip / top / dip ...
  const cr = [...R.tops.map((p, i) => ({ p, t: 1, i })), ...R.dips.map((p, i) => ({ p, t: 0, i }))].sort((a, b) => a.p[0] - b.p[0]);
  const X = new Float32Array(cr.length);
  for (let y = 0; y < h; y++) {
    const Y = y / k;
    cr.forEach((q, i) => { const dy = Math.max(0, Y - q.p[1]), sw = (fb(dy * .012, i * 7.3, R.seed, 3) - .5); X[i] = q.p[0] + (q.t ? dy * .16 : -dy * .03) + sw * Math.min(70, dy * .55); });
    for (let i = 1; i < X.length; i++) if (X[i] < X[i - 1] + 6) X[i] = X[i - 1] + 6;
    let j = 0;
    for (let x = 0; x < w; x++) {
      const o = (y * w + x) * 4; if (!d[o + 3]) continue; const xx = x / k;
      while (j < X.length - 1 && xx > X[j + 1]) j++;
      let a = cr[j], lit: boolean, tp = a, ax = X[j];
      if (xx < X[0]) { lit = !!cr[0].t; tp = cr[0]; ax = X[0]; }
      else { lit = !a.t; if (!a.t) { tp = cr[Math.min(cr.length - 1, j + 1)]; ax = X[Math.min(cr.length - 1, j + 1)]; } }
      const dy = Y - tp.p[1], dx = Math.abs(xx - ax), dep = Math.max(0, Y - top[x]);
      // ribs branch off the arete and run down and outward
      const q = (dx * .9 - dy * .42), wr = (fb(xx * .02, Y * .02, R.seed + 5, 2) - .5) * 46;
      const r1 = Math.abs(((q + wr) / R.rib) % 2 + 2) % 2, rib = Math.abs(r1 - 1), fine = fb(xx * .06 + (lit ? Y : -Y) * .035, Y * .022, R.seed + 9, 3);
      let t = (lit ? .72 : .26) + (rib - .5) * (lit ? .42 : .3) + (fine - .5) * .55;
      const grain = (vn(xx * .9, Y * .28, R.seed + 20) - .5) * .09; t += grain;
      const cap = R.snow * (R.cap ? R.cap(tp.i) : 1), sn = dy + (fine - .5) * 60 - rib * 34 + dx * .22 < cap && dep < cap * 1.1;
      let col: number[];
      if (sn) col = t > .52 ? pal.snowL : t > .3 ? pal.snowL.map((v, i) => (v * .45 + pal.snowS[i] * .55)) : pal.snowS;
      else {
        const lw = ss(-45, 45, Y - (R.lowF ? R.lowF(xx) : R.low) + (fb(xx * .015, Y * .03, R.seed + 31, 3) - .5) * 190 - (rib - .5) * 30);
        const L = t > .78 ? pal.rockL.map(v => v + (255 - v) * .22) : t > .55 ? pal.rockL : t > .34 ? pal.rockM : pal.rockS;
        const G = t > .74 ? pal.lowL.map(v => v + (255 - v) * .16) : t > .5 ? pal.lowL : t > .32 ? pal.lowL.map((v, i) => (v + pal.lowS[i]) / 2) : pal.lowS;
        const g = lw > .5 + (fine - .5) * .5 ? 1 : 0; col = g ? G : L;
      }
      const v = 1 + grain * .7; let A = hz ? ss(R.haze![1], R.haze![2], Y) : 0;
      for (let z = 0; z < 3; z++) { let q2 = clamp(col[z] * v, 0, 255); if (hz) q2 += (hz[z] - q2) * A; d[o + z] = q2; }
    }
  }
  mc.putImageData(im, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(m, 0, 0); c.restore();
  return (x: number) => top[clamp(Math.round(x * k), 0, w - 1)];
}
// a ridge line between given points, broken by smaller notches
function rough(pts: P[], amp: number, seed: number, step = 9): P[] {
  const o: P[] = []; for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]], n = Math.max(2, Math.round((b[0] - a[0]) / step)); for (let q = 0; q < n; q++) { const t = q / n, x = a[0] + (b[0] - a[0]) * t; o.push([x, a[1] + (b[1] - a[1]) * t + (fb(x * .03, i, seed, 3) - .5) * amp * Math.sin(Math.PI * clamp(t * 1.0 + .02)) * 2]); } } o.push(pts[pts.length - 1]); return o;
}
// ---------------------------------------------------------------- trees and ground
// deodar: a leaning leader and flat, drooping boughs, lit from the left
function deodar(c: C, x: number, y: number, h: number, seed: number, col = "#3f6650") {
  const r = rng(seed), lean = (r() - .5) * h * .05, n = Math.max(5, Math.round(h / 7)), w = h * (.25 + r() * .06);
  stroke(c, [[x, y], [x + lean * .5, y - h * .5], [x + lean, y - h * .97]], Math.max(1.2, h * .05), .6, "#5b4636");
  for (let i = n - 1; i >= 0; i--) { const t = (i + .6) / n, by = y - h * (1 - t) - h * .0, bw = w * Math.pow(t, .8) * (.8 + r() * .4), cx = x + lean * (1 - t), dr = h * .055 + bw * .16;
    for (const s of [1, -1]) { const L = bw * (.85 + r() * .3), cc = s < 0 ? lighten(col, .1 + r() * .12) : darken(col, .1 + r() * .16);
      const pts: P[] = [[cx, by - h * .075], [cx + s * L * .5, by - h * .02], [cx + s * L, by + dr], [cx + s * L * .72, by + dr * .75], [cx + s * L * .5, by + dr * 1.25], [cx + s * L * .25, by + dr * .7], [cx, by + dr * .9]];
      c.globalAlpha = .96; c.fillStyle = cc; c.beginPath(); pts.forEach(([a, b], q) => q ? c.lineTo(a, b) : c.moveTo(a, b)); c.closePath(); c.fill();
      if (h > 34) stroke(c, [[cx + s * L * .1, by - h * .03], [cx + s * L * .55, by + dr * .15], [cx + s * L * .9, by + dr * .85]], .9, .4, s < 0 ? lighten(col, .38) : lighten(col, .08), .7, 1, 3); } }
  c.globalAlpha = 1;
}
function tuft(c: C, x: number, y: number, h: number, r: () => number, col: string) { for (let i = 0; i < 5; i++) { const a = (r() - .5) * 1.3; stroke(c, [[x + (i - 2) * 1.3, y], [x + Math.sin(a) * h * .5, y - h * .6], [x + Math.sin(a) * h, y - h * (.8 + r() * .3)]], 1.5, .3, mix(col, r() < .5 ? "#e8d98a" : "#2f4c34", r() * .4), .9, 1, 3); } }
const poly = (c: C, p: P[], col: string, seed: number, tex = true, a = 1) => { const ys = p.map(q => q[1]), xs = p.map(q => q[0]), ar = (Math.max(...ys) - Math.min(...ys)) * (Math.max(...xs) - Math.min(...xs)); gouache(c as any, p, col, { seed, a, wob: 1.2, rim: darken(col, .35), rimW: .7, rimA: .35, tex: tex ? { cols: [lighten(col, .22), darken(col, .16)], n: Math.min(90, Math.ceil(ar / 90)), len: 12, w: 2.4, ang: .1, a: .3 } : undefined }); };
// closed shapes are ruled edge by edge, so corners stay corners
const ln = (c: C, p: P[], seed: number, w = 1.1, a = .8, closed = false): void => closed ? p.forEach((q, i) => { const n = p[(i + 1) % p.length]; ln(c, [q, [(q[0] + n[0]) / 2, (q[1] + n[1]) / 2], n], seed * 31 + i, w, a); }) : pencil(c as any, { pts: p, seed, w, a, closed, per: 4, col: INK });
const shape = (c: C, p: P[], col: string, seed: number, tex = true) => { poly(c, p, col, seed, tex); ln(c, p, seed + 1, 1, .75, true); };
const rect = (x: number, y: number, w: number, h: number): P[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
// a hill house: lit front, shaded gable side, slate or tin roof
function house(c: C, x: number, y: number, w: number, h: number, wall: string, roof: string, seed: number, win = 2) {
  const s = w * .34, rh = h * .55; shadow(c, x + w * .7, y + 2, w * .95, 7);
  shape(c, [[x + w, y], [x + w, y - h], [x + w + s / 2, y - h - rh], [x + w + s, y - h - 3], [x + w + s, y - 4]], darken(wall, .24), seed);
  shape(c, rect(x, y - h, w, h), wall, seed + 2);
  shape(c, [[x - 5, y - h + 3], [x + s / 2 - 3, y - h - rh - 2], [x + w + s / 2 + 2, y - h - rh - 2], [x + w + 4, y - h + 3]], roof, seed + 4);
  for (let i = 1; i < 6; i++) ln(c, [[x - 5 + i * (w + 9) / 6, y - h + 3], [x + s / 2 - 3 + i * (w + 5) / 6, y - h - rh - 2]], seed + 10 + i, .7, .45);
  const g = w / (win + 1); for (let i = 0; i < win; i++) { const wx = x + g * (i + 1) - 5 - (i >= win / 2 ? -4 : 4); shape(c, rect(wx, y - h * .74, 10, 11), "#4f7f8c", seed + 20 + i, false); stroke(c, [[wx + 5, y - h * .74], [wx + 5, y - h * .74 + 11]], 1, 1, "#fff6df", .9); }
  shape(c, rect(x + w / 2 - 5, y - h * .6, 10, h * .6), "#8a4b2d", seed + 30, false);
}
function shadow(c: C, x: number, y: number, rx: number, ry: number) { c.globalAlpha = .22; c.fillStyle = "#22342f"; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); c.globalAlpha = 1; }
function person(c: C, x: number, y: number, h: number, top: string, leg: string, seed: number, arm = 0) {
  const hd = h * .15; shadow(c, x + 2, y, h * .2, 2);
  stroke(c, [[x - h * .05, y - h * .42], [x - h * .07, y - h * .2], [x - h * .08, y]], h * .1, h * .07, leg); stroke(c, [[x + h * .05, y - h * .42], [x + h * .06, y - h * .2], [x + h * .09, y]], h * .1, h * .07, darken(leg, .15));
  poly(c, [[x - h * .11, y - h * .7], [x + h * .11, y - h * .7], [x + h * .13, y - h * .38], [x - h * .13, y - h * .38]], top, seed, false);
  stroke(c, [[x + h * .1, y - h * .67], [x + h * .19, y - h * (.52 + arm * .14)], [x + h * (.2 + arm * .03), y - h * (.38 + arm * .5)]], h * .07, h * .05, darken(top, .1)); stroke(c, [[x - h * .1, y - h * .67], [x - h * .17, y - h * .53], [x - h * .15, y - h * .4]], h * .07, h * .05, lighten(top, .1));
  c.fillStyle = "#b97a50"; c.beginPath(); c.ellipse(x, y - h * .84, hd * .75, hd * .9, 0, 0, 7); c.fill(); c.fillStyle = "#2a211d"; c.beginPath(); c.ellipse(x - hd * .05, y - h * .9, hd * .82, hd * .66, 0, Math.PI, 0); c.fill();
}
const tricolour = (c: C, x: number, y: number, h: number, s: number, seed: number) => { ln(c, [[x, y], [x, y - h]], seed, 1.6, 1); ["#f0923a", "#fffaf0", "#4f8a4b"].forEach((k, i) => poly(c, [[x, y - h + i * s * .22], [x + s * .5, y - h + i * s * .22 - 2], [x + s, y - h + i * s * .22 + 1], [x + s, y - h + (i + 1) * s * .22 + 1], [x + s * .5, y - h + (i + 1) * s * .22 - 2], [x, y - h + (i + 1) * s * .22]], k, seed + i, false)); ln(c, [[x + s * .5, y - h + s * .33 - 2], [x + s * .5 + 1.5, y - h + s * .33 - 1]], seed + 9, 2, .9); };
function bunting(c: C, a: P, b: P, sag: number, n: number, seed: number) { const q = (t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + sag * 4 * t * (1 - t)]; ln(c, [q(0), q(.25), q(.5), q(.75), q(1)], seed, .9, .8); const K = ["#4b7fb5", "#fff8e8", "#cf4f3a", "#5b9460", "#f2b53a"]; for (let i = 0; i < n; i++) { const t = (i + .6) / (n + .2), [x, y] = q(t), s = 9; poly(c, [[x - s / 2, y], [x + s / 2, y + 1], [x + s / 2 + 1.5, y + s * 1.15], [x - s / 2 + 1, y + s * 1.05]], K[i % 5], seed + i, false); } }

// ---------------------------------------------------------------- one landmark per step, on the meadow in the dip before its mountain
const LM: ((c: C, x: number, y: number) => void)[] = [
  // Mussoorie: hill houses stacked up the slope
  (c, x, y) => { house(c, x - 4, y - 44, 46, 26, "#e9d3a4", "#a8432f", 11, 2); house(c, x - 78, y - 26, 50, 28, "#f3ead2", "#3f7c74", 12, 2); house(c, x - 24, y + 4, 62, 32, "#efd9b4", "#b4512f", 13, 2); person(c, x - 48, y + 12, 27, "#c9452f", "#34495e", 14); },
  // MediMate: a one-room private clinic
  (c, x, y) => { house(c, x - 40, y, 68, 36, "#f6efdc", "#2f7f86", 21, 2); shape(c, rect(x - 19, y - 53, 26, 15), "#fffaf0", 24, false); stroke(c, [[x - 6, y - 51], [x - 6, y - 40]], 3.6, 3.6, "#c93b32"); stroke(c, [[x - 11.5, y - 45.5], [x - .5, y - 45.5]], 3.6, 3.6, "#c93b32"); person(c, x + 62, y + 8, 30, "#fffaf0", "#44617a", 25); person(c, x + 78, y + 10, 25, "#d98b2b", "#7a4a35", 26); },
  // Teach A Man To Fish: a tarn, a boat and a line in the water
  (c, x, y) => { const L: P[] = [[x - 92, y - 6], [x - 50, y - 20], [x + 10, y - 23], [x + 66, y - 14], [x + 88, y + 2], [x + 40, y + 17], [x - 34, y + 19], [x - 80, y + 10]]; gouache(c as any, L, "#5f9db0", { seed: 31, wob: 4, rim: "#2f5f6d", rimW: 1.6, tex: { cols: ["#a9d2d6", "#3f7f95", "#e5f1ea"], n: 90, len: 30, w: 2.4, ang: 0, jit: .08, a: .5 } }); ln(c, L, 32, 1, .6, true); person(c, x - 6, y - 3, 30, "#d98b2b", "#34495e", 33, .5); shape(c, [[x - 32, y - 10], [x + 30, y - 10], [x + 20, y + 4], [x - 22, y + 4]], "#9a5a32", 34); stroke(c, [[x, y - 20], [x + 26, y - 44], [x + 48, y - 48]], 1.8, .7, "#5b4636"); ln(c, [[x + 48, y - 48], [x + 51, y - 4]], 36, .6, .8); },
  // Walk The Summit: a village school, its flag, and children outside
  (c, x, y) => { house(c, x - 62, y - 4, 92, 38, "#f6efdc", "#c0562f", 41, 4); tricolour(c, x + 76, y + 4, 62, 24, 45); [["#c9452f", 23], ["#3f7c9a", 26], ["#e0a02e", 22], ["#5b8f5a", 25]].forEach(([k, h], i) => person(c, x - 48 + i * 25, y + 13 + (i % 2) * 4, h as number, k as string, "#3b4658", 46 + i, i % 2)); },
  // ENGin: sunflowers, for the learners in Ukraine
  (c, x, y) => { const r = rng(5); for (let i = 0; i < 26; i++) { const q = i / 26, sx = x - 80 + ((i * 61) % 160), sy = y - 20 + q * 36, h = 20 + q * 17; stroke(c, [[sx, sy], [sx + 1, sy - h]], 2, 1.3, "#5c7f3d"); for (const s of [-1, 1]) stroke(c, [[sx, sy - h * .45], [sx + s * 6, sy - h * .62], [sx + s * 10, sy - h * .48]], 4, .6, s < 0 ? "#83a050" : "#54793d"); sunflower(c as any, { x: sx, y: sy - h, r: 3 + q * 1.6, rot: (r() - .5) * .6, sq: .92, seed: 50 + i, n: 13 } as any, 1); } },
  // SRCC: a red-brick Delhi college front with arches
  (c, x, y) => { shadow(c, x + 8, y + 3, 84, 7); shape(c, rect(x - 72, y - 38, 144, 38), "#b5573c", 61); shape(c, rect(x - 22, y - 56, 44, 56), "#c26647", 62); shape(c, [[x - 27, y - 55], [x, y - 70], [x + 27, y - 55]], "#f0dfbd", 63); for (let i = 0; i < 8; i++) if (i < 3 || i > 4) { const ax = x - 62 + i * 17.7; c.fillStyle = "#5a2c25"; c.beginPath(); c.moveTo(ax - 5, y); c.lineTo(ax - 5, y - 17); c.arc(ax, y - 17, 5, Math.PI, 0); c.lineTo(ax + 5, y); c.fill(); } c.fillStyle = "#5a2c25"; c.beginPath(); c.moveTo(x - 9, y); c.lineTo(x - 9, y - 26); c.arc(x, y - 26, 9, Math.PI, 0); c.lineTo(x + 9, y); c.fill(); stroke(c, [[x - 73, y - 39], [x - 22, y - 39]], 3, 3, "#f0dfbd"); stroke(c, [[x + 22, y - 39], [x + 73, y - 39]], 3, 3, "#f0dfbd"); person(c, x + 34, y + 11, 28, "#34597a", "#2e3440", 66); person(c, x + 50, y + 12, 27, "#e0a02e", "#3b4658", 67); },
  // Recognition: a stone cairn with a marigold garland and prayer flags
  (c, x, y) => { bunting(c, [x - 84, y - 30], [x, y - 62], 9, 7, 71); bunting(c, [x, y - 62], [x + 84, y - 26], 9, 7, 72); ln(c, [[x - 84, y + 2], [x - 84, y - 31]], 73, 1.8, 1); ln(c, [[x + 84, y + 4], [x + 84, y - 27]], 74, 1.8, 1); ln(c, [[x, y - 40], [x, y - 64]], 75, 1.8, 1); shadow(c, x + 6, y + 2, 34, 6); ([[0, 0, 30, 11], [-4, -13, 24, 9], [3, -24, 18, 8], [-1, -34, 13, 7], [1, -43, 8, 5]] as number[][]).forEach(([dx, dy, a, b], i) => { const p: P[] = Array.from({ length: 9 }, (_, q) => [x + dx + Math.cos(q / 9 * 6.283) * a * (.92 + hsh(q, i, 3) * .16), y + dy - 4 + Math.sin(q / 9 * 6.283) * b * .8]); shape(c, p, ["#98938a", "#b3a996", "#8a8f93", "#bcae98", "#9d978c"][i], 76 + i); }); for (let i = 0; i < 13; i++) { const t = i / 12, gx = x - 23 + t * 46, gy = y - 20 + 15 * 4 * t * (1 - t) * .8; c.fillStyle = i % 2 ? "#f2a531" : "#e07b22"; c.beginPath(); c.arc(gx, gy, 3.6, 0, 7); c.fill(); c.strokeStyle = "rgba(120,60,10,.5)"; c.lineWidth = .6; c.stroke(); } },
  // IIT Delhi: the long concrete block, with a prototype bench outside
  (c, x, y) => { shadow(c, x + 8, y + 3, 80, 7); shape(c, [[x + 60, y], [x + 60, y - 62], [x + 76, y - 56], [x + 76, y - 3]], "#9a9184", 81); shape(c, rect(x - 62, y - 62, 122, 62), "#d9cdb6", 82); for (let f = 0; f < 4; f++) for (let i = 0; i < 9; i++) { c.fillStyle = (f * 3 + i * 5) % 7 === 0 ? "#f4cf72" : "#5d7f8c"; c.fillRect(x - 57 + i * 13, y - 57 + f * 13, 9, 7); } shape(c, rect(x - 14, y - 9, 28, 9), "#6a4a3a", 84, false); person(c, x - 46, y + 13, 28, "#c9452f", "#34495e", 85, 1); person(c, x - 20, y + 15, 27, "#3f7c9a", "#3b4658", 86); shape(c, rect(x - 42, y + 3, 17, 3), "#a0683c", 87, false); stroke(c, [[x - 40, y + 5], [x - 40, y + 14]], 1.5, 1.5, "#6a4a3a"); stroke(c, [[x - 27, y + 5], [x - 27, y + 14]], 1.5, 1.5, "#6a4a3a"); },
  // The Money Thesis: a trading board on the hillside, teens around it
  (c, x, y) => { stroke(c, [[x - 42, y + 4], [x - 42, y - 30]], 4, 4, "#6a4a3a"); stroke(c, [[x + 42, y + 4], [x + 42, y - 30]], 4, 4, "#6a4a3a"); shape(c, rect(x - 56, y - 72, 112, 58), "#17394a", 91); ln(c, rect(x - 53, y - 69, 106, 52), 92, 1, .5, true); [[30, 14, 1], [24, 15, 1], [27, 10, 0], [20, 15, 1], [13, 15, 1], [17, 11, 0], [8, 16, 1], [3, 14, 1]].forEach(([t, h, u], i) => { const bx = x - 45 + i * 12.6, k = u ? "#8ccf8a" : "#ee8a63"; stroke(c, [[bx, y - 67 + t - 4], [bx, y - 67 + t + h + 4]], 1.2, 1.2, k); c.fillStyle = k; c.fillRect(bx - 3.2, y - 67 + t, 6.4, h); }); person(c, x - 26, y + 15, 28, "#e0a02e", "#34495e", 95); person(c, x - 2, y + 17, 27, "#b04a6a", "#3b4658", 96); person(c, x + 24, y + 15, 29, "#5b8f5a", "#3b4658", 97, 1); },
  // Republic Day: India Gate, flag flying
  (c, x, y) => { shadow(c, x + 8, y + 3, 62, 7); const S = "#e3c08a"; shape(c, rect(x - 40, y - 68, 80, 68), S, 101); shape(c, rect(x - 44, y - 76, 88, 9), lighten(S, .2), 102); shape(c, rect(x - 32, y - 84, 64, 8), S, 103); shape(c, rect(x - 20, y - 90, 40, 6), lighten(S, .15), 104); c.fillStyle = "#8fb6bd"; c.beginPath(); c.moveTo(x - 15, y); c.lineTo(x - 15, y - 38); c.arc(x, y - 38, 15, Math.PI, 0); c.lineTo(x + 15, y); c.fill(); ln(c, [[x - 15, y], [x - 15, y - 38], [x - 10, y - 49], [x, y - 53], [x + 10, y - 49], [x + 15, y - 38], [x + 15, y]], 105, 1.2, .8); stroke(c, [[x + 15, y], [x + 15, y - 38]], 4, 4, darken(S, .35), .6); for (const s of [-1, 1]) { ln(c, rect(x + s * 28 - 6, y - 40, 12, 26), 106, .8, .5, true); } tricolour(c, x + 66, y + 6, 66, 26, 107); tricolour(c, x - 64, y + 6, 50, 20, 108); },
  // Kempty Falls
  (c, x, y) => { const R: P[] = [[x - 74, y + 4], [x - 62, y - 40], [x - 40, y - 70], [x - 8, y - 78], [x + 30, y - 72], [x + 58, y - 44], [x + 74, y + 4]]; shape(c, R, "#85796a", 111); for (let i = 0; i < 14; i++) { const q = -60 + i * 9; stroke(c, [[x + q, y - 40 + hsh(i, 1, 2) * 20], [x + q - 4, y - 14], [x + q - 7, y]], 4, 1, i % 2 ? "#a99b84" : "#5f5a54", .7); } gouache(c as any, [[x - 13, y - 77], [x + 11, y - 77], [x + 12, y - 42], [x + 24, y - 36], [x + 26, y], [x - 22, y], [x - 20, y - 36], [x - 14, y - 42]], "#dcebea", { seed: 113, wob: 3, rim: "#7fa9b5", rimW: 1.2 }); for (let i = 0; i < 26; i++) { const q = (i / 25 - .5); stroke(c, [[x + q * 20, y - 76 + hsh(i, 2, 1) * 10], [x + q * 26, y - 44], [x + 2 + q * 42, y - 30], [x + 2 + q * 46, y - 1]], 1.6, .8, i % 3 ? "#ffffff" : "#8dbac6", .85); } gouache(c as any, [[x - 52, y + 2], [x - 20, y - 6], [x + 30, y - 6], [x + 60, y + 3], [x + 34, y + 15], [x - 30, y + 15]], "#63a5b0", { seed: 115, wob: 4, rim: "#2f5f6d", rimW: 1.4, tex: { cols: ["#eef7f3", "#3f8495"], n: 50, len: 20, w: 2, ang: 0, jit: .1, a: .55 } }); deodar(c, x - 68, y + 8, 52, 117); deodar(c, x + 74, y + 8, 46, 118); },
  // Research: terraced fields, a skill centre and its workers
  (c, x, y) => { for (let i = 0; i < 6; i++) { const ty = y - 44 + i * 11, w = 46 + i * 9, k = ["#a9b45f", "#d1b45a", "#8ba658", "#c2bd68", "#7c9c52", "#d6c070"][i]; poly(c, [[x - w, ty + 3], [x - w * .4, ty - 4], [x + w * .3, ty - 1], [x + w, ty - 5], [x + w + 6, ty + 8], [x + w * .3, ty + 11], [x - w * .4, ty + 9], [x - w - 6, ty + 13]], k, 121 + i); ln(c, [[x - w - 6, ty + 13], [x - w * .4, ty + 9], [x + w * .3, ty + 11], [x + w + 6, ty + 8]], 131 + i, 1.5, .8); } house(c, x - 30, y - 34, 48, 24, "#f3e3c0", "#3f7c74", 138, 2); person(c, x + 40, y + 2, 25, "#b04a6a", "#7a4a35", 141); person(c, x - 50, y + 8, 26, "#3f7c9a", "#5a4535", 142); person(c, x + 10, y + 12, 26, "#d98b2b", "#3b4658", 143); },
  // Today: the school again, more children, prayer flags over the top
  (c, x, y) => { bunting(c, [x - 84, y - 42], [x + 84, y - 52], 16, 15, 151); ln(c, [[x - 84, y + 2], [x - 84, y - 43]], 152, 1.8, 1); ln(c, [[x + 84, y + 4], [x + 84, y - 53]], 153, 1.8, 1); ["#c9452f", "#3f7c9a", "#e0a02e", "#5b8f5a", "#b04a6a", "#34597a", "#d98b2b", "#4f8f93", "#c9452f", "#5b8f5a"].forEach((k, i) => person(c, x - 62 + i * 14, y - 3 + (i % 3) * 7, 24 + (i * 7) % 6, k, "#3b4658", 160 + i, i % 3 === 0 ? 1 : 0)); },
  // 2027: an empty camp, a fire still warm
  (c, x, y) => { shadow(c, x, y + 3, 46, 6); shape(c, [[x - 40, y], [x - 4, y - 42], [x + 12, y]], "#e9a23a", 171); shape(c, [[x - 4, y - 42], [x + 44, y - 4], [x + 12, y]], "#b8702a", 172); shape(c, [[x - 20, y], [x - 5, y - 30], [x - 2, y]], "#4a3128", 173, false); for (let i = 0; i < 4; i++) stroke(c, [[x + 56 + i * 5, y + 8], [x + 70 - i * 5, y + 1]], 3, 2.4, "#6a4a3a"); stroke(c, [[x + 64, y + 4], [x + 60, y - 6], [x + 65, y - 16]], 9, .6, "#ef8b2c"); stroke(c, [[x + 65, y + 4], [x + 67, y - 3], [x + 65, y - 10]], 5, .5, "#ffd970"); },
];

// ---------------------------------------------------------------- the four sheets
export function sky(k: number) { const w = 2600, [e, c] = canvas(w, k), im = c.getImageData(0, 0, e.width, e.height), d = im.data;
  const A = hex("#c9dcdc"), B = hex("#f6e9c8"), D = hex("#f5d6a2"), Pp = hex("#f6efdd");
  for (let y = 0; y < e.height; y++) for (let x = 0; x < e.width; x++) { const X = x / k, Y = y / k, n = fb(X * .0035, Y * .009, 3, 4), g = (vn(X * .7, Y * .7, 8) - .5) * 5; let t = ss(20, 430, Y + (n - .5) * 260), s = Math.exp(-Math.pow((X - 420) / 620, 2) - Math.pow((Y - 330) / 230, 2)); const cl = ss(.54, .68, fb(X * .004 + 3, Y * .015, 14, 4)) * ss(420, 120, Y) * .8, o = (y * e.width + x) * 4; for (let z = 0; z < 3; z++) { let v = A[z] + (B[z] - A[z]) * t; v += (D[z] - v) * s * .85; v += (Pp[z] + 6 - v) * cl; d[o + z] = v + g; } d[o + 3] = 255; }
  c.putImageData(im, 0, 0);
  // the sun is paper left light, with a loose ring of brush drags
  const sun = c.createRadialGradient(420, 300, 10, 420, 300, 190); sun.addColorStop(0, "rgba(255,246,214,.95)"); sun.addColorStop(.24, "rgba(255,240,196,.85)"); sun.addColorStop(.3, "rgba(255,226,160,.4)"); sun.addColorStop(1, "rgba(255,226,160,0)"); c.fillStyle = sun; c.fillRect(200, 80, 440, 440);
  // a skein of birds
  [[980, 150], [1012, 140], [1040, 152], [1068, 138], [1100, 156], [1900, 120], [1930, 130], [1956, 116]].forEach(([x, y], i) => { stroke(c as any, [[x - 9, y - 4], [x - 4, y - 6], [x, y]], .6, 1.8, "#55606a", .75); stroke(c as any, [[x, y], [x + 4, y - 6], [x + 10, y - 5 + i % 2]], 1.8, .6, "#55606a", .75); });
  return e; }
export function far(k: number) { const w = 2900, [e, c] = canvas(w, k);
  const T: P[] = [[130, 300], [330, 235], [540, 300], [760, 190], [930, 265], [1160, 215], [1390, 290], [1590, 180], [1780, 262], [2000, 225], [2230, 285], [2440, 200], [2660, 270], [2830, 230]], D: P[] = T.slice(1).map((t, i) => [(T[i][0] + t[0]) / 2 + (i % 2 ? 18 : -14), Math.max(T[i][1], t[1]) + 50 + (i * 37) % 40]);
  const all = [[-20, 380] as P, ...T, ...D, [w + 20, 360] as P].sort((a, b) => a[0] - b[0]); const ridge = rough(all, 22, 5);
  range(e, c, k, { ridge, tops: T, dips: D, seed: 40, snow: 330, low: 560, rib: 26, pal: { snowL: "#fbf5e6", snowS: "#b4c6d6", rockL: "#a9b4bd", rockM: "#94a5b5", rockS: "#7f95aa", lowL: "#a8bcc0", lowS: "#8fa9b3" }, haze: ["#f0e3c4", 230, 500] });
  c.globalAlpha = 1; for (let i = 0; i < all.length - 1; i++) pencil(c as any, { pts: ridge.filter(p => p[0] >= all[i][0] - 1 && p[0] <= all[i + 1][0] + 1), seed: 300 + i, w: 1.1, a: .5, per: 2, col: "#66788a" });
  return e; }
export function mid(k: number) { const w = 3700, [e, c] = canvas(w, k);
  // three forested ridges, each nearer one darker and greener; mist lies between them
  ([[430, 70, "#9fb9b4", 21, 20], [505, 62, "#7fa39a", 22, 27], [585, 50, "#5f8b7c", 23, 36]] as [number, number, string, number, number][]).forEach(([y0, amp, col, s, th], q) => {
    const R: P[] = []; for (let x = -20; x <= w + 20; x += 8) R.push([x, y0 - (fb(x * .0042, q * 9, s, 3) - .35) * amp * 2.6]);
    const r = rng(s); // tree-line first, standing on the ridge
    R.forEach(([x, y], i) => { const n = vn(x * .012, 3, s + 4); if (n > .3 && r() < .95) deodar(c, x + r() * 6, y + 5, th * (.55 + r() * .6) * (.7 + n * .5), s * 1000 + i, col); });
    gouache(c as any, [...R, [w + 20, H], [-20, H]], col, { seed: s, tex: { cols: [lighten(col, .18), darken(col, .1)], n: 2400, len: 46, w: 5, ang: 1.1, jit: .9, a: .2 } });
    for (let i = 0; i < 1100; i++) { const x = r() * w, j = Math.min(R.length - 1, Math.round((x + 20) / 8)), y = R[j][1] + 12 + r() * 90; if (vn(x * .01, y * .02, s + 7) > .45) deodar(c, x, y + th * .5, th * (.5 + r() * .5), s * 2000 + i, mix(col, "#3b6257", .18)); }
    const g = c.createLinearGradient(0, y0 + 10, 0, y0 + 110); g.addColorStop(0, "rgba(240,230,203,0)"); g.addColorStop(1, `rgba(240,230,203,${.75 - q * .2})`); c.fillStyle = g; c.fillRect(0, y0 + 10, w, H); });
  return e; }
export function main(k: number) { const { route, pos, valleys, W } = GEO, w = W, [e, c] = canvas(w, k);
  const r = rng(77), dips: P[] = [...valleys, [pos[pos.length - 1][0] + 190, 630]];
  const topAt = range(e, c, k, { ridge: route, tops: pos, dips, seed: 60, snow: 92, low: 560, rib: 34, cap: (i) => .7 + (560 - (pos[i]?.[1] ?? 480)) / 240, pal: { snowL: "#fffaf0", snowS: "#a3bcd6", rockL: "#c0ab8e", rockM: "#8f8b8a", rockS: "#5d6c80", lowL: "#a3ab62", lowS: "#527a5a" } });
  // pencil over the paint: the skyline, then each arete
  for (let i = 0; i < route.length - 1; i += 3) ln(c, route.slice(i, i + 4), 500 + i, 1.9, .95);
  pos.forEach((p, i) => { for (let q = 0; q < 7; q++) { const s = q % 2 ? -1 : 1, x = p[0] + s * (14 + q * 9) + 8, y = Math.max(topAt(x) + 6, p[1] + 20 + q * 12), l = 26 + r() * 34; ln(c, [[x, y], [x + s * l * .18 + 3, y + l * .5], [x + s * l * .5, y + l]], 900 + i * 10 + q, .9, .5); } });
  // the trail: pale trodden earth just under the skyline
  const tr = route.map(([x, y]) => [x, y + 2.5] as P); for (let i = 0; i < tr.length - 1; i++) { const a = tr[i], b = tr[i + 1]; stroke(c as any, [a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 1], b], 3.4, 3.4, "#ecd5a2", .8); }
  // foothills in front: meadows that dip between the mountains, with a shelf for each landmark
  const base = (x: number) => 622 + (fb(x * .006, 1, 70, 3) - .5) * 56, shelf = valleys.map((v, i) => [i ? v[0] : 205, Math.min(628, Math.max(v[1] + 50, 604))] as P);
  const M: P[] = []; for (let x = -20; x <= w + 20; x += 6) { let y = base(x); shelf.forEach(([sx, sy]) => { const t = ss(190, 60, Math.abs(x - sx)); y += (sy - 24 - y) * t; }); M.push([x, x < 330 || x > pos[pos.length - 1][0] + 150 ? y : Math.max(y, topAt(x) + 14)]); }
  const mAt = (x: number) => M[clamp(Math.round((x + 20) / 6), 0, M.length - 1)][1];
  const wood = (n: number, lo: number, hi: number, h0: number, h1: number, s: number, col: string) => { const R = rng(s), q: [number, number, number, number][] = []; for (let i = 0; i < n; i++) { const x = R() * w, y = mAt(x) + lo + R() * (hi - lo); if (shelf.some(([sx, sy]) => Math.abs(x - sx) < 104 && y > sy - 70 && y < sy + 34)) continue; if (vn(x * .011, y * .012, s) < .44) continue; if (y - h1 < topAt(x) - 4) continue; q.push([x, y, h0 + (h1 - h0) * clamp((y - mAt(x) - lo) / (hi - lo)) * (.8 + R() * .4), i]); } q.sort((a, b) => a[1] - b[1]).forEach(([x, y, h, i]) => deodar(c, x, y, h, s * 100 + i, mix(col, i % 3 ? "#5f8a55" : "#2f5548", hsh(i, 1, s) * .45))); };
  wood(900, -75, 6, 15, 27, 81, "#4b7460");
  gouache(c as any, [...M, [w + 20, H], [-20, H]], "#93a557", { seed: 82, tex: { cols: ["#b8bd6a", "#74934f", "#c9c47a", "#668a50"], n: 9000, len: 34, w: 4, ang: .12, jit: .6, a: .4 }, mottle: { cols: ["#6c8c4c", "#b9be70"], n: 1500, r: 9, a: .22, freq: .01 } });
  ln(c, M.filter((_, i) => i % 5 === 0), 83, 1.2, .5);
  { const g = c.createLinearGradient(0, 640, 0, 880); g.addColorStop(0, "rgba(38,82,68,0)"); g.addColorStop(1, "rgba(28,70,64,.72)"); c.fillStyle = g; c.fillRect(0, 640, w, 260); }
  const lm = LM.filter((_, i) => i !== 2); // no stop uses the tarn any more
  shelf.forEach(([x, y], i) => lm[i](c, x, y));
  wood(620, 46, 120, 34, 62, 84, "#3f6a52"); wood(520, 120, 250, 60, 96, 85, "#2f5a4b");
  for (let i = 0; i < 1500; i++) { const x = r() * w, y = mAt(x) + 10 + r() * r() * 190; if (shelf.some(([sx, sy]) => Math.abs(x - sx) < 96 && y > sy - 60 && y < sy + 22)) continue; tuft(c, x, y, 5 + (y - 560) * .03, r, "#7d9a50"); if (i % 9 === 0) { c.fillStyle = ["#fff6e0", "#f2b53a", "#d9694a"][i % 3]; c.beginPath(); c.arc(x + 3, y - 7, 1.9, 0, 7); c.fill(); } }
  return e; }
(window as any).ART = { sky, far, mid, main };
// shared with delhi.ts
export { range, rough, deodar, tuft, poly, ln, shape, rect, house, shadow, person, tricolour, LM, ss, rng, vn, fb, hex, canvas, clamp, H };

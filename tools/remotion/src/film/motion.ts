// Measured motion vocabulary for Remotion (after tools/skills/motionmaxxing/references/motion.md, Apache-2.0).
// The 12 eases as plain t -> value functions, a keyframed camera, and helpers for "arrive from oversize" and presses.
import { interpolate } from "remotion";

const clamp = (t: number) => Math.max(0, Math.min(1, t));
export const E = {
  cruise: (t: number) => t,                                   // drift, camera creep, counters
  glide: (t: number) => 1 - Math.pow(1 - t, 1.7),             // all-purpose medium lands
  softInOut: (t: number) => (1 - Math.cos(Math.PI * t)) / 2,  // opacity, ground/colour ramps
  softLand: (t: number) => 1 - Math.pow(1 - t, 3),            // text rises, panels slide, camera tails
  gentleIn: (t: number) => Math.pow(t, 2.07),                 // exits, slow push into a cut
  snapSettle: (t: number) => 1 - Math.pow(1 - t, 6),          // hero / CTA entries
  whip: (t: number) => 1 - Math.pow(1 - t, 2.5),              // big fast moves (7-8 f)
  accelExit: (t: number) => Math.pow(t, 2.6),                 // leaving: peak speed at the end
  crashOut: (t: number) => Math.pow(t, 4),                    // pull-offs ending in a hard cut
  popOver: (t: number) => { const c1 = 0.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }, // late lean past the mark
  crashIn: (t: number) => (t < 0.27 ? 1.18 * (1 - Math.pow(1 - t / 0.27, 2)) : 1 + 0.18 * Math.pow(1 - (t - 0.27) / 0.73, 2) * Math.cos(((t - 0.27) / 0.73) * Math.PI * 0.5)), // slam: touch, pass, relax
};
export type Ease = keyof typeof E;

// progress of a move that starts at frame s and lasts d frames
export const mv = (f: number, s: number, d: number, ease: Ease = "softLand") => E[ease](clamp((f - s) / d));

// Keyframed value: keys = [frame, value, easeIntoThisKey]. Linear-in-log for scale with log=true (constant octave rate).
export type Key = [number, number, Ease?];
export const track = (f: number, keys: Key[], log = false) => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [f1, v1, e] = keys[i]; const [f0, v0] = keys[i - 1];
    if (f <= f1) {
      const p = E[e ?? "softInOut"](clamp((f - f0) / Math.max(1, f1 - f0)));
      return log ? Math.exp(Math.log(v0) + (Math.log(v1) - Math.log(v0)) * p) : v0 + (v1 - v0) * p;
    }
  }
  return keys[keys.length - 1][1];
};

// Arrive from oversize (R3.6): scale from `from` down to 1, never grow from zero. Returns {s, o}.
export const arrive = (f: number, s: number, d = 11, from = 1.6, ease: Ease = "snapSettle") => {
  const p = mv(f, s, d, ease);
  return { s: from + (1 - from) * p, o: clamp((f - s) / 3) };
};

// Physical press (R12): squash 2-3 f at frame s, target answers a frame later.
export const press = (f: number, s: number) => (f < s || f > s + 7 ? 1 : f < s + 3 ? 1 - 0.12 * ((f - s) / 3) : 0.88 + 0.12 * mv(f, s + 3, 4, "glide"));

// Micro drift so no frame is dead (R1.12 / R6.14): ~1 px per frame.
export const drift = (f: number, seed = 0, amp = 6) => ({ x: Math.sin(f / 47 + seed) * amp, y: Math.cos(f / 61 + seed * 2) * amp * 0.7 });

export const lerpColor = (a: string, b: string, p: number) => {
  const h = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const A = h(a), B = h(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * p)).join(",")})`;
};
export const sec = (s: number) => Math.round(s * 30);
export { interpolate };

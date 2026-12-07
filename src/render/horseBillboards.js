import { horseRigFor, outOfView } from '../world/horseRig.js';
import { isStandingHorseFlat, standingHorseSeed, standingHorseYaw } from '../world/standingHorses.js';
import { strangerHorseLook } from '../systems/horse/horseCoats.js';

const placements = new WeakMap();
const originZero = [0, 0, 0];

export function releaseHorseBillboard(batch) {
  const entry = placements.get(batch);
  if (!entry) return;
  for (const p of entry.horses) if (p.horse) entry.rig.release(p.horse);
  placements.delete(batch);
}

/** Keep placements for classic horse flats, including grouped room and dungeon flats. */
export function rememberHorseBillboard(batch, centers, count = centers.length) {
  const hcc = batch.archive === 'hcc' && /^(?:h\d+|w\d+#\d+)(?:~\d+)?$/.test(batch.record);
  if (!hcc && !isStandingHorseFlat(batch.archive, batch.record)) return;
  const prior = placements.get(batch);
  if (prior?.horses.length === count) {
    for (let i = 0; i < count; i++) prior.horses[i].base = [...centers[i]];
    return;
  }
  releaseHorseBillboard(batch);
  placements.set(batch, {
    rig: null,
    hcc,
    horses: centers.slice(0, count).map((base, i) => ({
      base: [...base], at: [0, 0, 0], scale: batch._scales?.[i] ?? 1, horse: null, stamp: 0,
    })),
  });
}

export function drawHorseBillboards(renderer, batches) {
  let remaining = null;
  const { _proj: proj, _view: view, _camPos: eye } = renderer;
  if (!proj || !view) return batches;
  const now = performance.now();
  for (let i = 0; i < batches.length; i++) {
    const batch = batches[i], entry = placements.get(batch);
    if (!entry || batch.castOnly) {
      remaining?.push(batch);
      continue;
    }
    const rig = entry.rig ??= horseRigFor(renderer);
    if (!rig.ready()) {
      rig.load();
      remaining?.push(batch);
      continue;
    }
    remaining ??= batches.slice(0, i);
    const origin = batch.origin ?? originZero;
    const hint = entry.hcc ? batch.horseVisual : null;
    const dyedLook = entry.hcc ? Number(String(batch.record).split('~')[1]) : 0;
    for (const p of entry.horses) {
      for (let axis = 0; axis < 3; axis++) p.at[axis] = p.base[axis] + origin[axis];
      const scale = hint?.scale ?? p.scale;
      if (outOfView([p.at[0], p.at[1] + scale, p.at[2]], 2 * scale, view, proj)) continue;
      if (!p.horse) {
        const key = p.at.map(v => Math.round(v * 100)).join(',');
        p.horse = rig.horse(standingHorseSeed(key));
        p.yaw = standingHorseYaw(key);
        p.look = strangerHorseLook(key);
      }
      const dt = Math.min(.1, (now - p.stamp) / 1000);
      p.stamp = now;
      const yaw = hint?.yaw ?? p.yaw;
      const look = hint?.look ?? (dyedLook || p.look);
      rig.step(p.horse, { feet: p.at, yaw, speed: 0, dt, look });
      if (scale !== 1) rig.place(p.horse, p.at, yaw, scale);
      rig.draw(p.horse, renderer.gl.canvas, { proj, view, eye });
    }
  }
  return remaining ?? batches;
}

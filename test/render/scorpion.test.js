import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MobileUnit, MOBILE_GIANT_SCORPION } from '../../src/characters/mobile/mobileUnit.js';
import { ENEMY_BASICS } from '../../src/characters/enemy/enemyBasics.js';
import { scorpionPose } from '../../src/render/scorpion.js';
import clips from '../../src/assets/scorpion/clips.json' with { type: 'json' };

test('each scorpion gesture reaches contact on the classic damage marker', () => {
  const m = new MobileUnit(MOBILE_GIANT_SCORPION, ENEMY_BASICS[MOBILE_GIANT_SCORPION], () => 4, () => .5);
  const foe = { mobile: m };
  for (const clip of ['PinchLeft', 'PinchRight', 'Sting']) {
    m._change('attack');
    assert.equal(scorpionPose(foe, 0).clip, clip);
    const anim = m._anims()[m.orientation];
    m._stepFrame(anim);
    m._hold = m._underHold = true;
    m._stepFrame(anim);
    const start = clips[clip][0];
    assert.equal(scorpionPose(foe, 0).frame, start + m.groundKeys[1]);
    assert.equal(m.doMeleeDamage, false);
    m._hold = false;
    m._stepFrame(anim);
    assert.equal(m.doMeleeDamage, true);
    assert.equal(scorpionPose(foe, 0).frame, start + m.groundKeys[2]);
    m.doMeleeDamage = false;
    while (m.state === 'attack') m._stepFrame(anim);
    assert.equal(m.doMeleeDamage, false);
  }
});

test('the scorpion anticipates, reaches its drawn contact on the base tick, and recovers', () => {
  for (const [variant, contactFrame] of [[0, 20], [1, 20], [2, 24]]) {
    const m = new MobileUnit(MOBILE_GIANT_SCORPION, ENEMY_BASICS[MOBILE_GIANT_SCORPION], () => 4, () => .5);
    m.meleeSeq = variant;
    m._change('attack');
    const foe = { mobile: m };
    const first = scorpionPose(foe, 0).frame;
    for (let tick = 1; tick <= 72; tick++) {
      m.update(1/120 + 1e-8, {}, 0, [0,0,0], [0,0,5]);
      assert.equal(m.meleeSeq, variant + Number(tick >= 24));
      if (tick === 6) {
        const moving = scorpionPose(foe, 50).frame;
        assert.ok(moving > first && moving < first + m.groundKeys[1]);
      }
      if (tick === 24) assert.ok(Math.abs(scorpionPose(foe, 200).frame - first - contactFrame) < .001);
    }
    assert.equal(m.state, 'idle');
  }
});

test('scorpion corpse carries the same pose across its reaction and stays settled', () => {
  const foe = {dead:true};
  assert.equal(scorpionPose(foe, 1000).clip, 'Fatal');
  assert.equal(scorpionPose(foe, 1300).frame, clips.Death[0]);
  assert.equal(scorpionPose(foe, 5000).frame, clips.Death[0] + clips.Death[1]-1);
  const dir = new URL('../../src/assets/scorpion/', import.meta.url);
  const glb = readFileSync(new URL('scorpion.glb',dir));
  const doc = JSON.parse(glb.subarray(20, 20 + glb.readUInt32LE(12)));
  const stride = 12*(1+doc.skins[0].joints.length);
  const bytes = readFileSync(new URL('poses.bin',dir));
  const palette = new Float32Array(bytes.buffer,bytes.byteOffset,bytes.byteLength/4);
  const end = clips.Fatal[0]+clips.Fatal[1]-1;
  for (let i=0; i<stride; i++) {
    assert.ok(Math.abs(palette[end*stride+i]-palette[clips.Death[0]*stride+i]) < 1e-5);
  }
});


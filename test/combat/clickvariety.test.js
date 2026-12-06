import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PlayerWeapon, SWING_MODS } from '../../src/combat/playerWeapon.js';

test('click attacks roll the same six strikes independently, including repeated damage modifiers', () => {
  const pw = new PlayerWeapon();
  pw._attack = () => true;
  const strikes = Array.from({ length: 6 }, (_, index) => pw.clickAttack(() => (index + 0.5) / 6));
  assert.deepEqual(strikes, ['StrikeUp', 'StrikeLeft', 'StrikeRight', 'StrikeDownLeft', 'StrikeDown', 'StrikeDownRight']);
  const repeated = Array.from({ length: 4 }, () => pw.clickAttack(() => 0.99));
  assert.deepEqual(repeated.map(strike => SWING_MODS[strike]), Array(4).fill(SWING_MODS.StrikeDownRight));
  assert.ok(repeated.every(strike => strike === 'StrikeDownRight'));
});

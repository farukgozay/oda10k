import test from 'node:test';
import assert from 'node:assert/strict';
import { TOUR_STEPS } from '../js/ui/tour-steps.js';

test('tur beş sekmenin hepsini gezer, dağda başlar ve biter', () => {
  assert.deepEqual([...new Set(TOUR_STEPS.map((s) => s.route))].sort(), ['analiz', 'ben', 'dag', 'deneme', 'tuzak']);
  assert.equal(TOUR_STEPS[0].route, 'dag');
  assert.equal(TOUR_STEPS.at(-1).route, 'dag');
});

test('her adımın başlığı, hedefi ve eksiksiz metni var', () => {
  for (const { title, target, text } of TOUR_STEPS) {
    assert.ok(title && target);
    assert.ok(text.length > 40 && text.length < 330, title);
    assert.doesNotMatch(text, /undefined|NaN|null/);
  }
});

import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { murtiSwipeStep } from '../src/lib/murti-navigation.ts';

test('left and right swipes navigate in opposite directions', () => {
  assert.equal(murtiSwipeStep(-90, 8), 1);
  assert.equal(murtiSwipeStep(90, -8), -1);
});
test('taps, short drags and vertical page scrolling do not navigate', () => {
  for (const [dx, dy] of [[0, 0], [44, 0], [-44, 0], [20, 120], [-60, 90], [70, 50]]) {
    assert.equal(murtiSwipeStep(dx, dy), 0);
  }
});
test('a deliberate horizontal swipe works in either vertical direction', () => {
  assert.equal(murtiSwipeStep(-80, -25), 1);
  assert.equal(murtiSwipeStep(80, 25), -1);
});

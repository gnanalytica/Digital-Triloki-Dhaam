import assert from 'node:assert/strict';
import { test } from 'node:test';
import { galleryScrollTarget } from '../src/lib/gallery-scroll.ts';

test('gallery controls move by one frame, clamp at the ends and wrap', () => {
  assert.equal(galleryScrollTarget(0, 900, 380, 1), 380);
  assert.equal(galleryScrollTarget(380, 900, 380, -1), 0);
  assert.equal(galleryScrollTarget(760, 900, 380, 1), 900);
  assert.equal(galleryScrollTarget(900, 900, 380, -1), 760);
  assert.equal(galleryScrollTarget(400, 900, 380, 1), 760);
  assert.equal(galleryScrollTarget(400, 900, 380, -1), 380);
  assert.equal(galleryScrollTarget(380.4, 900, 380, -1), 0);
  assert.equal(galleryScrollTarget(900, 900, 380, 1), 0);
  assert.equal(galleryScrollTarget(0, 900, 380, -1), 900);
  assert.equal(galleryScrollTarget(0, 0, 380, 1), 0);
});

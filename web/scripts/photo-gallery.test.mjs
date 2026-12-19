import assert from 'node:assert/strict';
import { test } from 'node:test';
import { movePhotoOffset, photoGalleryCopies, wrapPhotoOffset } from '../src/lib/photo-gallery.ts';

test('photo strip wraps continuously and fills the viewport at the boundary', () => {
  assert.equal(wrapPhotoOffset(1210, 1200), 10);
  assert.equal(wrapPhotoOffset(-300, 1200), 900);
  assert.equal(photoGalleryCopies(1100, 1200), 3);
  assert.equal(photoGalleryCopies(1100, 400), 5);
});

test('photo arrows move to adjacent frames and wrap in both directions', () => {
  assert.equal(movePhotoOffset(0, 300, 4, -1), 900);
  assert.equal(movePhotoOffset(900, 300, 4, 1), 0);
  assert.equal(movePhotoOffset(320, 300, 4, 1), 600);
  assert.equal(movePhotoOffset(320, 300, 4, -1), 300);
  assert.equal(movePhotoOffset(300.4, 300, 4, -1), 0);
});

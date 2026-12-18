import assert from 'node:assert/strict';
import { test } from 'node:test';
import { adjacentSangamIndex, adjacentVideoIndex, SANGAM_VIDEOS } from '../src/lib/sangam-videos.ts';

test('advances through all supplied videos and loops in both directions', () => {
  const expected = [
    'qUuliSuiupg', 'O1-VO-RYVks', 'g730YUlJMRY', 'YQnuTHujHhM', 'E50Jrtjvw8E',
    'XQgmmxCr0gs', 'xjgPeApbx_M', 'IB-p0o2Kx_k', '98eBFOuFZOk', 'tibht9IXtF0',
    'pTmo0eQhIVM', '0UGTzMjJAb8', 'FM5toTNkMZ4', 'z6rJZnpN28g', 'I97idNzLqKg',
  ];
  let index = 0;
  for (const id of expected) {
    assert.equal(SANGAM_VIDEOS[index], id);
    index = adjacentSangamIndex(index, 1);
  }
  assert.equal(index, 0);
  assert.equal(SANGAM_VIDEOS[adjacentSangamIndex(index, -1)], expected.at(-1));
});

test('wraps a three-video playlist in both directions', () => {
  assert.equal(adjacentVideoIndex(0, -1, 3), 2);
  assert.equal(adjacentVideoIndex(2, 1, 3), 0);
  assert.equal(adjacentVideoIndex(0, 1, 3), 1);
});

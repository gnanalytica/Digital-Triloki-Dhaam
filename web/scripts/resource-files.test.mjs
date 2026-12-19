import test from 'node:test';
import assert from 'node:assert/strict';
import { uniqueResources } from '../src/lib/resource-files.ts';

test('identical documents appear once even across different folders and names', () => {
  const first = { href: '/hindi/alphabet.pdf', contentHash: 'same-content' };
  const duplicate = { href: '/books/letters.pdf', contentHash: 'same-content' };
  const other = { href: '/books/gita.pdf', contentHash: 'different-content' };
  assert.deepEqual(uniqueResources([first, duplicate, other]), [first, other]);
  assert.deepEqual(uniqueResources([duplicate, other], ['same-content']), [other]);
  assert.equal(duplicate.href, '/books/letters.pdf');
});
test('distinct documents and unhashed image resources remain available', () => {
  const files = [{ href: '/a.pdf', contentHash: 'a' }, { href: '/a.png' }, { href: '/b.png' }];
  assert.deepEqual(uniqueResources(files), files);
});

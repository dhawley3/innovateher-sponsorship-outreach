const test = require('node:test');
const assert = require('node:assert/strict');
const { parsePersonKeyList_ } = require('./loadSrc')('PurdueOnlyTeammates.js');

test('splits a comma-separated list and lowercases/trims each entry', () => {
  assert.deepEqual(Array.from(parsePersonKeyList_('Drew, RUCHIRA ,Ria')), ['drew', 'ruchira', 'ria']);
});

test('drops empty entries from stray commas', () => {
  assert.deepEqual(Array.from(parsePersonKeyList_('drew,,ria,')), ['drew', 'ria']);
});

test('returns an empty list for empty/missing input', () => {
  assert.deepEqual(Array.from(parsePersonKeyList_('')), []);
  assert.deepEqual(Array.from(parsePersonKeyList_(null)), []);
  assert.deepEqual(Array.from(parsePersonKeyList_(undefined)), []);
});

test('handles a single name with no commas', () => {
  assert.deepEqual(Array.from(parsePersonKeyList_('Drew')), ['drew']);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getNextTabIndex,
} from './tabKeys';

test('getNextTabIndex reverses ArrowLeft and ArrowRight correctly in RTL', () => {
  assert.equal(getNextTabIndex(0, 4, 'ArrowLeft', 'rtl'), 1);
  assert.equal(getNextTabIndex(3, 4, 'ArrowLeft', 'rtl'), 0);
  assert.equal(getNextTabIndex(0, 4, 'ArrowRight', 'rtl'), 3);
  assert.equal(getNextTabIndex(2, 4, 'ArrowRight', 'rtl'), 1);
  assert.equal(getNextTabIndex(2, 4, 'Home', 'rtl'), 0);
  assert.equal(getNextTabIndex(0, 4, 'End', 'rtl'), 3);
  assert.equal(getNextTabIndex(0, 4, 'Enter', 'rtl'), null);
});

test('getNextTabIndex follows standard LTR direction when dir is ltr', () => {
  assert.equal(getNextTabIndex(0, 4, 'ArrowRight', 'ltr'), 1);
  assert.equal(getNextTabIndex(0, 4, 'ArrowLeft', 'ltr'), 3);
});

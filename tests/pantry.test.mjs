import test from 'node:test';
import assert from 'node:assert/strict';
import { expiryStatus, localDate, migratePantry } from '../src/data/pantry.ts';

test('migration preserves on-hand items without importing shopping reminders or amounts', () => {
  const rice = { id: 1, name: 'Rice', category: 'Dry Goods' };
  const old = [
    { ...rice, quantity: '1kg', inStock: true },
    { id: 2, name: 'Milk', inStock: false },
  ];
  assert.deepEqual(migratePantry(old), [rice]);
  assert.equal(old[0].quantity, '1kg');
});

test('expiry uses local calendar days, including today and the next three days', () => {
  const now = new Date(2026, 11, 30, 23, 59);
  assert.equal(localDate(now), '2026-12-30');
  assert.equal(expiryStatus(undefined, now), 'undated');
  assert.equal(expiryStatus('2026-12-29', now), 'expired');
  assert.equal(expiryStatus('2026-12-30', now), 'soon');
  assert.equal(expiryStatus('2027-01-02', now), 'soon');
  assert.equal(expiryStatus('2027-01-03', now), 'later');
});

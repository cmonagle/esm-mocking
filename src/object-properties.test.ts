import { it } from 'node:test';
import assert from 'node:assert';
import { math } from './object-properties.ts';

it('mocks object methods with t.mock.method', (t) => {
  // Mock the method on the object
  t.mock.method(math, 'sum', () => 999);

  // Calls to the method now return the mocked value
  const result = math.sum(2, 3);
  assert.strictEqual(result, 999);
});

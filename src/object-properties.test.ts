import { it, mock } from 'node:test';
import assert from 'node:assert';
import { math } from './object-properties.ts';
import { usesObjectProperties } from './index.ts';

it('mocks object methods with t.mock.method', (t) => {
  const sumMock = mock.fn(() => 999);
  const multiplyMock = mock.fn(() => 888);

  // Mock the methods on the object
  t.mock.method(math, 'sum', sumMock);
  t.mock.method(math, 'multiply', multiplyMock);

  // Call through another layer - the mock still works
  usesObjectProperties(2, 3);

  // Verify the mocks were called
  assert.strictEqual(sumMock.mock.callCount(), 1);
  assert.strictEqual(multiplyMock.mock.callCount(), 1);
});

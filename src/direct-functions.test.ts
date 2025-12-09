import { it, mock } from 'node:test';
import assert from 'node:assert';

it('mocks direct exports with t.mock.module', async (t) => {
  const sumMock = mock.fn(() => 999);
  const multiplyMock = mock.fn(() => 888);

  // Mock the module BEFORE importing it
  // Must provide all exports that will be imported
  t.mock.module('./direct-functions.ts', {
    namedExports: {
      sum: sumMock,
      multiply: multiplyMock,
    },
  });

  // Import AFTER mocking
  const { usesDirectFunctions } = await import('./index.ts');

  // Call through another layer - the mock still works
  usesDirectFunctions(2, 3);

  // Verify the mocks were called
  assert.strictEqual(sumMock.mock.callCount(), 1);
  assert.strictEqual(multiplyMock.mock.callCount(), 1);
});

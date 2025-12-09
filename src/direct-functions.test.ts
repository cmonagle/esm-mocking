import { it } from 'node:test';
import assert from 'node:assert';

it('mocks direct exports with t.mock.module', async (t) => {
  // Mock the module BEFORE importing it
  t.mock.module('./direct-functions.ts', {
    namedExports: {
      sum: () => 999,
    },
  });

  // Import AFTER mocking
  const { sum } = await import('./direct-functions.ts');

  // Calls to the function now return the mocked value
  assert.strictEqual(sum(2, 3), 999);
});

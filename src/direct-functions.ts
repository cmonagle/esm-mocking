// Direct function exports - requires t.mock.module() to mock
// Needs Node 24.9+ and --experimental-test-module-mocks flag
export function sum(a: number, b: number): number {
  return a + b;
}

export function multiply(a: number, b: number): number {
  return a * b;
}

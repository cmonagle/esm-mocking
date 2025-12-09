// Export as object properties - can be mocked with t.mock.method()
// Works in Node 24+ without experimental flags
export const math = {
  sum(a: number, b: number): number {
    return a + b;
  },

  multiply(a: number, b: number): number {
    return a * b;
  }
};

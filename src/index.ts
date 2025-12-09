import { sum, multiply } from './direct-functions.ts';
import { math } from './object-properties.ts';

// Demonstrates that mocks work through layers - when we mock the underlying
// functions, calls made through this wrapper will use the mocked versions
export function usesDirectFunctions(a: number, b: number): { sum: number; product: number } {
  return {
    sum: sum(a, b),
    product: multiply(a, b)
  };
}

export function usesObjectProperties(a: number, b: number): { sum: number; product: number } {
  return {
    sum: math.sum(a, b),
    product: math.multiply(a, b)
  };
}

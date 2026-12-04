import { describe, it, expect } from 'vitest';
import { part1, part2 } from './solution';

describe('day03', () => {
  describe('part 1', () => {
    it.each([
      ['obbvb', 16],
      ['roygbv', 11],
      ['vbgyor', 30],
      ['vvvvvv', 35],
    ])('program %s → %i', (program, expected) => {
      expect(part1(program)).toBe(expected);
    });
  });

  it.skip('part 2', () => {
    expect(part2('')).toBe(0);
  });
});

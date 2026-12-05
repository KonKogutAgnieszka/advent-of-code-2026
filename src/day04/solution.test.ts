import { describe, it, expect } from 'vitest';
import { part1, part2 } from './solution';

describe('day04', () => {
  describe('part 1', () => {
    it.each([
      ['rgbrgbrgbr', 3],
      ['?rv', 2],
      ['o??v???y', 5],
      ['??bg?v??', 4],
      ['??b?????', 1],
      ['???', 1],
    ])('barcode %s → %i', (barcode, expected) => {
      expect(part1(barcode)).toBe(expected);
    });

    it('full example → 16', () => {
      const example = 'rgbrgbrgbr\n?rv\no??v???y\n??bg?v??\n??b?????\n???';
      expect(part1(example)).toBe(16);
    });
  });

  it.skip('part 2', () => {
    expect(part2('')).toBe(0);
  });
});

import { describe, it, expect } from 'vitest';
import { part1, part2 } from './solution';

const example = `
`;

it('part 1', () => {
  const example = '7-8\n6-9,8\n1-4,6\n5-7,6,2\n9-2,4\n3-1\n8-3';
  expect(part1(example)).toBe(6);
});

it('part 2', () => {
  const example = '7-8\n6-9,8\n1-4,6\n5-7,6,2\n9-2,4\n3-1\n8-3';
  expect(part2(example, { 1: [11, 20], 2: [10, 22], 3: [12, 20] }, '7')).toBe('12,22');
});

export function part2(
  input: string,
  anchors: Record<string, [number, number]> = { 1: [47, 30], 2: [29, 59], 3: [56, 35] },
  target = '2026',
): string;

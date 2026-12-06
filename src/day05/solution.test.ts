import { describe, it, expect } from 'vitest';
import { part1, part2 } from './solution';

const example = `
`;

describe('day05', () => {
  it('part 1', () => expect(part1(example)).toBe(0));
  it.skip('part 2', () => expect(part2(example)).toBe(0));
});

it('part 2', () => {
  expect(part2('[9] [*9] [/2] [1->9] [oct] [bksp]')).toBe(35332647);
});

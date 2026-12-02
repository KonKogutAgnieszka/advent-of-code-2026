import { mkdirSync, writeFileSync, existsSync } from 'node:fs';

const arg = process.argv[2];
if (!arg) {
  console.error('Użycie: npm run new -- 3');
  process.exit(1);
}

const day = arg.padStart(2, '0');
const dir = `src/day${day}`;

if (existsSync(dir)) {
  console.error(`${dir} już istnieje`);
  process.exit(1);
}

const solution = String.raw`import { readFileSync } from 'node:fs';

const parse = (input: string) => input.trim().split(/\r?\n/);

export function part1(input: string): number {
  const lines = parse(input);
  return 0;
}

export function part2(input: string): number {
  const lines = parse(input);
  return 0;
}

if (!process.env.VITEST) {
  const input = readFileSync(new URL('./input.txt', import.meta.url), 'utf-8');
  console.log('Part 1:', part1(input));
  console.log('Part 2:', part2(input));
}
`;

const test = `import { describe, it, expect } from 'vitest';
import { part1, part2 } from './solution';

const example = \`
\`;

describe('day${day}', () => {
  it('part 1', () => expect(part1(example)).toBe(0));
  it.skip('part 2', () => expect(part2(example)).toBe(0));
});
`;

mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/solution.ts`, solution);
writeFileSync(`${dir}/solution.test.ts`, test);
writeFileSync(`${dir}/input.txt`, '');
console.log(`Utworzono ${dir}`);

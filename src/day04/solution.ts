import { readFileSync } from 'node:fs';

const parse = (input: string) => input.trim().split(/\r?\n/);

const minInstructions = (barcode: string): number => {
  for (let p = 1; p <= barcode.length; p++) {
    const instructions: string[] = new Array(p).fill('?');
    let ok = true;

    for (let i = 0; i < barcode.length; i++) {
      const char = barcode[i];
      if (char === '?') continue;

      const instructionIndex = i % p;
      if (instructions[instructionIndex] === '?') {
        instructions[instructionIndex] = char;
      } else if (instructions[instructionIndex] !== char) {
        ok = false;
        break;
      }
    }
    if (ok) return p;
  }
  return barcode.length;
};

export function part1(input: string): number {
  const lines = parse(input);
  let total = 0;
  for (const line of lines) {
    total += minInstructions(line);
  }
  return total;
}

export function part2(input: string): number {
  const lines = parse(input).join('');
  return minInstructions(lines);
}

if (!process.env.VITEST) {
  const input = readFileSync(new URL('./input.txt', import.meta.url), 'utf-8');
  console.log('Part 1:', part1(input));
  console.log('Part 2:', part2(input));
}

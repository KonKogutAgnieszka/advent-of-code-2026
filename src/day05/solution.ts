import { readFileSync } from 'node:fs';

const parse = (input: string) => input.trim().split(/\r?\n/);

const press = (value: number, button: string): number => {
  const b = button.slice(1, -1);
  if (b[0] === '*') {
    return value * Number(b.slice(1));
  }
  if (b[0] === '/') {
    return Math.floor(value / Number(b.slice(1)));
  }
  if (b === 'bksp') {
    return Math.floor(value / 10);
  }
  if (b === 'oct') {
    return Number(value.toString(8));
  }
  if (b.includes('->')) {
    const [from, to] = b.split('->');
    return Number(String(value).replaceAll(from, to));
  }

  return Number(String(value) + b);
};

export function part1(input: string): number {
  const buttons = input.trim().split(' ');
  const reachable = new Set<number>([0]);
  let current = new Set<number>([0]);

  for (let level = 0; level < 3; level++) {
    const next = new Set<number>();

    for (const value of current) {
      for (const button of buttons) {
        const result = press(value, button);
        next.add(result);
        reachable.add(result);
      }
    }

    current = next;
  }

  let total = 0;
  for (const value of reachable) {
    total += value;
  }
  return total;
}

export function part2(input: string): number {
  const buttons = input.trim().split(' ');
  const reachable = new Set<number>([0]);
  let current = new Set<number>([0]);

  while (current.size > 0) {
    const next = new Set<number>();

    for (const value of current) {
      for (const button of buttons) {
        let result = press(value, button);
        if (result > 9999) result = value;
        if (!reachable.has(result)) {
          reachable.add(result);
          next.add(result);
        }
      }
    }

    current = next;
  }

  let total = 0;
  for (const value of reachable) {
    total += value;
  }
  return total;
}

if (!process.env.VITEST) {
  const input = readFileSync(new URL('./input.txt', import.meta.url), 'utf-8');
  console.log('Part 1:', part1(input));
  console.log('Part 2:', part2(input));
}

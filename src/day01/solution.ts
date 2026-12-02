import { readFileSync } from 'node:fs';

const parse = (input: string) => input.trim().split(/\r?\n/);

export function part1(input: string): number {
  const lines = parse(input);
  const numbers = new Map<string, number>();
  for (let i = 0; i < lines.length; i++) {
    const number: string = lines[i];
    if (numbers.has(number)) {
      numbers.set(number, numbers.get(number)! + 1);
    } else {
      numbers.set(number, 1);
    }
  }
  const top: string[] = [];

  for (let i = 0; i < 3; i++) {
    let max = 0;
    let maxId = '';

    for (const [id, count] of numbers) {
      if (count > max) {
        max = count;
        maxId = id;
      }
    }

    top.push(maxId);
    numbers.delete(maxId);
  }

  return top.reduce((acc, id) => acc * Number(id), 1);
}


export function part2(input: string): number {
  const lines = parse(input);
  const numbers = new Map<string, number>();
  for (let i = 0; i < lines.length; i++) {
    const number: string = lines[i];
    if (numbers.has(number)) {
      numbers.set(number, numbers.get(number)! + 1);
    } else {
      numbers.set(number, 1);
    }
  }
  const top: string[] = [];

  for (let i = 0; i < 3; i++) {
    let min = Infinity;
    let minId = '';

    for (const [id, count] of numbers) {
      if (count < min) {
        min = count;
        minId = id;
      }
    }

    top.push(minId);
    numbers.delete(minId);
  }

  return top.reduce((acc, id) => acc * Number(id), 1);
}

if (!process.env.VITEST) {
  const input = readFileSync(new URL('./input.txt', import.meta.url), 'utf-8');
  console.log('Part 1:', part1(input));
  console.log('Part 2:', part2(input));
}

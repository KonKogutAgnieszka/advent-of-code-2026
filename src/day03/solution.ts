import { readFileSync } from 'node:fs';

const parse = (input: string) => input.trim().split(/\r?\n/);

export function part1(input: string): number {
  const grid = parse(input);
  const width = grid[0].length;
  const height = grid.length;
  let count = 0;
  for (let x = 0; x < width; x++) {
    for (let y = 0; y < height; y++) {
      if (grid[y][x] !== '#') continue;

      for (let d = 1; x + d < width && y + d < height; d++) {
        if (grid[y + d][x] === '#' && grid[y][x + d] === '#' && grid[y + d][x + d] === '#') {
          count++;
        }
      }
    }
  }

  return count;
}

export function part2(input: string): number {
  const grid = parse(input);
  const width = grid[0].length;
  const height = grid.length;
  const isTree = (x: number, y: number): boolean =>
    x >= 0 && x < width && y >= 0 && y < height && grid[y][x] === '#';

  let count = 0;

  for (let x = 0; x < width; x++) {
    for (let y = 0; y < height; y++) {
      if (!isTree(x, y)) continue;

      for (let dx = 1; dx < width; dx++) {
        for (let dy = 0; dy < height; dy++) {
          if (
            isTree(x + dx, y + dy) &&
            isTree(x + dx - dy, y + dy + dx) &&
            isTree(x - dy, y + dx)
          ) {
            count++;
          }
        }
      }
    }
  }

  return count;
}

if (!process.env.VITEST) {
  const input = readFileSync(new URL('./input.txt', import.meta.url), 'utf-8');
  console.log('Part 1:', part1(input));
  console.log('Part 2:', part2(input));
}

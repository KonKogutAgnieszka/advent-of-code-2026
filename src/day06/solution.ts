import { readFileSync } from 'node:fs';

const parse = (input: string) => input.trim().split(/\r?\n/);

const buildGraph = (input: string): Map<string, Set<string>> => {
  const lamps = new Map<string, Set<string>>();
  const lines = parse(input);
  for (let i = 0; i < lines.length; i++) {
    const [id, rest] = lines[i].split('-');
    const neighbors = rest.split(',');
    if (!lamps.has(id)) {
      lamps.set(id, new Set());
    }
    for (let j = 0; j < neighbors.length; j++) {
      const n = neighbors[j];

      lamps.get(id)!.add(n);

      if (!lamps.has(n)) lamps.set(n, new Set());
      lamps.get(n)!.add(id);
    }
  }
  return lamps;
};

export function part1(input: string): number {
  const lamps = buildGraph(input);
  while (lamps.size > 1) {
    const frame: string[] = [];
    for (const [id, neighbors] of lamps) {
      if (neighbors.size < 4) {
        frame.push(id);
      }
    }
    for (const id of frame) {
      const currentNeighbours = lamps.get(id)!;
      for (const n of currentNeighbours) {
        lamps.get(n)!.delete(id);
      }
      lamps.delete(id);
    }
  }
  return Number([...lamps.keys()][0]);
}

export function part2(
  input: string,
  anchors: Record<string, [number, number]> = { 1: [47, 30], 2: [29, 59], 3: [56, 35] },
  target = '2026',
): string {
  const lamps = buildGraph(input);

  return '';
}

if (!process.env.VITEST) {
  const input = readFileSync(new URL('./input.txt', import.meta.url), 'utf-8');
  console.log('Part 1:', part1(input));
  console.log('Part 2:', part2(input));
}

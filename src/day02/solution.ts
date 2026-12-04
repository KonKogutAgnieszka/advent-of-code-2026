import { readFileSync } from 'node:fs';

const parse = (input: string) => input.trim().split(/\r?\n/);

const colorIndex = new Map<string, number>([
  ['r', 0],
  ['o', 1],
  ['y', 2],
  ['g', 3],
  ['b', 4],
  ['v', 5],
]);

const getDistance = (from: number, to: number): number => {
  if (from - to < 0) {
    return to - from;
  } else {
    return 6 - (from - to);
  }
};

export function part1(input: string): number {
  let distance = 0;
  let currentIndex = 0;
  for (const char of input.trim()) {
    const index = colorIndex.get(char)!;
    distance += getDistance(currentIndex, index);
    currentIndex = index;
  }
  return distance;
}

export function part2(input: string): number {
  const lettersInput = input.trim();
  const letters = new Map<string, number>();
  for (let char of lettersInput) {
    if (letters.has(char)) {
      letters.set(char, letters.get(char)! + 1);
    } else {
      letters.set(char, 1);
    }
  }
  let distance = 0;
  let currentIndex = 0;
  for (let i = 0; i < lettersInput.length; i++) {
    let letter = 'roygbv'[currentIndex];
    if ((letters.get(letter) ?? 0) > 0) {
      letters.set(letter, letters.get(letter)! - 1);
      distance += 6;
    } else {
      let maxDistance = 0;
      let bestColor = '';
      let bestIdx = 0;
      for (const [color, colorIdx] of colorIndex) {
        const d = getDistance(currentIndex, colorIdx);
        if ((letters.get(color) ?? 0) === 0) continue;
        if (d > maxDistance) {
          bestColor = color;
          maxDistance = d;
          bestIdx = colorIdx;
        }
      }
      distance += maxDistance;
      currentIndex = bestIdx;
      letters.set(bestColor, letters.get(bestColor)! - 1);
    }
  }
  return distance;
}

if (!process.env.VITEST) {
  const input = readFileSync(new URL('./input.txt', import.meta.url), 'utf-8');
  console.log('Part 1:', part1(input));
  console.log('Part 2:', part2(input));
}

import { chmodSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

initTables();

for (const id of readdirSync(inputDir).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(inputDir, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);

  let { moves } = solve(cube, { maxLength: 22, nodes: 20_000_000 });
  if (moves === null) {
    const fallback = solve(cube, { maxLength: 22, first: true });
    moves = fallback.moves;
  }
  if (moves === null) throw new Error(`${id}/cube.txt has no solution within 22 moves`);

  const instanceOutputDir = join(outputDir, id);
  mkdirSync(instanceOutputDir, { recursive: true });
  chmodSync(instanceOutputDir, 0o755);
  const solutionPath = join(instanceOutputDir, 'solution.txt');
  writeFileSync(solutionPath, moves.map(moveName).join(' ') + '\n');
  chmodSync(solutionPath, 0o644);
}

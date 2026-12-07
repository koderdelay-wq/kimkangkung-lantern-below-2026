import test from "node:test";
import assert from "node:assert/strict";
import { Cube } from "../cube.mjs";
import { initTables, solve } from "../twophase.mjs";

test("two-phase solver solves deterministic random scrambles", () => {
  initTables();
  let state = 0x12345678;
  const random = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state;
  };

  for (let sample = 0; sample < 10; sample += 1) {
    const scramble = [];
    let lastFace = -1;
    while (scramble.length < 18) {
      const face = random() % 6;
      if (face === lastFace) continue;
      const power = random() % 3;
      scramble.push(face * 3 + power);
      lastFace = face;
    }

    const cube = new Cube().apply(scramble);
    const result = solve(cube.clone(), { maxLength: 22, nodes: 5_000_000 });
    assert.ok(result.moves, `random sample ${sample} should find a solution`);
    assert.equal(cube.clone().apply(result.moves).isSolved(), true, `random sample ${sample} should be solved`);
  }
});

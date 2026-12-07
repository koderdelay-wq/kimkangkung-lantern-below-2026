import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";

function loadApp() {
  const testDir = path.dirname(fileURLToPath(import.meta.url));
  const html = fs.readFileSync(path.join(testDir, "..", "index.html"), "utf8");
  const dom = new JSDOM(html, {
    runScripts: "dangerously",
    pretendToBeVisual: true
  });
  return dom;
}

test("initial cube is solved and solve button is disabled", () => {
  const dom = loadApp();
  assert.equal(dom.window.document.querySelector("#statusText").textContent, "Cube is solved");
  assert.equal(dom.window.document.querySelector("#solveButton").disabled, true);
  assert.equal(dom.window.document.querySelector("#moveCount").textContent, "0");
});

test("invalid scramble notation shows an error", () => {
  const dom = loadApp();
  const document = dom.window.document;
  document.querySelector("#scrambleInput").value = "R X U";
  document.querySelector("#scrambleForm").dispatchEvent(new dom.window.Event("submit", { bubbles: true, cancelable: true }));
  assert.match(document.querySelector("#notice").textContent, /isn't valid notation/i);
});

test("a load and its inverse restores the solved cube", () => {
  const dom = loadApp();
  const document = dom.window.document;
  document.querySelector("#scrambleInput").value = "R R'";
  document.querySelector("#scrambleForm").dispatchEvent(new dom.window.Event("submit", { bubbles: true, cancelable: true }));
  assert.equal(document.querySelector("#statusText").textContent, "Cube is solved");
  assert.equal(document.querySelector("#moveCount").textContent, "2");
  assert.equal(document.querySelector("#solveButton").disabled, true);
});

test("solve button reveals a guide without immediately applying moves", () => {
  const dom = loadApp();
  const document = dom.window.document;
  document.querySelector("#scrambleInput").value = "R U";
  document.querySelector("#scrambleForm").dispatchEvent(new dom.window.Event("submit", { bubbles: true, cancelable: true }));
  document.querySelector("#solveButton").click();
  assert.equal(document.querySelector("#solutionNav").hidden, false);
  assert.equal(document.querySelector("#statusText").textContent, "Cube in progress");
  assert.equal(document.querySelector("#stepCount").textContent, "0 / 2 moves");
});

test("solution navigation applies and reverses each step", () => {
  const dom = loadApp();
  const document = dom.window.document;
  document.querySelector("#scrambleInput").value = "R";
  document.querySelector("#scrambleForm").dispatchEvent(new dom.window.Event("submit", { bubbles: true, cancelable: true }));
  document.querySelector("#solveButton").click();
  document.querySelector("#nextStep").click();
  assert.equal(document.querySelector("#statusText").textContent, "Cube is solved");
  assert.match(document.querySelector("#solutionMessage").textContent, /Cube solved/i);
  document.querySelector("#previousStep").click();
  assert.equal(document.querySelector("#statusText").textContent, "Cube in progress");
});

test("four clockwise turns return the cube to solved", () => {
  const dom = loadApp();
  const document = dom.window.document;
  const rightTurn = [...document.querySelectorAll(".move-button")]
    .find(button => button.getAttribute("aria-label") === "Turn Right face clockwise");
  for (let i = 0; i < 4; i += 1) rightTurn.click();
  assert.equal(document.querySelector("#statusText").textContent, "Cube is solved");
  assert.equal(document.querySelector("#moveCount").textContent, "4");
  assert.equal(document.querySelector("#solveButton").disabled, true);
});

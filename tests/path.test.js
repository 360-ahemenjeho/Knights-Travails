import test from "node:test";
import assert from "node:assert/strict";
import { knightMoves } from "../src/index.js";

test("knightMoves([3, 3], [4, 3]) returns the correct path", () => {
  const path = knightMoves([3, 3], [4, 3]);
  assert.equal(path.length, 4);
  assert.equal(path.toString(), "3,3,4,5,6,4,4,3");
});

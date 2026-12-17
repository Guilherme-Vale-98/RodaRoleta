import assert from "node:assert/strict";
import test from "node:test";
import { getWordState, letterKey } from "./word.js";

test("A scores for Ã and completes VULCÃO without changing the display", () => {
  const previous = [..."VULCO"];
  const guess = letterKey("a");
  const turn = getWordState("VULCÃO", previous, guess);
  assert.equal(turn.solved, false);
  assert.equal(turn.matchCount, 1);

  const result = getWordState("VULCÃO", [...previous, guess]);
  assert.deepEqual(result.tiles[4], { letter: "Ã", revealed: true });
  assert.equal(result.solved, true);
});

test("plain and accented guesses share a key and count each matching tile once", () => {
  assert.equal(letterKey("Ã"), letterKey("a"));
  assert.equal(letterKey("ç"), letterKey("C"));
  const turn = getWordState("maçã", ["A"], letterKey("ã"));
  assert.equal(turn.matchCount, 2);
  assert.deepEqual(turn.tiles.filter((tile) => tile.revealed).map((tile) => tile.letter), ["a", "ã"]);
  assert.equal(turn.solved, false);
  assert.equal(getWordState("maçã", ["M", "A", "C"]).solved, true);
});

test("a combining accent stays on one tile", () => {
  const { tiles, solved } = getWordState("cafe\u0301", [..."CAFE"]);
  assert.equal(tiles.length, 4);
  assert.deepEqual(tiles[3], { letter: "é", revealed: true });
  assert.equal(solved, true);
});

test("wrong guesses score nothing and an empty board cannot win", () => {
  assert.equal(getWordState("CASA", ["C"], "Z").matchCount, 0);
  assert.equal(getWordState("", []).solved, false);
});

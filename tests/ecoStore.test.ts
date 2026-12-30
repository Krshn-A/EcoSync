import test from "node:test";
import assert from "node:assert/strict";
import { initialState, parseStoredState, redeemReward } from "../src/lib/ecoStore.ts";

test("redemption deducts credits and records a receipt without mutating the original", () => {
  const result = redeemReward(initialState, { id: 1, title: "Metro", cost: 30 }, "2026-01-01T00:00:00Z");
  assert.equal(result.balance, 810);
  assert.equal(result.redemptions[0].title, "Metro");
  assert.equal(initialState.balance, 840);
  assert.equal(initialState.redemptions.length, 0);
  assert.deepEqual(parseStoredState(JSON.stringify(result)), result);
});

test("invalid and unaffordable rewards leave state unchanged", () => {
  for (const cost of [0, -1, NaN, Infinity, 841]) {
    assert.equal(redeemReward(initialState, { id: 1, title: "Test", cost }, "today"), initialState);
  }
});

test("invalid stored data falls back to the initial demo", () => {
  for (const raw of [null, "{", "null", "{}", '{"profile":{},"balance":-1,"redemptions":[]}']) {
    assert.deepEqual(parseStoredState(raw), initialState);
  }
});

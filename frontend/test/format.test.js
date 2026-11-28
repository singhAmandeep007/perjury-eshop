import { test } from "node:test";
import assert from "node:assert/strict";
import { formatPrice } from "../src/format.js";

test("formats cents as dollars", () => {
  assert.equal(formatPrice(1250), "$12.50");
});

test("groups thousands", () => {
  assert.equal(formatPrice(123450), "$1,234.50");
});

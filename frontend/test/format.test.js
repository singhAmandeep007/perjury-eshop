import { test } from "node:test";
import assert from "node:assert/strict";
import { formatPrice } from "../src/format.js";

test("formats cents as dollars", () => {
  assert.equal(formatPrice(1250), "$12.50");
});

test("labels a payment state", async () => {
  const { paymentLabel } = await import("../src/format.js");
  assert.equal(paymentLabel("paid"), "Payment received");
  assert.equal(paymentLabel("open"), "Payment pending");
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { createClient } from "../src/client.js";
import { formatPrice } from "../src/format.js";

const client = createClient(process.env.BACKEND_URL);

test("a shopper sees products and a cart total", async () => {
  const products = await client.products();
  assert.equal(products.length, 2);
  const { total } = await client.cartTotal([{ id: "mug", qty: 2 }]);
  assert.equal(formatPrice(total), "$25.00");
});

test("a shopper can sign in", async () => {
  assert.deepEqual(await client.login("demo", "demo1234"), { ok: true });
});

const skip = process.env.PAYMENT_URL ? false : "PAYMENT_URL is not set";

test("a shopper sees the payment status after paying", { skip }, async () => {
  const { state } = await (await fetch(`${process.env.PAYMENT_URL}/status`)).json();
  const { paymentLabel } = await import("../src/format.js");
  assert.equal(paymentLabel(state), "Payment received");
});

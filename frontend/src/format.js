/**
 * Cents to a price label.
 * @example formatPrice(1250) // "$12.50"
 */
export function formatPrice(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

/**
 * A payment state to a sentence.
 * @example paymentLabel("paid") // "Payment received"
 */
export function paymentLabel(state) {
  return state === "paid" ? "Payment received" : "Payment pending";
}

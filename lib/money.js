export function money(priceCents) {
  return `MOP ${(priceCents / 100).toFixed(2)}`;
}

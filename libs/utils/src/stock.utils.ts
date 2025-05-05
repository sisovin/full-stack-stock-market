export function formatStockPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

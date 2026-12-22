export function formatPrice(price: number | string): string {
  const withSeparators = price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${withSeparators} ج.م`;
}

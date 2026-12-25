export const productSizes = ['XS', 'S', 'M', 'L', 'XL']

export function getCartItemKey(item) {
  return item.cartKey ?? item.id
}

import type { CartItem } from '../types/cart.js';
import type { Product } from '../types/product.js';

export function calculateCartTotal(cartItems: CartItem[], products: Product[]): number {
  return cartItems.reduce((total, cartItem) => {
    const product = products.find((catalogItem) => catalogItem.id === cartItem.productId);

    if (!product) {
      return total;
    }

    return total + product.price * cartItem.quantity;
  }, 0);
}

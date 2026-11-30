import { describe, expect, it } from 'vitest';
import catalogData from '../data/products.json';
import type { CartItem } from '../types/cart.js';
import { calculateCartTotal } from './calculate-cart-total.js';

describe('calculateCartTotal', () => {
  it('returns zero when the cart is empty', () => {
    const result = calculateCartTotal([], []);

    expect(result).toBe(0);
  });

  it('calculates the total for one product', () => {
    const product = catalogData[0];
    const cartItems: CartItem[] = [
      {
        productId: product.id,
        quantity: 2,
      },
    ];

    const result = calculateCartTotal(cartItems, catalogData);

    expect(result).toBeCloseTo(product.price * 2);
  });

  it('calculates the total for multiple products', () => {
    const firstProduct = catalogData[0];
    const secondProduct = catalogData[1];
    const cartItems: CartItem[] = [
      {
        productId: firstProduct.id,
        quantity: 2,
      },
      {
        productId: secondProduct.id,
        quantity: 3,
      },
    ];

    const result = calculateCartTotal(cartItems, catalogData);
    const expectedTotal = firstProduct.price * 2 + secondProduct.price * 3;

    expect(result).toBeCloseTo(expectedTotal);
  });

  it('ignores an item that is missing from the catalog', () => {
    const cartItems: CartItem[] = [
      {
        productId: 999,
        quantity: 2,
      },
    ];

    const result = calculateCartTotal(cartItems, catalogData);

    expect(result).toBe(0);
  });
});

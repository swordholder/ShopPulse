import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/product';
import { CartItem } from '../models/cart-item';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  // Primary state signal holding cart items
  readonly items = signal<CartItem[]>([]);

  // Derived signal: calculates total item count in the cart
  readonly totalCount = computed(() =>
    this.items().reduce((sum, item) => sum + item.quantity, 0)
  );

  // Derived signal: calculates total dollar amount of cart items
  readonly totalPrice = computed(() =>
    this.items().reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  );

  // Add item or increment quantity if already in cart
  addToCart(product: Product, quantity = 1): void {
    this.items.update(currentItems => {
      const existingIndex = currentItems.findIndex(i => i.product.id === product.id);

      if (existingIndex > -1) {
        const updated = [...currentItems];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity
        };
        return updated;
      }

      return [...currentItems, { product, quantity }];
    });
  }

  // Update explicit item quantity directly
  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    this.items.update(currentItems =>
      currentItems.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  }

  // Remove a product entirely from the cart
  removeFromCart(productId: number): void {
    this.items.update(currentItems =>
      currentItems.filter(item => item.product.id !== productId)
    );
  }

  // Clear all cart contents
  clearCart(): void {
    this.items.set([]);
  }
}
import { Service, signal, computed } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  price: number;
}

export interface CartItem {
  product: Product;
  qty: number;
}

// Service partagé : une seule instance pour toute l'application
@Service()
export class Panier {
  // État du panier
  items = signal<CartItem[]>([]);

  // Les 2 computed properties
  totalItems = computed(() => this.items().reduce((sum, i) => sum + i.qty, 0));
  totalPrice = computed(() => this.items().reduce((sum, i) => sum + i.product.price * i.qty, 0));

  add(product: Product) {
    this.items.update((items) => {
      const exists = items.find((i) => i.product.id === product.id);
      if (exists) {
        return items.map((i) => (i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...items, { product, qty: 1 }];
    });
  }

  decrease(productId: number) {
    this.items.update((items) =>
      items
        .map((i) => (i.product.id === productId ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0),
    );
  }

  remove(productId: number) {
    this.items.update((items) => items.filter((i) => i.product.id !== productId));
  }

  clear() {
    this.items.set([]);
  }
}

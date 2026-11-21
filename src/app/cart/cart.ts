import { Component, signal, computed, effect } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

interface Product {
  id: number;
  name: string;
  price: number;
}

interface CartItem {
  product: Product;
  qty: number;
}

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  // Produits en dur (ne changent pas → pas besoin de signal)
  products: Product[] = [
    { id: 1, name: 'Clavier', price: 25 },
    { id: 2, name: 'Souris', price: 15 },
    { id: 3, name: 'Écran', price: 150 },
    { id: 4, name: 'Casque', price: 40 },
  ];

  // État du panier → signal
  cart = signal<CartItem[]>([]);

  // Valeurs dérivées → computed
  totalItems = computed(() => this.cart().reduce((sum, item) => sum + item.qty, 0));
  totalPrice = computed(() =>
    this.cart().reduce((sum, item) => sum + item.product.price * item.qty, 0)
  );
  isEmpty = computed(() => this.cart().length === 0);

  constructor() {
    // Effet de bord → effect
    effect(() => {
      console.log('Panier :', this.totalItems(), 'articles,', this.totalPrice(), '€');
    });
  }

  addToCart(product: Product) {
    this.cart.update((items) => {
      const exists = items.find((i) => i.product.id === product.id);
      if (exists) {
        return items.map((i) => (i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...items, { product, qty: 1 }];
    });
  }

  decrease(productId: number) {
    this.cart.update((items) =>
      items
        .map((i) => (i.product.id === productId ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0)
    );
  }

  remove(productId: number) {
    this.cart.update((items) => items.filter((i) => i.product.id !== productId));
  }

  clear() {
    this.cart.set([]);
  }
}

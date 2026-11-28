import { Component, effect, inject, ChangeDetectionStrategy } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Panier } from '../panier.service';

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe],
  templateUrl: './cart.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './cart.css',
})
export class Cart {
  panier = inject(Panier);

  constructor() {
    effect(() => {
      console.log('Panier :', this.panier.nombre(), 'articles,', this.panier.total(), '€');
    });
  }
}

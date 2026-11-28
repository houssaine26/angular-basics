import { Component, ChangeDetectionStrategy, inject, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Panier, Product } from '../services/panier';

@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe],
  templateUrl: './product-card.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './product-card.scss',
})
export class ProductCard {
  // Reçoit le produit depuis le parent (Catalogue)
  product = input.required<Product>();

  // Récupère le service partagé
  panier = inject(Panier);

  ajouter() {
    this.panier.add(this.product());
  }
}

import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Produit } from '../panier.service';

@Component({
  selector: 'app-produit-card',
  imports: [CurrencyPipe],
  templateUrl: './produit-card.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './produit-card.scss',
})
export class ProduitCard {
  produit = input.required<Produit>();
  ajout = output<Produit>();
}

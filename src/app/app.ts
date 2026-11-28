import { Component, signal, inject, ChangeDetectionStrategy } from '@angular/core';
import { Cart } from './cart/cart';
import { Catalogue } from './catalogue/catalogue';
import { Panier } from './panier.service';

@Component({
  selector: 'app-root',
  imports: [Catalogue, Cart],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('Boutique');
  panier = inject(Panier);
}

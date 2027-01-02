import { Component, ChangeDetectionStrategy, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ProduitsApi, ProduitApi } from './produits-api.service';

@Component({
  selector: 'app-api-produits',
  imports: [CurrencyPipe],
  templateUrl: './api-produits.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './api-produits.scss',
})
export class ApiProduits implements OnInit {
  private api = inject(ProduitsApi);

  produits = signal<ProduitApi[]>([]);
  chargement = signal(true);
  erreur = signal('');

  ngOnInit() {
    this.api.getProduits().subscribe({
      next: (data) => {
        this.produits.set(data);
        this.chargement.set(false);
      },
      error: () => {
        this.erreur.set("Impossible de charger les produits depuis l'API.");
        this.chargement.set(false);
      },
    });
  }
}

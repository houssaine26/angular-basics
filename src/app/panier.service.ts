import { Service, signal, computed } from '@angular/core';

export interface Produit {
  id: number;
  nom: string;
  prix: number;
}

@Service()
export class Panier {
  // Le panier = une liste de produits
  articles = signal<Produit[]>([]);

  // Les 2 computed properties
  nombre = computed(() => this.articles().length);
  total = computed(() => this.articles().reduce((somme, p) => somme + p.prix, 0));

  ajouter(produit: Produit) {
    this.articles.update((liste) => [...liste, produit]);
  }

  retirer(index: number) {
    this.articles.update((liste) => liste.filter((_, i) => i !== index));
  }

  vider() {
    this.articles.set([]);
  }
}

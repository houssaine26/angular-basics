import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface ProduitApi {
  id: number;
  title: string;
  price: number;
  category: string;
  thumbnail: string;
}

// Réponse de https://dummyjson.com/products
interface ReponseApi {
  products: ProduitApi[];
  total: number;
}

@Service()
export class ProduitsApi {
  private http = inject(HttpClient);
  private url = 'https://dummyjson.com/products';

  // GET → renvoie un Observable avec la liste des produits
  getProduits(limite = 12): Observable<ProduitApi[]> {
    return this.http
      .get<ReponseApi>(`${this.url}?limit=${limite}`)
      .pipe(map((reponse) => reponse.products));
  }
}

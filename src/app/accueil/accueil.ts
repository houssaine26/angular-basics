import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-accueil',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div class="accueil">
      <h2>Bienvenue sur Boutique 👋</h2>
      <p>Découvre nos produits et remplis ton panier.</p>
      <a routerLink="/catalogue">Voir le catalogue →</a>
    </div>
  `,
  styles: `
    .accueil { padding: 32px; background: #fff; border-radius: 12px; text-align: center; }
    h2 { color: #9b2cf2; }
    a { display: inline-block; margin-top: 12px; padding: 10px 20px; background: #9b2cf2; color: #fff; border-radius: 8px; text-decoration: none; }
  `,
})
export class Accueil {}

import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChampEmail } from './champ-email';

@Component({
  selector: 'app-contact',
  imports: [FormsModule, ChampEmail],
  templateUrl: './contact.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './contact.scss',
})
export class Contact {
  nom = signal('');   // relié avec [(ngModel)]
  email = signal(''); // relié avec model() dans ChampEmail
}

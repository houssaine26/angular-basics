import { Component, ChangeDetectionStrategy, model } from '@angular/core';

// Composant enfant compatible [( )] grâce à model()
@Component({
  selector: 'app-champ-email',
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <input
      type="email"
      placeholder="Email"
      [value]="value()"
      (input)="value.set($any($event.target).value)"
    />
  `,
  styles: `
    input { width: 100%; padding: 10px 12px; border: 1px solid #ddd; border-radius: 8px; font-size: 15px; outline: none; box-sizing: border-box; transition: border-color 0.2s, box-shadow 0.2s; }
    input:focus { border-color: #9b2cf2; box-shadow: 0 0 0 3px rgba(155, 44, 242, 0.15); }
  `,
})
export class ChampEmail {
  value = model(''); // model() = input + output
}

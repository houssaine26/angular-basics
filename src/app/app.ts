import { Component, signal } from '@angular/core';
import { User } from './user/user';
import { Cart } from './cart/cart';

@Component({
  selector: 'app-root',
  imports: [User, Cart],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
}

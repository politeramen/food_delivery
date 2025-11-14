import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartService } from './services/cart';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [RouterOutlet, RouterModule, CommonModule]
})
export class AppComponent {
  constructor(private cartService: CartService) {}

  get cartCount(): number {
    return this.cartService.getItems().length;
  }
}

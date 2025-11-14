import { Component } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { CartService } from '../services/cart';

@Component({
  selector: 'app-cart',
  standalone: true,
  templateUrl: './cart.html',
  styleUrls: ['./cart.css'],
  imports: [CommonModule, DecimalPipe],
})
export class CartComponent {
  items: any[] = [];
  total = 0;

  constructor(private cartService: CartService) {
    this.loadCart();
  }

  loadCart() {
    this.items = this.cartService.getItems();
    this.total = this.cartService.getTotal();
  }

  changeQty(item: any, qty: number) {
    if (qty <= 0) {
      this.cartService.removeItem(item.id);
    } else {
      this.cartService.updateQty(item.id, qty);
    }
    this.loadCart();
  }

  remove(id: number) {
    this.cartService.removeItem(id);
    this.loadCart();
  }

  clear() {
    this.cartService.clearCart();
    this.loadCart();
  }

  checkout() {
    alert('Checkout successful ✅');
    this.cartService.clearCart();
    this.loadCart();
  }
}

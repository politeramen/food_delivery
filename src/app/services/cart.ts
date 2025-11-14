import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private items: any[] = [];

  getItems() {
    return this.items;
  }

  addItem(item: any) {
    const existing = this.items.find(i => i.id === item.id);
    if (existing) {
      existing.qty += 1;
    } else {
      this.items.push({ ...item, qty: 1 });
    }
  }

  updateQty(id: number, qty: number) {
    const item = this.items.find(i => i.id === id);
    if (item) item.qty = qty;
  }

  removeItem(id: number) {
    this.items = this.items.filter(i => i.id !== id);
  }

  clearCart() {
    this.items = [];
  }

  getTotal() {
    return this.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  }
}

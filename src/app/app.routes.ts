import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./restaurant-list/restaurant-list').then(m => m.RestaurantListComponent)
  },
  {
    path: 'menu/:id',
    loadComponent: () => import('./menu/menu').then(m => m.MenuComponent)
  },
  {
    path: 'cart',
    loadComponent: () => import('./cart/cart').then(m => m.CartComponent)
  }
];

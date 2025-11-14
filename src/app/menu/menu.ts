import { Component, OnInit } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { HotDealDirective } from '../directives/hot-deal';
import { CartService } from '../services/cart';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { catchError } from 'rxjs';
import { of } from 'rxjs';


interface MenuItem {
  id: number;
  restaurantId: number;
  name: string;
  price: number;
  isHotDeal: boolean;
}

@Component({
  selector: 'app-menu',
  standalone: true,
  templateUrl: './menu.html',
  styleUrls: ['./menu.css'],
  imports: [CommonModule, DecimalPipe, HotDealDirective, HttpClientModule, RouterModule]
})

export class MenuComponent implements OnInit {
  menu: MenuItem[] = []; // explicitly typed as MenuItem[]
  restaurantId!: number;
  loading = false;

  
  ngOnInit() {
    this.restaurantId = +this.route.snapshot.params['id'];
    this.loadMenu();
  }

  loadMenu() {
    this.loading = true;

    // Get menu as 'any[]', then cast each item to MenuItem with proper boolean
    this.http.get<any[]>('http://localhost:3000/menu')
      .pipe(catchError(err => { console.error(err); return of([]); }))
      .subscribe(data => {
        this.menu = data
          .filter(item => item.restaurantId === this.restaurantId)
          .map(item => ({
            id: item.id,
            restaurantId: item.restaurantId,
            name: item.name,
            price: item.price,
            isHotDeal: item.isHotDeal === true || item.isHotDeal === 'true' // ensure boolean
          }));
        this.loading = false;
      });
  }




  constructor(
  private http: HttpClient,
  private route: ActivatedRoute,
  private cartService: CartService
) {}

addToCart(item: MenuItem) {
  this.cartService.addItem(item);
}


  goBack() {
    window.history.back();
  }
}

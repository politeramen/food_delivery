import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { StarRatingPipe } from '../pipes/star-rating-pipe';
import { MenuComponent } from '../menu/menu';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { catchError } from 'rxjs';
import { of } from 'rxjs';

@Component({
  selector: 'app-restaurant-list',
  standalone: true,
  imports: [CommonModule, RouterModule, StarRatingPipe, HttpClientModule],
  templateUrl: './restaurant-list.html',
  styleUrls: ['./restaurant-list.css']
})
export class RestaurantListComponent implements OnInit {
  restaurants: any[] = [];
  loading: boolean = true;
  selectedRestaurantId: number | null = null;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<any[]>('http://localhost:3000/restaurants').subscribe(data => {
      // Prepend full path for images
      this.restaurants = data.map(r => ({
        ...r,
        image: '/assets/images/' + r.image  // <-- IMPORTANT
      }));
      this.loading = false;
    });
  }

  loadRestaurants() {
    this.http.get<any[]>('http://localhost:3000/restaurants')
      .pipe(catchError(err => {
        console.error('Failed to load restaurants', err);
        return of([]);
      }))
      .subscribe(data => {
        this.restaurants = data;
      });
  }

  openMenu(id: number) {
    this.selectedRestaurantId = this.selectedRestaurantId === id ? null : id;
  }
}

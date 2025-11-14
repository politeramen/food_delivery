import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'starRating',
  standalone: true
})
export class StarRatingPipe implements PipeTransform {
  transform(value: number, max: number = 5): string {
    if (!value || value <= 0) return '☆☆☆☆☆';

    const fullStars = Math.floor(value); // full stars
    const halfStar = value - fullStars >= 0.5 ? 1 : 0; // half star
    const emptyStars = max - fullStars - halfStar;

    return '★'.repeat(fullStars) + (halfStar ? '½' : '') + '☆'.repeat(emptyStars);
  }
}

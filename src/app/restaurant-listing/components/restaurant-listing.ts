import { Component } from '@angular/core';
import { Restaurant } from '../../Shared/models/Restaurant';
import { Router } from '@angular/router';
import { RestaurantService } from '../service/restaurant-service';

@Component({
  selector: 'app-restaurant-listing',
  standalone: false,
  templateUrl: './restaurant-listing.html',
  styleUrl: './restaurant-listing.css',
})
export class RestaurantListing {

  public restaurantList: Restaurant[];

  ngOnInit() {
    this.restaurantService.getAllRestaurants().subscribe((data => {
      this.restaurantList = data;
    }));
  }

  constructor(private router: Router, private restaurantService: RestaurantService) {
    this.restaurantList = [];
  }

  getRandomNumber(main: number, max: number): number {
    return Math.floor(Math.random() * (max - main + 1)) + main;
  }

  getRandomImage(): string {
    const imageCount = 8;
    const randomIndex = this.getRandomNumber(1, imageCount);
    return `${randomIndex}.jpg`;

  }

  onButtonClick(id: number) {
    this.router.navigate(['/food-catalogue', id]);
  }

}
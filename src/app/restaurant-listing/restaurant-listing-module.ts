import { NgModule } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

import { RestaurantListingRoutingModule } from './restaurant-listing-routing-module';
import { RestaurantListing } from './components/restaurant-listing';


@NgModule({
  declarations: [
    RestaurantListing
  ],
  imports: [
    CommonModule,
    RestaurantListingRoutingModule,
    NgOptimizedImage
]
})
export class RestaurantListingModule { }

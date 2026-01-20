import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RestaurantListing } from './restaurant-listing/components/restaurant-listing';
import { FoodCatalogue } from './food-catalogue/components/food-catalogue';

const routes: Routes = [
  {path:'', redirectTo: 'restaurant-listing', pathMatch: 'full'},
  { path: 'restaurant-listing', component: RestaurantListing},
  // { path: '**', redirectTo: 'restaurant-listing' },
  {path:'food-catalogue/:id', component: FoodCatalogue}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

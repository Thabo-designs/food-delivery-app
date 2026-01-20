import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HeaderModule } from './header/header-module';
import { RestaurantListingModule } from './restaurant-listing/restaurant-listing-module';
import { HttpClientModule } from '@angular/common/http';
import { FoodCatalogue } from './food-catalogue/components/food-catalogue';
import { FoodCatalogueModule } from './food-catalogue/food-catalogue-module';
import { OrderSummaryModule } from './order-summary/order-summary-module';

@NgModule({
  declarations: [
    App
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HeaderModule,
    RestaurantListingModule,
    HttpClientModule,
    FoodCatalogueModule,
    OrderSummaryModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [App]
})
export class AppModule { }

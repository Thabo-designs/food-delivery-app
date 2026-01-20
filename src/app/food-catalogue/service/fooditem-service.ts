import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_URL_FC } from '../../contants/url';
import { catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FoodItemService {

  private apiUrl =API_URL_FC+'/foodCatalogue/fetchRestaurantAndFoodItemsById/';

  constructor(private http: HttpClient) { }

  getFoodItemsByRestaurantId(id: number) {
    return this.http.get<any>(`${this.apiUrl+id}`)
    .pipe(
      catchError(this.handleError)
    );
  }
  
  private handleError(error: any){
      console.error('An error occurred:', error);
      return throwError(error.message || error);
  }

}

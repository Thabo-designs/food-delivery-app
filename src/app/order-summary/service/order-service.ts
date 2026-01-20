import { Injectable } from '@angular/core';
import { API_URL_Order } from '../../contants/url';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { Console } from 'node:console';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
    private apiUrl =API_URL_Order+'/order/saveOrder';

  constructor(private http: HttpClient) { }

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': 'http://localhost:4200'
    })
  }

   saveOrder(data: any) {
    console.log('Order data to be sent:', data);
    return this.http.post<any>(this.apiUrl, data, this.httpOptions)
    .pipe(
      catchError(this.handleError)
    );
  }
  
  private handleError(error: any){
      console.error('An error occurred:', error);
      return throwError(error.message || error);
  }
}

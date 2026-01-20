import { Component } from '@angular/core';
import { FoodItemService } from '../service/fooditem-service';
import { ActivatedRoute , Router} from '@angular/router';
import { FoodCataloguePage } from '../../Shared/models/FoodCataloguePage';
import { FoodItem } from '../../Shared/models/FoodItem';
import e from 'express';

@Component({
  selector: 'app-food-catalogue',
  standalone: false,
  templateUrl: './food-catalogue.html',
  styleUrl: './food-catalogue.css',
})
export class FoodCatalogue {

  restaurantId!: number;

  foodItemResponse!: FoodCataloguePage;

  foodItemCart: FoodItem[] = [];
  orderSummary!: FoodCataloguePage;

  constructor(private route: ActivatedRoute, private foodItemService: FoodItemService, private router: Router) { }

  
  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      this.restaurantId = id !== null ? +id : 0;
    })

    this.getFoodItemsByRestaurant(this.restaurantId);
  }


  getFoodItemsByRestaurant(restaurant: number) {
    this.foodItemService.getFoodItemsByRestaurantId(restaurant)
    .subscribe((data) => {
      this.foodItemResponse = data;
    });
  }

  increment(food: any) {
    food.quantity++;
    const index = this.foodItemCart.findIndex(item => item.id === food.id);
    if (index === -1) {
      // if item does not exist, add it to the cart
      this.foodItemCart.push(food);
    }else {
      // if item exists, update it in the cart
      this.foodItemCart[index] = food;
    }
  }

  decrement(food: any) {
    if (food.quantity > 0) {
      food.quantity--;
    }
    const index = this.foodItemCart.findIndex(item => item.id === food.id);
    if(this.foodItemCart[index]?.quantity === 0){
      this.foodItemCart.splice(index, 1);
    }else{
      this.foodItemCart[index] = food;
    }
  }

  onCheckOut(){
    this.foodItemCart; 
    this.orderSummary = {
      foodItemsList:[],
      restaurant: null
    };

    this.orderSummary.foodItemsList = this.foodItemCart;
    this.orderSummary.restaurant = this.foodItemResponse.restaurant;
    this.router.navigate(['/orderSummary'], { queryParams: { data: JSON.stringify(this.orderSummary) } });
  }
}
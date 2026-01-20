import { ChangeDetectorRef, Component } from '@angular/core';
import { OrderDTO } from '../model/OrderDTO';
import { ActivatedRoute, Router } from '@angular/router';
import { OrderService } from '../service/order-service';

@Component({
  selector: 'app-order-summary',
  standalone: false,
  templateUrl: './order-summary.html',
  styleUrl: './order-summary.css',
})
export class OrderSummary {
  orderSummary!: OrderDTO;
  obj: any;
  total: any;
  showDialog: boolean = false;

  constructor(private route: ActivatedRoute, private orderService: OrderService, private router: Router, private cd: ChangeDetectorRef) { }
  
  ngOnInit() {
    const data = this.route.snapshot.queryParams['data'];
    this.obj = JSON.parse(data);
    this.obj.userId=2;
    this.orderSummary = this.obj;


    this.total = this.orderSummary?.foodItemsList?.reduce((accumulator, currentValue) => {
      console.log('This is the total:',currentValue.quantity * currentValue.price!);
      return accumulator + (currentValue.quantity * currentValue.price!);
    }, 0) ?? 0;
    // this.cd.detectChanges();

  }

  saveOrder() {
    this.orderService.saveOrder(this.orderSummary)
      .subscribe(
        response => {
            this.showDialog = true;
        },
        error => {
          console.error('Failed to save data:', error);
        }
      );
  }

  closeDialog() {
    this.showDialog = false;
    this.router.navigate(['/']); // Replace '/home' with the actual route for your home page
  }
}

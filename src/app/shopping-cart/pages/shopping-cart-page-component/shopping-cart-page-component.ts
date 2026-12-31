import { Component } from '@angular/core';
import { CartItemsListComponent } from '../../components/cart-items-list-component/cart-items-list-component';
import { ShoppingCart } from '../../interfaces/shopping-cart.interface';
import { Size } from '@products/interfaces/product.interface';
import { OrderSumaryComponent } from '../../components/order-sumary-component/order-sumary-component';

@Component({
  selector: 'app-shopping-cart-page-component',
  imports: [CartItemsListComponent, OrderSumaryComponent],
  templateUrl: './shopping-cart-page-component.html',
})
export class ShoppingCartPageComponent {

   rawData:ShoppingCart ={
  "id": "152e52af-85ff-4778-874a-0a87a065257f",
  "items": [
    {
      "id": "01489a52-d9aa-4021-a5bd-840d5fa2679f",
      "productId": "651973ac-bfa3-4ed5-a705-05e811bc4262",
      "title": "Men's Chill Quarter Zip Pullover - White",
      "image": "1740145-00-A_2_2000.jpg",
      "size": Size.M,
      "unitPrice": 85,
      "quantity": 2,
      "subtotal": 170,
      "availableStock": 7,
      "hasStockIssue": false
    },
    {
      "id": "a76bfa59-4e86-4d34-a2a3-80c66184e709",
      "productId": "0ada834e-71b7-4078-93a5-5a521f748768",
      "title": "Men's Chill Quarter Zip Pullover - Gray",
      "image": "1740140-00-A_0_2000.jpg",
      "size": Size.S,
      "unitPrice": 85,
      "quantity": 3,
      "subtotal": 255,
      "availableStock": 9,
      "hasStockIssue": false
    }
  ],
  "totalItems": 5,
  "totalAmount": 425,
  "hasAnyStockIssue": false
}

}

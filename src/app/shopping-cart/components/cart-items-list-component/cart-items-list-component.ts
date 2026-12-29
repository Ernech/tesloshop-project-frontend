import { Component, input } from '@angular/core';
import { ShoppingCartItem } from '../../interfaces/shopping-cart.interface';

@Component({
  selector: 'cart-items-list-component',
  imports: [],
  templateUrl: './cart-items-list-component.html',
})
export class CartItemsListComponent {

  cartItems = input<ShoppingCartItem[]>([]);

}

import { Component, input } from '@angular/core';
import { ShoppingCartItem } from '../../interfaces/shopping-cart.interface';
import { CartItemComponent } from '../cart-item-component/cart-item-component';

@Component({
  selector: 'cart-items-list-component',
  imports: [CartItemComponent],
  templateUrl: './cart-items-list-component.html',
})
export class CartItemsListComponent {

  cartItems = input<ShoppingCartItem[]>([]);

}

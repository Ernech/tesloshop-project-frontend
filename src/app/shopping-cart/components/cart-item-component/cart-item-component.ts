import { Component, input } from '@angular/core';
import { ShoppingCartItem } from '../../interfaces/shopping-cart.interface';
import { ProductImagePipe } from '@products/pipes/product-image.pipe';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'cart-item-component',
  imports: [ProductImagePipe, CurrencyPipe],
  templateUrl: './cart-item-component.html',
})
export class CartItemComponent {

  cartItem = input.required<ShoppingCartItem>()

}

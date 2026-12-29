import { Size } from "@products/interfaces/product.interface";

export interface AddItemToCart {
  productId: string;
  size:      Size;
  quantity:  number;
}

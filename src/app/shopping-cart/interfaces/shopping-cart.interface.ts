import { Size } from "@products/interfaces/product.interface";

export interface ShoppingCart {
  id:               string;
  items:            Item[];
  totalItems:       number;
  totalAmount:      number;
  hasAnyStockIssue: boolean;
}

export interface Item {
  id:             string;
  productId:      string;
  title:          string;
  image:          string;
  size:           Size;
  unitPrice:      number;
  quantity:       number;
  subtotal:       number;
  availableStock: number;
  hasStockIssue:  boolean;
}

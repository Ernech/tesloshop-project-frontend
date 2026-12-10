import { Component, computed, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '@products/services/products.service';
import { ProductCarouselComponent } from "@products/components/product-carousel/product-carousel.component";
import { CurrencyPipe, UpperCasePipe } from '@angular/common';
import { SizeStock } from '@products/interfaces/product.interface';
import { ProductPageSkeleton } from '@products/components/product-page-skeleton/product-page-skeleton';

const SIZE_ORDER = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

@Component({
  selector: 'app-product-page',
  imports: [ProductCarouselComponent, CurrencyPipe, ProductPageSkeleton],
  templateUrl: './product-page.component.html',
})
export class ProductPageComponent {

  activatedRoute= inject(ActivatedRoute);
  productService = inject(ProductsService)
  idSlug = this.activatedRoute.snapshot.paramMap.get('idSlug');
  maxStock = signal<number>(0);

  selectedSizeId = signal<string|null>(null);
  quantity = signal(1);

  productResource = rxResource({
    params:()=>({
      idSlug:this.idSlug
    }),
    stream: ({params})=> this.productService.getProductByIdSlug(params.idSlug??'')
  })

  sortedSizeStock = computed(()=>{
    const product = this.productResource.value();
    if(!product?.sizeStocks || product?.sizeStocks.length===0) return[]

    return product.sizeStocks.sort((a, b) => {
      const indexA = SIZE_ORDER.indexOf(a.size.toUpperCase());
      const indexB = SIZE_ORDER.indexOf(b.size.toUpperCase());
      return (indexA === -1 ? 99 : indexA) - (indexB === -1 ? 99 : indexB);
    });

  });

  selectedSizeObj = computed(()=>{
    const id = this.selectedSizeId();
    return this.sortedSizeStock().find(s=>s.id===id) ?? null
  });

  selectSize(sizeStock:SizeStock){
    if(this.selectedSizeObj()?.id===sizeStock.id) return;
    if(sizeStock.stock<0) return;
    this.selectedSizeId.set(sizeStock.id);
    this.maxStock.set(sizeStock.stock)
    if (this.quantity() > sizeStock.stock) {
      this.quantity.set(1);
    }
  }

  updateQuantity(quantity:number){
    this.quantity.update(q=>q+quantity)
  }
  addToCart(){

  }
 }

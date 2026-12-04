import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '@products/services/products.service';
import { ProductCarouselComponent } from "@products/components/product-carousel/product-carousel.component";
import { CurrencyPipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-product-page',
  imports: [ProductCarouselComponent, CurrencyPipe],
  templateUrl: './product-page.component.html',
})
export class ProductPageComponent {

  activatedRoute= inject(ActivatedRoute);
  productService = inject(ProductsService)
  idSlug = this.activatedRoute.snapshot.paramMap.get('idSlug');

  productResource = rxResource({
    params:()=>({
      idSlug:this.idSlug
    }),
    stream: ({params})=> this.productService.getProductByIdSlug(params.idSlug??'')
  })

 }

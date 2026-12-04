import { AfterViewInit, Component, ElementRef, input, OnChanges, signal, SimpleChanges, viewChild } from '@angular/core';

import { ProductImagePipe } from '@products/pipes/product-image.pipe';

@Component({
  selector: 'product-carousel',
  imports: [ProductImagePipe],
  templateUrl: './product-carousel.component.html',
})
export class ProductCarouselComponent{

  track = viewChild.required<ElementRef<HTMLDivElement>>('carouselTrack');
  images = input.required<string[]>();
  activeIndex = signal(0);

  onScroll(): void {
    const el = this.track().nativeElement;
    const index = Math.round(el.scrollLeft / el.clientWidth);
    if (index !== this.activeIndex()) {
      this.activeIndex.set(index);
    }
  }
  goToSlide(index: number): void {
    const el = this.track().nativeElement;
    el.scrollTo({
      left: index * el.clientWidth,
      behavior: 'smooth',
    });
  }

 }

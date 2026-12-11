import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

type PageItem = number | '...';

@Component({
  selector: 'app-pagination',
  imports: [RouterLink],
  templateUrl: './pagination.component.html',
})
export class PaginationComponent {

  private router = inject(Router);
  private route = inject(ActivatedRoute);
  currentPage = input<number>(1);
  pages = input(0)
  activePage = linkedSignal(this.currentPage)
  getPagesList = computed(()=>{
    return Array.from({length:this.pages()},(_,i)=>i+1)
  })


  visiblePages = computed<PageItem[]>(() => {
    const total = this.pages();
    const current = this.currentPage();
    const delta = 1;

    if (total <= 5) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }

    const range: number[] = [];
    const result: PageItem[] = [];


    for (let i = 1; i <= total; i++) {
      if (i === 1 || i === total || (i >= current - delta && i <= current + delta)) {
        range.push(i);
      }
    }

    let prev: number | undefined;
    for (const page of range) {
      if (prev !== undefined) {
        if (page - prev === 2) {
          result.push(prev + 1);
        } else if (page - prev > 2) {
          result.push('...');
        }
      }
      result.push(page);
      prev = page;
    }

    return result;
  });

  changePage(delta: number) {
    const nextPage = this.currentPage() + delta;
    if (nextPage < 1 || nextPage > this.pages()) return;

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: nextPage },
      queryParamsHandling: 'merge',
    });
  }





 }

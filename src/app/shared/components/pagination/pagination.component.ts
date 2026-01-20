import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, computed, inject, input, linkedSignal, OnInit, Output, output, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { PaginationService } from './pagination.service';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './pagination.component.html',
})
export class PaginationComponent {

  paginationService = inject(PaginationService);
  router = inject(Router);

  currentPage = input<number>(1);
  totalCount = input<number>(10);
  pageSize = input<number>(10);
  hasPreviousPage = input<boolean>(false);
  hasNextPage = input<boolean>(false);

  activePage = linkedSignal(this.currentPage);
  actualPageSize = linkedSignal(this.pageSize);

  totalPages() {
    return Math.ceil(this.totalCount() / this.pageSize());
  }

  getPagesList() {
    return Array.from({ length: this.totalPages() }, (_, i) => i + 1);
  }

  previousPage() {
    const newPage = this.activePage()! - 1;
    this.activePage.set(newPage);

    // Actualizar la URL con el nuevo número de página
    this.router.navigate([], {
      queryParams: { page: newPage },
      queryParamsHandling: 'merge', // Mantiene otros parámetros existentes
    });
  }

  nextPage() {
    const newPage = this.activePage()! + 1;
    this.activePage.set(newPage);

    // Actualizar la URL con el nuevo número de página
    this.router.navigate([], {
      queryParams: { page: newPage },
      queryParamsHandling: 'merge', // Mantiene otros parámetros existentes
    });
  }

  changePageSize(pageSize: number) {
    this.actualPageSize.set(pageSize);

    // Actualizar la URL con el nuevo tamaño de página y reiniciar la página a 1
    this.router.navigate([], {
      queryParams: { pageSize: pageSize },
      queryParamsHandling: 'merge', // Mantiene otros parámetros existentes
    });
  }


}

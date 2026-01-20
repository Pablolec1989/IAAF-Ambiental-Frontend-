import { CommonModule } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { SearchInputComponent } from "../../../../shared/components/search-input/search-input.component";
import { rxResource } from '@angular/core/rxjs-interop';
import { TipoServicioService } from '../../tipo-servicio.service';
import { map } from 'rxjs';
import { TipoServicioResponse } from '../../interfaces/tipo-servicios.interface';
import { PaginationService } from '@shared/components/pagination/pagination.service';
import { TipoServiciosListComponent } from '../../components/tipo-servicios-list/tipo-servicios-list.component';
import { PagedList } from '@shared/interfaces/PagedList-interface';
import { PaginatedRequest } from '@shared/interfaces/PaginatedRequest-interface';
import { PaginationComponent } from "@shared/components/pagination/pagination.component";
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'tipo-servicios-page',
  standalone: true,
  imports: [
    CommonModule,
    TipoServiciosListComponent,
    SearchInputComponent,
    PaginationComponent
],
  templateUrl: './tipo-servicios-page.component.html',
})
export class TipoServiciosPageComponent {

  tipoServicioService = inject(TipoServicioService);
  paginationService = inject(PaginationService);

  //Parametros de busqueda
  page = signal<number>(1);
  pageSize = signal<number>(1);
  searchTerm = signal<string>('');
  sortColumn = signal<string>('');
  sortOrder = signal<string>('');

  //Respuesta de api
  items = signal<TipoServicioResponse[]>([]);
  totalCount = signal<number>(10);
  hasPreviousPage = signal<boolean>(false);
  hasNextPage = signal<boolean>(false);

// Construyo el objeto reactivo
paginatedRequest = computed<PaginatedRequest>(() => ({
  page: this.paginationService.currentPage(),
  pageSize: this.paginationService.pageSize(),
  searchTerm: this.searchTerm(),
  sortColumn: this.sortColumn(),
  sortOrder: this.sortOrder(),
}));

  deleteId = input<string>();

  //Llamada con rxResource
  tipoServicioResource = rxResource({
    params: () => (this.paginatedRequest()),
    stream: () => {

      return this.tipoServicioService
        .getSearchPaginated(this.paginatedRequest())
        .pipe(
          map((response: PagedList<TipoServicioResponse>) => ({
            items: this.items.set(response.items),
            page: this.page.set(response.page),
            pageSize: this.pageSize.set(response.pageSize),
            totalCount: this.totalCount.set(response.totalCount),
            hasPreviousPage: this.hasPreviousPage.set(response.hasPreviousPage),
            hasNextPage: this.hasNextPage.set(response.hasNextPage),
          }))
        );
      }
  });


  sortChanged(string: { sortColumn: string; sortOrder: string }) {
    this.sortColumn.set(string.sortColumn);
    this.sortOrder.set(string.sortOrder);
    this.tipoServicioResource.reload();
  }

  onDelete(id: string): void {
      this.tipoServicioService.deleteTipoServicio(id).subscribe({
        next: () => {
          // Recargar datos o actualizar la señal
          this.tipoServicioResource.reload();
        },
        error: (err) => {
          console.error('Error al eliminar:', err);
        }
      });
  }





}

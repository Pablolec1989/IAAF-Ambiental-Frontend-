import { Component, computed, inject, input, signal } from "@angular/core";
import { ClientesListComponent } from "../../components/clientes-list/clientes-list.component";
import { ClientesService } from "../../clientes.service";
import { CommonModule } from "@angular/common";
import { rxResource } from "@angular/core/rxjs-interop";
import { PaginationService } from "@shared/components/pagination/pagination.service";
import { map } from "rxjs";
import { ClienteResponse } from "../../cliente.interface";
import { PagedList } from "../../../../shared/interfaces/PagedList-interface";
import { PaginatedRequest } from "@shared/interfaces/PaginatedRequest-interface";
import { SearchInputComponent } from "@shared/components/search-input/search-input.component";
import { PaginationComponent } from "@shared/components/pagination/pagination.component";


@Component({
  selector: 'clientes-page',
  standalone: true,
  imports: [
    CommonModule,
    ClientesListComponent,
    SearchInputComponent,
    PaginationComponent
],
  templateUrl: './clientes-page.component.html',
})
export class ClientePageComponent {

  clientesService = inject(ClientesService);
  paginationService = inject(PaginationService);

  //Parametros de busqueda
  page = signal<number>(1);
  pageSize = signal<number>(10);
  searchTerm = signal<string>('');
  sortColumn = signal<string>('');
  sortOrder = signal<string>('');

  //Respuesta de api
  items = signal<ClienteResponse[]>([]);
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
  clientesResource = rxResource({
    params: () => (this.paginatedRequest()),
    stream: () => {

      return this.clientesService
        .getSearchPaginated(this.paginatedRequest())
        .pipe(
          map((response: PagedList<ClienteResponse>) => {
            this.page.set(response.page);
            this.pageSize.set(response.pageSize);
            this.totalCount.set(response.totalCount);
            this.hasNextPage.set(response.hasNextPage);
            this.hasPreviousPage.set(response.hasPreviousPage);
            return response;
          })
        );
      }
  });

  sortChanged(string: { sortColumn: string; sortOrder: string }) {
    this.sortColumn.set(string.sortColumn);
    this.sortOrder.set(string.sortOrder);
    this.clientesResource.reload();
  }

  onDelete(id: string): void {
    this.clientesService.deleteCliente(id).subscribe({
      next: () => {
        // Recargar datos o actualizar la señal
        this.clientesResource.reload();
      },
      error: (err) => {
        console.error('Error al eliminar:', err);
      }
    });
  }






}

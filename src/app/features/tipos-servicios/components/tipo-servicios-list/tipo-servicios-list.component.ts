import { CommonModule } from '@angular/common';
import { Component, inject, input, output, signal } from '@angular/core';
import { TipoServicioResponse } from '../../interfaces/tipo-servicios.interface';
import { Router, RouterLink } from '@angular/router';
import { TipoServicioService } from '../../tipo-servicio.service';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';

@Component({
  selector: 'tipo-servicios-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    SweetAlert2Module
],
  templateUrl: './tipo-servicios-list.component.html',
})
export class TipoServiciosListComponent {

  tipoServicioService = inject(TipoServicioService);

  tipoServicios = input.required<TipoServicioResponse[]>();
  router = inject(Router);

  sortChanged = output<{ sortColumn: string; sortOrder: string }>();
  sortOrder = signal<string>("asc");
  sortColumn = signal<string>("Nombre");

  errorMessage = input<string | unknown>();
  isLoading = input<boolean>(false);
  isEmpty = input<boolean>(false);

  deleteId = output<string>();

  onSort(column: string) {
    // Alternar el orden entre 'asc' y 'desc'
    this.sortOrder.set(this.sortColumn() === column && this.sortOrder() === 'asc' ? 'desc' : 'asc')
    this.sortColumn.set(column);

    // Emitir el evento con los valores de orden y columna
    this.sortChanged.emit(
      {
        sortColumn: this.sortColumn(),
        sortOrder: this.sortOrder()
      });
  }


  deleteTipoServicio(id: string) {
    this.deleteId.emit(id);
  }

}

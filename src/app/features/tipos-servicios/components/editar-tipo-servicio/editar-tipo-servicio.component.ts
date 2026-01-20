import { CommonModule } from '@angular/common';
import { Component, inject, input, OnInit, signal } from '@angular/core';
import { TipoServiciosFormComponent } from "../tipo-servicios-form/tipo-servicios-form.component";
import { TipoServicioResponse, TipoServicioRequest } from '../../interfaces/tipo-servicios.interface';
import { TipoServicioService } from '../../tipo-servicio.service';
import { map, Observable, of } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-editar-tipo-servicio',
  standalone: true,
  imports: [
    CommonModule,
    TipoServiciosFormComponent
],
  templateUrl: './editar-tipo-servicio.component.html',
})
export class EditarTipoServicioComponent {

  tipoServicioService = inject(TipoServicioService);
  router = inject(Router);
  activatedRoute = inject(ActivatedRoute);
  titulo = signal<string>('Editar Tipo de Servicio');

  tipoServicioId = toSignal(
    this.activatedRoute.paramMap.pipe(
      map(params => params.get('id') as string
      )
    )
  );

  tipoServicioResource = rxResource({
    params: () => ({ id: this.tipoServicioId() }),
    stream: ({ params }) => {
      return this.tipoServicioService
        .getTipoServicioById(params.id!);
    }
  });


  guardarCambios(tipoServicio: TipoServicioRequest) {
    this.tipoServicioService
      .putTipoServicio(this.tipoServicioId()!, tipoServicio).subscribe({
        next: () => {
          this.router.navigate(['/tipoServicios']);
        },
        error: (err) => {
          console.error('Error al actualizar el tipo de servicio', err);
        }
      })
  }

}

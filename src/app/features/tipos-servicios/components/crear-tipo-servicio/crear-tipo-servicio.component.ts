import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { TipoServiciosFormComponent } from "../tipo-servicios-form/tipo-servicios-form.component";
import { TipoServicioRequest } from '../../interfaces/tipo-servicios.interface';
import { TipoServicioService } from '../../tipo-servicio.service';

@Component({
  selector: 'app-crear-tipo-servicio',
  standalone: true,
  imports: [
    CommonModule,
    TipoServiciosFormComponent
],
  templateUrl: './crear-tipo-servicio.component.html',
})
export class CrearTipoServicioComponent {

  private readonly router = inject(Router);
  private readonly tipoServicioService = inject(TipoServicioService);
  titulo = signal<string>('Crear Tipo de Servicio');

  guardarCambios(tipoServicio: TipoServicioRequest) {
    this.tipoServicioService.postTipoServicio(tipoServicio).subscribe({
      next: () => {
        this.router.navigate(['/tipoServicios']);
      },
      error: (err) => {
        console.error('Error al crear el tipo de servicio', err);
      }
    })

  }

}

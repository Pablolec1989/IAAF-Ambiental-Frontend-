import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, input, OnInit, Output, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TipoServicioRequest, TipoServicioResponse } from '../../interfaces/tipo-servicios.interface';
import { FormErrorLabelComponent } from "@shared/components/form-error-label/form-error-label.component";

@Component({
  selector: 'app-tipo-servicios-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    FormErrorLabelComponent
],
  templateUrl: './tipo-servicios-form.component.html',
})
export class TipoServiciosFormComponent implements OnInit {

  @Input() tipoServicio?: TipoServicioResponse;
  tituloPagina = input.required<string>();
  private fb = inject(FormBuilder);
  private router = inject(Router);

  @Output() formPosting = new EventEmitter<TipoServicioRequest>();

  ngOnInit(): void {
    console.log(this.tipoServicio);
    if (this.tipoServicio) {
      this.tipoServicioForm
        .patchValue(this.tipoServicio);
    }
  }

  tipoServicioForm = this.fb.group({
    nombre: ['', [
      Validators['required'],
      Validators['minLength'](3)]
    ],
    descripcion: ['', [
      Validators['required'],
      Validators['minLength'](3)]
    ],
  });


  guardarCambios() {
    console.log(this.tipoServicioForm.value)

    if (!this.tipoServicioForm.valid) {
      return;
    }
    const tipoServicio = this.tipoServicioForm.value as TipoServicioRequest;

    this.formPosting.emit(tipoServicio);

  }


}


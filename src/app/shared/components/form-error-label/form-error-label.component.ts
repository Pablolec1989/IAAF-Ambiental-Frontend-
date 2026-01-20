import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import { AbstractControl, ValidationErrors } from '@angular/forms';
import { FormUtils } from '@utils/form-utils/form.utils';

@Component({
  selector: 'form-error-label',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './form-error-label.component.html',
})
export class FormErrorLabelComponent {

  control = input.required<AbstractControl>();

  getErrorMessage() {
    const errors: ValidationErrors = this.control().errors || {};
    return this.control().touched && Object.keys(errors).length > 0
    ? FormUtils.getTextError(errors) : null
  }

}

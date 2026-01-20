import { CommonModule } from '@angular/common';
import { Component, output, input, linkedSignal, effect } from '@angular/core';

@Component({
  selector: 'search-input',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './search-input.component.html',
})
export class SearchInputComponent {

  searchValue = output<string>();
  initialValue = input<string>('');
  inputValue = linkedSignal(() => this.initialValue() ?? '');

  //El efecto se dispara cada vez que cambia el valor de inputValue(signal)
  debounceEffect = effect((onCleanup) => {
    const value = this.inputValue();

    const timeout = setTimeout(() => {
      this.searchValue.emit(value);
    }, 500);

    onCleanup(() => {
      clearTimeout(timeout);
    })
  });
}

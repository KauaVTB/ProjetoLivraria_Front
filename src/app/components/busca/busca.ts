import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-busca',
  imports: [CommonModule, FormsModule],
  templateUrl: './busca.html',
  styleUrl: './busca.scss',
})
export class Busca {
  term = '';

  @Output() search = new EventEmitter<string>();

  submit(): void {
    const value = this.term.trim();
    if (value.length === 0) {
      return;
    }
    this.search.emit(value);
  }
}

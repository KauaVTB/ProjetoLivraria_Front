import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-livro-button',
  imports: [CommonModule],
  templateUrl: './livro-button.html',
  styleUrl: './livro-button.scss',
})
export class LivroButton {
  @Input() livros: Array<string | { id?: number; titulo?: string; anoPublicacao?: number }> = [];
  isOpen = false;

  toggle(): void {
    this.isOpen = !this.isOpen;
  }
}

import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-cliente-button',
  imports: [CommonModule],
  templateUrl: './cliente-button.html',
  styleUrl: './cliente-button.scss',
})
export class ClienteButton {
  @Input() clientes: Array<string | { id?: number; nome?: string }> = [];
  isOpen = false;

  toggle(): void {
    this.isOpen = !this.isOpen;
  }
}

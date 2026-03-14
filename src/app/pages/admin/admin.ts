import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { EditContainer } from '../../components/edit-container/edit-container';

@Component({
  selector: 'app-admin',
  imports: [CommonModule, EditContainer],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
})
export class Admin {
  activeSection: 'livros' | 'autores' | 'clientes' | 'usuarios' = 'livros';
  showEditContainer = false;

  setSection(section: 'livros' | 'autores' | 'clientes' | 'usuarios'): void {
    this.activeSection = section;
    this.showEditContainer = true;
  }

  closeEditContainer(): void {
    this.showEditContainer = false;
  }

  get sectionTitle(): string {
    switch (this.activeSection) {
      case 'livros':
        return 'Gerenciar Livros';
      case 'autores':
        return 'Gerenciar Autores';
      case 'clientes':
        return 'Gerenciar Clientes';
      case 'usuarios':
        return 'Gerenciar Usuarios';
      default:
        return 'Gerenciar';
    }
  }
}

import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { AutorService } from '../../services/autor-service';
import { ClienteService } from '../../services/cliente-service';
import { LivroService } from '../../services/livro-service';
import { UsuarioService } from '../../services/usuario-service';
import { Busca } from '../busca/busca';
import { CreateAutor } from '../create-autor/create-autor';
import { CreateCliente } from '../create-cliente/create-cliente';
import { CreateLivro } from '../create-livro/create-livro';
import { CreateUsuario } from '../create-usuario/create-usuario';
import { Autor } from '../../types/autores';
import { Cliente } from '../../types/clientes';
import { Livro } from '../../types/livros';
import { Usuario } from '../../types/usuarios';

@Component({
  selector: 'app-edit-container',
  imports: [CommonModule, Busca, CreateLivro, CreateAutor, CreateCliente, CreateUsuario],
  templateUrl: './edit-container.html',
  styleUrl: './edit-container.scss',
})
export class EditContainer implements OnChanges {
  @Input() opcao: 'livros' | 'autores' | 'clientes' | 'usuarios' = 'livros';
  @Output() close = new EventEmitter<void>();

  loading = false;
  erro = '';
  items: Array<{ id?: number; label?: string }> = [];
  filteredItems: Array<{ id?: number; label?: string }> = [];
  action: 'criar' | 'alterar' | 'deletar' = 'criar';
  showCreateModal = false;
  showDeleteConfirm = false;

  searchLoading = false;
  searchError = '';
  livrosData: Livro[] = [];
  autoresData: Autor[] = [];
  clientesData: Cliente[] = [];
  usuariosData: Usuario[] = [];

  selectedLivro: Livro | null = null;
  selectedAutor: Autor | null = null;
  selectedCliente: Cliente | null = null;
  selectedUsuario: Usuario | null = null;

  constructor(
    private livroService: LivroService,
    private autorService: AutorService,
    private clienteService: ClienteService,
    private usuarioService: UsuarioService
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['opcao']) {
      this.loadData();
      this.action = 'criar';
      this.showCreateModal = false;
      this.resetSearch();
    }
  }

  loadData(): void {
    this.loading = true;
    this.erro = '';
    this.items = [];
    this.filteredItems = [];
    this.livrosData = [];
    this.autoresData = [];
    this.clientesData = [];
    this.usuariosData = [];

    switch (this.opcao) {
      case 'livros':
        this.livroService.findAll().subscribe({
          next: (data) => {
            this.livrosData = data;
            this.items = data.map((item) => ({ id: item.id, label: item.titulo }));
            this.filteredItems = [...this.items];
            this.loading = false;
          },
          error: () => this.handleError(),
        });
        break;
      case 'autores':
        this.autorService.findAll().subscribe({
          next: (data) => {
            this.autoresData = data;
            this.items = data.map((item) => ({ id: item.id, label: item.nome }));
            this.filteredItems = [...this.items];
            this.loading = false;
          },
          error: () => this.handleError(),
        });
        break;
      case 'clientes':
        this.clienteService.findAll().subscribe({
          next: (data) => {
            this.clientesData = data;
            this.items = data.map((item) => ({ id: item.id, label: item.nome }));
            this.filteredItems = [...this.items];
            this.loading = false;
          },
          error: () => this.handleError(),
        });
        break;
      case 'usuarios':
        this.usuarioService.findAll().subscribe({
          next: (data) => {
            this.usuariosData = data;
            this.items = data.map((item) => ({ id: item.id, label: item.nome }));
            this.filteredItems = [...this.items];
            this.loading = false;
          },
          error: () => this.handleError(),
        });
        break;
    }
  }

  setAction(action: 'criar' | 'alterar' | 'deletar'): void {
    this.action = action;
    this.showCreateModal = action === 'criar';
    this.showDeleteConfirm = false;
    this.resetSearch();
  }

  closeContainer(): void {
    this.close.emit();
  }

  findItemsByLabel(term: string): void {
    const normalized = term.toLowerCase();
    this.filteredItems = this.items.filter((item) =>
      (item.label ?? '').toLowerCase().includes(normalized)
    );
  }

  onItemClick(item: { id?: number; label?: string }): void {
    this.clearSelected();

    switch (this.opcao) {
      case 'livros': {
        if (!item.id) {
          return;
        }
        const livro = this.livrosData.find((l) => l.id === item.id) ?? null;
        if (!livro) {
          return;
        }
        this.selectedLivro = livro;
        break;
      }
      case 'autores': {
        if (!item.id) {
          return;
        }
        const autor = this.autoresData.find((a) => a.id === item.id) ?? null;
        if (!autor) {
          return;
        }
        this.selectedAutor = autor;
        break;
      }
      case 'clientes': {
        if (!item.id) {
          return;
        }
        const cliente = this.clientesData.find((c) => c.id === item.id) ?? null;
        if (!cliente) {
          return;
        }
        this.selectedCliente = cliente;
        break;
      }
      case 'usuarios': {
        const usuario =
          this.usuariosData.find((u) => (item.id ? u.id === item.id : u.nome === item.label)) ?? null;
        if (!usuario) {
          return;
        }
        this.selectedUsuario = usuario;
        break;
      }
    }

    if (this.opcao === 'usuarios' && this.action === 'alterar') {
      this.erro = 'Atualizacao de usuarios nao disponivel.';
      return;
    }

    if (this.opcao === 'usuarios' && this.action === 'deletar' && !this.selectedUsuario?.id) {
      this.erro = 'Nao foi possivel deletar: usuario sem id retornado pela API.';
      return;
    }

    if (this.action === 'alterar') {
      this.showCreateModal = true;
    }

    if (this.action === 'deletar') {
      this.showDeleteConfirm = true;
    }
  }

  private resetSearch(): void {
    this.searchLoading = false;
    this.searchError = '';
    this.clearSelected();
    this.filteredItems = [...this.items];
  }

  private clearSelected(): void {
    this.selectedLivro = null;
    this.selectedAutor = null;
    this.selectedCliente = null;
    this.selectedUsuario = null;
  }

  closeCreateModal(): void {
    this.showCreateModal = false;
  }

  closeDeleteConfirm(): void {
    this.showDeleteConfirm = false;
  }

  confirmDelete(): void {
    switch (this.opcao) {
      case 'livros': {
        if (!this.selectedLivro?.id) {
          return;
        }
        this.livroService.delete(this.selectedLivro.id).subscribe({
          next: () => {
            this.showDeleteConfirm = false;
            this.selectedLivro = null;
            this.loadData();
          },
          error: () => {
            this.erro = 'Erro ao deletar livro';
          },
        });
        break;
      }
      case 'autores': {
        if (!this.selectedAutor?.id) {
          return;
        }
        this.autorService.delete(this.selectedAutor.id).subscribe({
          next: () => {
            this.showDeleteConfirm = false;
            this.selectedAutor = null;
            this.loadData();
          },
          error: () => {
            this.erro = 'Erro ao deletar autor';
          },
        });
        break;
      }
      case 'clientes': {
        if (!this.selectedCliente?.id) {
          return;
        }
        this.clienteService.delete(this.selectedCliente.id).subscribe({
          next: () => {
            this.showDeleteConfirm = false;
            this.selectedCliente = null;
            this.loadData();
          },
          error: () => {
            this.erro = 'Erro ao deletar cliente';
          },
        });
        break;
      }
      case 'usuarios': {
        if (!this.selectedUsuario?.id) {
          return;
        }
        this.usuarioService.delete(this.selectedUsuario.id).subscribe({
          next: () => {
            this.showDeleteConfirm = false;
            this.selectedUsuario = null;
            this.loadData();
          },
          error: () => {
            this.erro = 'Erro ao deletar usuario';
          },
        });
        break;
      }
    }
  }

  private handleError(): void {
    this.erro = 'Erro ao carregar dados';
    this.loading = false;
  }

  isSelected(item: { id?: number; label?: string }): boolean {
    if (this.selectedLivro?.id) {
      return this.selectedLivro.id === item.id;
    }
    if (this.selectedAutor?.id) {
      return this.selectedAutor.id === item.id;
    }
    if (this.selectedCliente?.id) {
      return this.selectedCliente.id === item.id;
    }
    if (this.selectedUsuario?.id) {
      return this.selectedUsuario.id === item.id;
    }

    const selectedLabel =
      this.selectedLivro?.titulo ||
      this.selectedAutor?.nome ||
      this.selectedCliente?.nome ||
      this.selectedUsuario?.nome;

    return selectedLabel !== undefined && selectedLabel === item.label;
  }
}

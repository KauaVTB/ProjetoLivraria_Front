import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ClienteService } from '../../services/cliente-service';
import { LivroService } from '../../services/livro-service';
import { Cliente } from '../../types/clientes';
import { Livro } from '../../types/livros';

@Component({
  selector: 'app-create-cliente',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-cliente.html',
  styleUrl: './create-cliente.scss',
})
export class CreateCliente implements OnInit, OnChanges {
  @Input() mode: 'create' | 'update' = 'create';
  @Input() cliente: Cliente | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() created = new EventEmitter<void>();

  livros: Livro[] = [];
  loading = false;
  error = '';

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private clienteService: ClienteService,
    private livroService: LivroService
  ) {
    this.form = this.fb.group({
      nome: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      livroIds: [[]],
    });
  }

  ngOnInit(): void {
    this.livroService.findAll().subscribe({
      next: (data) => {
        this.livros = data;
        this.patchFormForEdit();
      },
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const livroIds = this.normalizeIds(this.form.value.livroIds as Array<string | number> | null);

    const payload = {
      nome: this.form.value.nome as string,
      email: this.form.value.email as string,
      livro_id: livroIds.length > 0 ? livroIds : null,
    };

    this.loading = true;
    this.error = '';

    const request$ =
      this.mode === 'update' && this.cliente?.id
        ? this.clienteService.update(this.cliente.id, payload)
        : this.clienteService.create(payload);

    request$.subscribe({
      next: () => {
        this.loading = false;
        this.created.emit();
        this.close.emit();
      },
      error: () => {
        this.error = this.mode === 'update' ? 'Erro ao alterar cliente' : 'Erro ao criar cliente';
        this.loading = false;
      },
    });
  }

  closeModal(): void {
    this.close.emit();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['cliente']) {
      this.patchFormForEdit();
    }
  }

  private patchFormForEdit(): void {
    if (this.mode !== 'update' || !this.cliente) {
      return;
    }

    const selectedIds = this.mapLivroIdsFromCliente();

    this.form.patchValue({
      nome: this.cliente.nome,
      email: this.cliente.email,
      livroIds: selectedIds.map(String),
    });
  }

  private mapLivroIdsFromCliente(): number[] {
    const ids: number[] = [];

    if (Array.isArray(this.cliente?.livro_id)) {
      for (const item of this.cliente?.livro_id ?? []) {
        const asNumber = Number(item);
        if (Number.isFinite(asNumber)) {
          ids.push(asNumber);
          continue;
        }

        const found = this.livros.find((livro) => livro.titulo === item);
        if (found?.id) {
          ids.push(found.id);
        }
      }
    }

    if (Array.isArray(this.cliente?.livros)) {
      for (const item of this.cliente?.livros ?? []) {
        if (typeof item === 'string') {
          const found = this.livros.find((livro) => livro.titulo === item);
          if (found?.id) {
            ids.push(found.id);
          }
          continue;
        }

        if (item && typeof item === 'object' && item.id) {
          ids.push(item.id);
        }
      }
    }

    return Array.from(new Set(ids));
  }

  private normalizeIds(values: Array<string | number> | null): number[] {
    if (!values) {
      return [];
    }

    return values
      .map((value) => Number(value))
      .filter((value) => Number.isFinite(value));
  }
}

import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AutorService } from '../../services/autor-service';
import { LivroService } from '../../services/livro-service';
import { Autor } from '../../types/autores';
import { Livro } from '../../types/livros';

@Component({
  selector: 'app-create-autor',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-autor.html',
  styleUrl: './create-autor.scss',
})
export class CreateAutor implements OnInit, OnChanges {
  @Input() mode: 'create' | 'update' = 'create';
  @Input() autor: Autor | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() created = new EventEmitter<void>();

  livros: Livro[] = [];
  loading = false;
  error = '';

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private autorService: AutorService,
    private livroService: LivroService
  ) {
    this.form = this.fb.group({
      nome: ['', Validators.required],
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
      livros: livroIds.length > 0 ? livroIds : null,
    };

    this.loading = true;
    this.error = '';

    const request$ =
      this.mode === 'update' && this.autor?.id
        ? this.autorService.update(this.autor.id, payload)
        : this.autorService.create(payload);

    request$.subscribe({
      next: () => {
        this.loading = false;
        this.created.emit();
        this.close.emit();
      },
      error: () => {
        this.error = this.mode === 'update' ? 'Erro ao alterar autor' : 'Erro ao criar autor';
        this.loading = false;
      },
    });
  }

  closeModal(): void {
    this.close.emit();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['autor']) {
      this.patchFormForEdit();
    }
  }

  private patchFormForEdit(): void {
    if (this.mode !== 'update' || !this.autor) {
      return;
    }

    const selectedIds = this.mapLivroIdsFromAutor();

    this.form.patchValue({
      nome: this.autor.nome,
      livroIds: selectedIds.map(String),
    });
  }

  private mapLivroIdsFromAutor(): number[] {
    if (!this.autor?.livros) {
      return [];
    }

    const ids: number[] = [];

    for (const item of this.autor.livros) {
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

    return ids;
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

import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AutorService } from '../../services/autor-service';
import { LivroService } from '../../services/livro-service';
import { Autor } from '../../types/autores';
import { Livro } from '../../types/livros';

@Component({
  selector: 'app-create-livro',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-livro.html',
  styleUrl: './create-livro.scss',
})
export class CreateLivro implements OnInit, OnChanges {
  @Input() mode: 'create' | 'update' = 'create';
  @Input() livro: Livro | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() created = new EventEmitter<void>();

  autores: Autor[] = [];
  anos: string[] = [];
  loading = false;
  error = '';

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private autorService: AutorService,
    private livroService: LivroService
  ) {
    this.form = this.fb.group({
      titulo: ['', Validators.required],
      autorId: ['', Validators.required],
      anoPublicacao: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.autorService.findAll().subscribe({
      next: (data) => {
        this.autores = data;
        this.patchFormForEdit();
      },
    });

    const currentYear = new Date().getFullYear();
    this.anos = Array.from({ length: 101 }, (_, i) => String(currentYear - i));
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = {
      titulo: this.form.value.titulo as string,
      autor_id: Number(this.form.value.autorId),
      anoPublicacao: Number(this.form.value.anoPublicacao),
      cliente_id: [],
    };

    this.loading = true;
    this.error = '';

    const request$ =
      this.mode === 'update' && this.livro?.id
        ? this.livroService.update(this.livro.id, payload)
        : this.livroService.create(payload);

    request$.subscribe({
      next: () => {
        this.loading = false;
        this.created.emit();
        this.close.emit();
      },
      error: () => {
        this.error = this.mode === 'update' ? 'Erro ao alterar livro' : 'Erro ao criar livro';
        this.loading = false;
      },
    });
  }

  closeModal(): void {
    this.close.emit();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['livro']) {
      this.patchFormForEdit();
    }
  }

  private patchFormForEdit(): void {
    if (this.mode !== 'update' || !this.livro) {
      return;
    }

    const autorId = this.findAutorIdByName(this.livro.autor);
    this.form.patchValue({
      titulo: this.livro.titulo,
      autorId: autorId ? String(autorId) : '',
      anoPublicacao: this.livro.anoPublicacao ? String(this.livro.anoPublicacao) : '',
    });
  }

  private findAutorIdByName(autorName: string): number | null {
    if (!autorName) {
      return null;
    }
    const found = this.autores.find((autor) => autor.nome === autorName);
    return found?.id ?? null;
  }
}

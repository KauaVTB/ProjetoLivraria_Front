import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { LivroButton } from '../../components/livro-button/livro-button';
import { AutorService } from '../../services/autor-service';
import { Autor as AutorModel } from '../../types/autores';

@Component({
  selector: 'app-autor',
  imports: [CommonModule, LivroButton],
  templateUrl: './autor.html',
  styleUrl: './autor.scss',
})
export class Autor implements OnInit {
  autores: AutorModel[] = [];
  loading = false;
  erro = '';

  constructor(private autorService: AutorService) {}

  ngOnInit(): void {
    this.loading = true;
    this.autorService.findAll().subscribe({
      next: (data) => {
        this.autores = data;
        this.loading = false;
      },
      error: () => {
        this.erro = 'Erro ao carregar autores';
        this.loading = false;
      },
    });
  }
}

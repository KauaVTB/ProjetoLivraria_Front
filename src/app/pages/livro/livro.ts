import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { LivroService } from '../../services/livro-service';
import { Livro as LivroModel } from '../../types/livros';
import { ClienteButton } from "../../components/cliente-button/cliente-button";

@Component({
  selector: 'app-livro',
  imports: [CommonModule, ClienteButton],
  templateUrl: './livro.html',
  styleUrl: './livro.scss',
})
export class Livro implements OnInit {
  livros: LivroModel[] = [];
  loading = false;
  erro = '';

  constructor(private livroService: LivroService) {}

  ngOnInit(): void {
    this.loading = true;
    this.livroService.findAll().subscribe({
      next: (data) => {
        this.livros = data;
        this.loading = false;
      },
      error: () => {
        this.erro = 'Erro ao carregar livros';
        this.loading = false;
      },
    });
  }
}

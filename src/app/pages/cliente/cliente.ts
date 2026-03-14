import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { LivroButton } from '../../components/livro-button/livro-button';
import { ClienteService } from '../../services/cliente-service';
import { Cliente as ClienteModel } from '../../types/clientes';

@Component({
  selector: 'app-cliente',
  imports: [CommonModule , LivroButton],
  templateUrl: './cliente.html',
  styleUrl: './cliente.scss',
})
export class Cliente implements OnInit {
  clientes: ClienteModel[] = [];
  loading = false;
  erro = '';

  constructor(private clienteService: ClienteService) {}

  ngOnInit(): void {
    this.loading = true;
    this.clienteService.findAll().subscribe({
      next: (data) => {
        this.clientes = data;
        this.loading = false;
      },
      error: () => {
        this.erro = 'Erro ao carregar clientes';
        this.loading = false;
      },
    });
  }
}


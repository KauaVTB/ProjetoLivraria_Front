import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { map } from "rxjs";
import { Livro } from "../types/livros";

@Injectable({ providedIn: 'root' })
export class LivroService {
  constructor(private http: HttpClient) {}

  findAll() {
    return this.http.get<Livro[] | { content?: Livro[] }>('http://localhost:8080/api/livros/findAll').pipe(
      map((response) => {
        const list = Array.isArray(response)
          ? response
          : response?.content && Array.isArray(response.content)
            ? response.content
            : [];

        return list.map((livro) => {
          const clientesFromSingular = Array.isArray(livro.cliente)
            ? livro.cliente.map((nome) => ({ nome }))
            : [];
          const clientesFromPlural = Array.isArray(livro.clientes)
            ? livro.clientes.map((item) => (typeof item === 'string' ? { nome: item } : item))
            : [];

          const mergedClientes =
            clientesFromPlural.length > 0 ? clientesFromPlural : clientesFromSingular;

          return {
            ...livro,
            clientes: mergedClientes,
          };
        });
      })
    );
  }
}

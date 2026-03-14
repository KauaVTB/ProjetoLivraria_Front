import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { map } from "rxjs";
import { Livro } from "../types/livros";

@Injectable({ providedIn: 'root' })
export class LivroService {
  constructor(private http: HttpClient) {}

  create(payload: { titulo: string; autor_id: number; anoPublicacao: number; cliente_id: number[] }) {
    return this.http.post('http://localhost:8080/api/livros/create', payload, { responseType: 'text' });
  }

  update(id: number, payload: { titulo: string; autor_id: number; anoPublicacao: number; cliente_id: number[] }) {
    return this.http.put(`http://localhost:8080/api/livros/update/${id}`, payload, { responseType: 'text' });
  }

  delete(id: number) {
    return this.http.delete(`http://localhost:8080/api/livros/delete/${id}`, { responseType: 'text' });
  }

  findByTitulo(titulo: string) {
    const encoded = encodeURIComponent(titulo);
    return this.http.get<Livro[] | Livro | { content?: Livro[] }>(`http://localhost:8080/api/livros/findByTitulo/${encoded}`).pipe(
      map((response) => {
        const list = Array.isArray(response)
          ? response
          : response && 'id' in response
            ? [response as Livro]
            : response?.content && Array.isArray(response.content)
              ? response.content
              : [];

        return list.map((livro) => {
          const clientesFromSingular = Array.isArray(livro.cliente)
            ? livro.cliente.map((nomeCliente) => ({ nome: nomeCliente }))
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

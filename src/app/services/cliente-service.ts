import { Injectable } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { map } from "rxjs";
import { Cliente } from '../types/clientes';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {
constructor(private http: HttpClient){}
create(payload: { nome: string; email: string; livro_id: number[] | null }) {
  return this.http.post('http://localhost:8080/api/clientes/create', payload, { responseType: 'text' });
}

update(id: number, payload: { nome: string; email: string; livro_id: number[] | null }) {
  return this.http.put(`http://localhost:8080/api/clientes/update/${id}`, payload, { responseType: 'text' });
}

delete(id: number) {
  return this.http.delete(`http://localhost:8080/api/clientes/delete/${id}`, { responseType: 'text' });
}

findAll(){
  return this.http.get<Cliente[] | { content?: Cliente[] }>('http://localhost:8080/api/clientes/findAll').pipe(
          map((response) => {
            const list = Array.isArray(response)
              ? response
              : response?.content && Array.isArray(response.content)
                ? response.content
                : [];
  
            return list
              .filter((cliente) => typeof cliente.nome === 'string' && cliente.nome.trim().length > 0)
              .map((cliente) => {
                const livros = Array.isArray(cliente.livros)
                  ? cliente.livros.map((item) => (typeof item === 'string' ? { titulo: item } : item))
                  : [];
                const livrosFromLivroId = Array.isArray(cliente.livro_id)
                  ? cliente.livro_id.map((titulo) => ({ titulo }))
                  : [];
  
                return {
                  ...cliente,
                  livros: livros.length > 0 ? livros : livrosFromLivroId,
                };
              });
          })
        );
}

}

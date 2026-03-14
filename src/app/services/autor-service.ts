import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { map } from "rxjs";
import { Autor } from "../types/autores";


@Injectable({
  providedIn: 'root',
})
export class AutorService {
  constructor (private http: HttpClient){}
  create(payload: { nome: string; livros: number[] | null }) {
      return this.http.post('http://localhost:8080/api/autores/create', payload, { responseType: 'text' });
  }

  update(id: number, payload: { nome: string; livros: number[] | null }) {
      return this.http.put(`http://localhost:8080/api/autores/update/${id}`, payload, { responseType: 'text' });
  }

  delete(id: number) {
      return this.http.delete(`http://localhost:8080/api/autores/delete/${id}`, { responseType: 'text' });
  }

  findAll() {
      return this.http.get<Autor[] | { content?: Autor[] }>('http://localhost:8080/api/autores/findAll').pipe(
        map((response) => {
          const list = Array.isArray(response)
            ? response
            : response?.content && Array.isArray(response.content)
              ? response.content
              : [];

          return list
            .filter((autor) => typeof autor.nome === 'string' && autor.nome.trim().length > 0)
            .map((autor) => {
              const livros = Array.isArray(autor.livros)
                ? autor.livros.map((item) => (typeof item === 'string' ? { titulo: item } : item))
                : [];

              return {
                ...autor,
                livros,
              };
            });
        })
      );
    }
  }

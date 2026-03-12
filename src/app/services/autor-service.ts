import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { map } from "rxjs";
import { Autor } from "../types/autores";


@Injectable({
  providedIn: 'root',
})
export class AutorService {
  constructor (private http: HttpClient){}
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

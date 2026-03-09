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
        if (Array.isArray(response)) {
          return response;
        }

        if (response?.content && Array.isArray(response.content)) {
          return response.content;
        }

        return [];
      })
    );
  }
}

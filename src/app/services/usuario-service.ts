import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { Usuario } from '../types/usuarios';

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  constructor(private http: HttpClient) {}

  findAll() {
    return this.http
      .get<Usuario[] | { content?: Usuario[] }>('http://localhost:8080/api/usuarios/findAll')
      .pipe(
        map((response) => {
          const list = Array.isArray(response)
            ? response
            : response?.content && Array.isArray(response.content)
              ? response.content
              : [];

          return list.filter((user) => typeof user.nome === 'string' && user.nome.trim().length > 0);
        })
      );
  }

  create(payload: { login: string; password: string; role: 'ADMIN' | 'USER' }) {
    return this.http.post('http://localhost:8080/auth/register', payload, { responseType: 'text' });
  }

  delete(id: number) {
    return this.http.delete(`http://localhost:8080/api/usuarios/delete/${id}`, { responseType: 'text' });
  }
}

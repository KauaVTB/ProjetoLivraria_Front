import { Component } from '@angular/core';
import { AuthSessionService } from '../../services/auth-session.service';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  nomeUsuario: string;

  constructor(private authSessionService: AuthSessionService) {
    this.nomeUsuario = this.authSessionService.getUsername() || 'Usuario';
  }
}

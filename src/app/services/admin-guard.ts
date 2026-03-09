import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { AuthSessionService } from './auth-session.service';

@Injectable({
  providedIn: 'root',
})
export class AdminGuard implements CanActivate {
  constructor(
    private router: Router,
    private authSessionService: AuthSessionService
  ) {}

  canActivate(): boolean | UrlTree {
    if (!this.authSessionService.isAuthenticated()) {
      return this.router.createUrlTree(['/login']);
    }

    if (this.authSessionService.hasRole('ADMIN')) {
      return true;
    }

    return this.router.createUrlTree(['/home']);
  }
}

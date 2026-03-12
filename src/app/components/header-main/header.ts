import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthSessionService } from '../../services/auth-session.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  isMenuOpen = false;

  constructor(
    private authSessionService: AuthSessionService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
    this.cdr.detectChanges();
  }

  closeMenu(): void {
    this.isMenuOpen = false;
    this.cdr.detectChanges();
  }

  isAdmin(): boolean {
    return this.authSessionService.hasRole('ADMIN');
  }

  logout(): void {
    this.authSessionService.logout();
    this.router.navigate(['/login']);
  }
}

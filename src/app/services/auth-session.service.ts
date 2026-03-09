import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthSessionService {
  getToken(): string | null {
    return sessionStorage.getItem('auth-token');
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  getUsername(): string {
    const username = sessionStorage.getItem('username');
    if (!username || username === 'undefined' || username === 'null') {
      return '';
    }
    return username;
  }

  logout(): void {
    sessionStorage.removeItem('auth-token');
    sessionStorage.removeItem('username');
  }

  hasRole(role: string): boolean {
    const normalizedRole = this.normalizeRole(role);
    const roles = this.getRoles().map((item) => this.normalizeRole(item));
    return roles.includes(normalizedRole);
  }

  getRoles(): string[] {
    const token = this.getToken();
    if (!token) {
      return [];
    }

    const payload = this.decodeJwtPayload(token);
    if (!payload) {
      return [];
    }

    const candidates = [
      payload['roles'],
      payload['authorities'],
      payload['role'],
      payload['scope'],
      payload['scp'],
      payload['realm_access'],
    ];

    for (const candidate of candidates) {
      const parsed = this.parseRoles(candidate);
      if (parsed.length > 0) {
        return parsed;
      }
    }

    return [];
  }

  private parseRoles(value: unknown): string[] {
    if (Array.isArray(value)) {
      const roles: string[] = [];
      for (const item of value) {
        if (typeof item === 'string') {
          roles.push(...this.splitRoleString(item));
        } else if (
          typeof item === 'object' &&
          item !== null &&
          'authority' in item &&
          typeof (item as { authority: unknown }).authority === 'string'
        ) {
          roles.push(...this.splitRoleString((item as { authority: string }).authority));
        }
      }
      return roles;
    }

    if (typeof value === 'string') {
      return this.splitRoleString(value);
    }

    if (typeof value === 'object' && value !== null) {
      const rolesField = (value as { roles?: unknown }).roles;
      const authoritiesField = (value as { authorities?: unknown }).authorities;

      const roles = this.parseRoles(rolesField);
      if (roles.length > 0) {
        return roles;
      }

      return this.parseRoles(authoritiesField);
    }

    return [];
  }

  private splitRoleString(value: string): string[] {
    return value
      .split(/[,\s]+/)
      .map((item) => item.trim())
      .filter((item) => item.length > 0);
  }

  private decodeJwtPayload(token: string): Record<string, unknown> | null {
    const parts = token.split('.');
    if (parts.length < 2) {
      return null;
    }

    try {
      const base64Payload = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      const padding = '='.repeat((4 - (base64Payload.length % 4)) % 4);
      const normalizedPayload = `${base64Payload}${padding}`;
      const decoded = atob(normalizedPayload);
      return JSON.parse(decoded) as Record<string, unknown>;
    } catch {
      return null;
    }
  }

  private normalizeRole(role: string): string {
    return role.replace(/^ROLE_/, '').trim().toUpperCase();
  }
}

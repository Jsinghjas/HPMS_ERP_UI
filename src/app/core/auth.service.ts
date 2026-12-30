import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from './environment';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthenticatedUser {
  username: string;
  token: string;
}

const AUTH_STORAGE_KEY = 'hpms.auth';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);

  login(credentials: LoginRequest): Observable<AuthenticatedUser> {
    return this.http
      .post<AuthenticatedUser>(`${environment.apiUrl}/auth/login`, credentials)
      .pipe(tap((user) => sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user))));
  }

  getToken(): string | null {
    return this.getUser()?.token ?? null;
  }

  getUser(): AuthenticatedUser | null {
    const storedUser = sessionStorage.getItem(AUTH_STORAGE_KEY);
    if (!storedUser) {
      return null;
    }

    try {
      return JSON.parse(storedUser) as AuthenticatedUser;
    } catch {
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
      return null;
    }
  }

  isAuthenticated(): boolean {
    return Boolean(this.getToken());
  }

  logout(): void {
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
  }
}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map, tap } from 'rxjs';

import { ApiResponse } from '../models/admin.model';
import { AuthResponse, LoginRequest } from '../models/auth.model';
import { API_BASE_URL } from './api.config';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly loginUrl = `${API_BASE_URL}/auntenticar/login`;
  private readonly tokenKey = 'nailstudio.auth.token';
  private readonly userKey = 'nailstudio.auth.user';

  constructor(private http: HttpClient) {}

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse | ApiResponse<AuthResponse>>(this.loginUrl, credentials).pipe(
      map((response) => {
        const authResponse = 'datos' in response ? response.datos : response;
        if (!authResponse?.token || !authResponse.user) {
          throw new Error('La respuesta de autenticación no contiene token y usuario.');
        }
        return authResponse;
      }),
      tap((response) => {
        sessionStorage.setItem(this.tokenKey, response.token);
        sessionStorage.setItem(this.userKey, JSON.stringify(response.user));
      })
    );
  }

  isAuthenticated(): boolean {
    return Boolean(sessionStorage.getItem(this.tokenKey));
  }

  logout(): void {
    sessionStorage.removeItem(this.tokenKey);
    sessionStorage.removeItem(this.userKey);
  }
}

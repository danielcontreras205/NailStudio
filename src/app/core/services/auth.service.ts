import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map, tap } from 'rxjs';

import { ApiResponse } from '../models/admin.model';
import { AuthResponse, LoginRequest } from '../models/auth.model';
import { User } from '../models/user.model';
import { API_BASE_URL } from './api.config';

/**
 * Servicio del área de autenticación: valida la respuesta de login y conserva
 * los datos de sesión en sessionStorage para su uso durante la sesión actual.
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly loginUrl = `${API_BASE_URL}/auntenticar/login`;
  private readonly tokenKey = 'nailstudio.auth.token';
  private readonly userKey = 'nailstudio.auth.user';

  /** Recibe el cliente HTTP usado para comunicarse con el endpoint de login. */
  constructor(private http: HttpClient) {}

  /** Envía credenciales, normaliza la respuesta de la API y persiste el token y usuario. */
  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse | ApiResponse<AuthResponse>>(this.loginUrl, credentials).pipe(
      map((response) => {
        // Aceptar tanto la respuesta directa como la respuesta envuelta del backend.
        const authResponse = 'datos' in response ? response.datos : response;
        if (!authResponse?.token || !authResponse.user) {
          throw new Error('La respuesta de autenticación no contiene token y usuario.');
        }
        return authResponse;
      }),
      // Persistir la sesión únicamente después de validar los datos recibidos.
      tap((response) => {
        sessionStorage.setItem(this.tokenKey, response.token);
        sessionStorage.setItem(this.userKey, JSON.stringify(response.user));
      })
    );
  }

  /** Indica si hay un token guardado para la sesión actual. */
  isAuthenticated(): boolean {
    return Boolean(sessionStorage.getItem(this.tokenKey));
  }

  /** Recupera el usuario de la sesión si los datos almacenados son válidos. */
  getCurrentUser(): User | null {
    const storedUser = sessionStorage.getItem(this.userKey);
    if (!storedUser) {
      return null;
    }

    try {
      const user: unknown = JSON.parse(storedUser);
      if (typeof user !== 'object' || user === null) {
        return null;
      }

      const storedUserFields = user as Record<string, unknown>;
      return typeof storedUserFields['usuarioId'] === 'number' &&
        Number.isSafeInteger(storedUserFields['usuarioId']) &&
        storedUserFields['usuarioId'] > 0 &&
        typeof storedUserFields['usuarioUuid'] === 'string' &&
        typeof storedUserFields['usuarioUsuario'] === 'string' &&
        (typeof storedUserFields['rolId'] === 'number' || storedUserFields['rolId'] === null)
        ? user as User
        : null;
    } catch (error) {
      if (error instanceof SyntaxError) {
        return null;
      }
      throw error;
    }
  }

  /** Elimina las credenciales y los datos de usuario almacenados en la sesión. */
  logout(): void {
    sessionStorage.removeItem(this.tokenKey);
    sessionStorage.removeItem(this.userKey);
  }
}

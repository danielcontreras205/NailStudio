import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiResponse, UsuarioRecord } from '../models/admin.model';
import { API_BASE_URL } from './api.config';

/**
 * Servicio del módulo de usuarios para listar y mantener cuentas de acceso
 * mediante los endpoints REST disponibles.
 */
@Injectable({ providedIn: 'root' })
export class UsuarioApiService {
  private readonly url = `${API_BASE_URL}/usuario`;

  /** Recibe el cliente HTTP para consultar y mantener cuentas de usuario. */
  constructor(private readonly http: HttpClient) {}

  /** Consulta las cuentas de usuario registradas. */
  listar(): Observable<ApiResponse<UsuarioRecord[]>> {
    return this.http.get<ApiResponse<UsuarioRecord[]>>(`${this.url}/listUsuario`);
  }

  /** Envía los datos para crear una cuenta de usuario. */
  crear(record: Record<string, unknown>): Observable<ApiResponse<UsuarioRecord>> {
    return this.http.post<ApiResponse<UsuarioRecord>>(`${this.url}/guardar`, record);
  }

  /** Envía los cambios de una cuenta existente. */
  actualizar(record: Record<string, unknown>): Observable<ApiResponse<UsuarioRecord>> {
    return this.http.put<ApiResponse<UsuarioRecord>>(`${this.url}/actualizar`, record);
  }

  /** Solicita la eliminación de una cuenta por identificador. */
  eliminar(id: number): Observable<ApiResponse<boolean>> {
    return this.http.delete<ApiResponse<boolean>>(`${this.url}/eliminar/${id}`);
  }
}

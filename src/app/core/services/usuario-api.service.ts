import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiResponse, UsuarioRecord } from '../models/admin.model';
import { API_BASE_URL } from './api.config';

@Injectable({ providedIn: 'root' })
export class UsuarioApiService {
  private readonly url = `${API_BASE_URL}/usuario`;

  constructor(private readonly http: HttpClient) {}

  listar(): Observable<ApiResponse<UsuarioRecord[]>> {
    return this.http.get<ApiResponse<UsuarioRecord[]>>(`${this.url}/listUsuario`);
  }

  crear(record: Record<string, unknown>): Observable<ApiResponse<UsuarioRecord>> {
    return this.http.post<ApiResponse<UsuarioRecord>>(`${this.url}/guardar`, record);
  }

  actualizar(record: Record<string, unknown>): Observable<ApiResponse<UsuarioRecord>> {
    return this.http.put<ApiResponse<UsuarioRecord>>(`${this.url}/actualizar`, record);
  }

  eliminar(id: number): Observable<ApiResponse<boolean>> {
    return this.http.delete<ApiResponse<boolean>>(`${this.url}/eliminar/${id}`);
  }
}

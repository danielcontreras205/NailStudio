import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiResponse, PersonaRecord } from '../models/admin.model';
import { API_BASE_URL } from './api.config';

@Injectable({ providedIn: 'root' })
export class PersonaApiService {
  private readonly url = `${API_BASE_URL}/persona`;

  constructor(private readonly http: HttpClient) {}

  listar(): Observable<ApiResponse<PersonaRecord[]>> {
    return this.http.get<ApiResponse<PersonaRecord[]>>(`${this.url}/listarpersona`);
  }

  obtenerPorId(id: number): Observable<ApiResponse<PersonaRecord>> {
    return this.http.get<ApiResponse<PersonaRecord>>(`${this.url}/obtenerpersona/${id}`);
  }

  obtenerPorIdentificacion(identificacion: number): Observable<ApiResponse<PersonaRecord>> {
    return this.http.get<ApiResponse<PersonaRecord>>(
      `${this.url}/obtenerpersona/numeroidentificacion/${identificacion}`
    );
  }

  crear(record: Record<string, unknown>): Observable<ApiResponse<PersonaRecord>> {
    return this.http.post<ApiResponse<PersonaRecord>>(`${this.url}/guardarPersona`, record);
  }

  actualizar(record: Record<string, unknown>): Observable<ApiResponse<PersonaRecord>> {
    return this.http.put<ApiResponse<PersonaRecord>>(`${this.url}/actualizarpersona`, record);
  }

  eliminar(id: number): Observable<ApiResponse<boolean>> {
    return this.http.delete<ApiResponse<boolean>>(`${this.url}/eliminarpersona/${id}`);
  }
}

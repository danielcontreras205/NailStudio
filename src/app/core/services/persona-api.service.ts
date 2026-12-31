import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiResponse, PersonaRecord } from '../models/admin.model';
import { API_BASE_URL } from './api.config';

/**
 * Servicio del módulo de personas; concentra consultas de listado y detalle,
 * además de las operaciones de alta, actualización y eliminación.
 */
@Injectable({ providedIn: 'root' })
export class PersonaApiService {
  private readonly url = `${API_BASE_URL}/persona`;

  /** Recibe el cliente HTTP para consultar y mantener personas. */
  constructor(private readonly http: HttpClient) {}

  /** Consulta el listado de personas. */
  listar(): Observable<ApiResponse<PersonaRecord[]>> {
    return this.http.get<ApiResponse<PersonaRecord[]>>(`${this.url}/listarpersona`);
  }

  /** Busca una persona por su identificador interno. */
  obtenerPorId(id: number): Observable<ApiResponse<PersonaRecord>> {
    return this.http.get<ApiResponse<PersonaRecord>>(`${this.url}/obtenerpersona/${id}`);
  }

  /** Busca una persona por el número de identificación registrado. */
  obtenerPorIdentificacion(identificacion: number): Observable<ApiResponse<PersonaRecord>> {
    return this.http.get<ApiResponse<PersonaRecord>>(
      `${this.url}/obtenerpersona/numeroidentificacion/${identificacion}`
    );
  }

  /** Envía los datos para crear una persona. */
  crear(record: Record<string, unknown>): Observable<ApiResponse<PersonaRecord>> {
    return this.http.post<ApiResponse<PersonaRecord>>(`${this.url}/guardarPersona`, record);
  }

  /** Envía los cambios de una persona existente. */
  actualizar(record: Record<string, unknown>): Observable<ApiResponse<PersonaRecord>> {
    return this.http.put<ApiResponse<PersonaRecord>>(`${this.url}/actualizarpersona`, record);
  }

  /** Solicita la eliminación de una persona por identificador. */
  eliminar(id: number): Observable<ApiResponse<boolean>> {
    return this.http.delete<ApiResponse<boolean>>(`${this.url}/eliminarpersona/${id}`);
  }
}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import {
  ApiResponse,
  EstadoRecord,
  TipoEstadoRecord,
  TipoDocumentoRecord
} from '../models/admin.model';
import { API_BASE_URL } from './api.config';

/**
 * Servicio de catálogos parametrizables para tipos de estado, estados
 * y tipos de documento disponibles en el backend.
 */
@Injectable({ providedIn: 'root' })
export class ParametrizacionApiService {
  /** Recibe el cliente HTTP para operar sobre los catálogos parametrizables. */
  constructor(private readonly http: HttpClient) {}

  /** Consulta todos los tipos de estado. */
  listarTiposEstado(): Observable<ApiResponse<TipoEstadoRecord[]>> {
    return this.http.get<ApiResponse<TipoEstadoRecord[]>>(`${API_BASE_URL}/tipoestado/listartipoestado`);
  }

  /** Crea un tipo de estado con los datos proporcionados. */
  crearTipoEstado(record: Record<string, unknown>): Observable<ApiResponse<TipoEstadoRecord>> {
    return this.http.post<ApiResponse<TipoEstadoRecord>>(`${API_BASE_URL}/tipoestado/guardar`, record);
  }

  /** Actualiza el tipo de estado indicado por los datos recibidos. */
  actualizarTipoEstado(record: Record<string, unknown>): Observable<ApiResponse<TipoEstadoRecord>> {
    return this.http.put<ApiResponse<TipoEstadoRecord>>(`${API_BASE_URL}/tipoestado/actualizar`, record);
  }

  /** Elimina un tipo de estado por su identificador. */
  eliminarTipoEstado(id: number): Observable<ApiResponse<boolean>> {
    return this.http.delete<ApiResponse<boolean>>(`${API_BASE_URL}/tipoestado/eliminar/${id}`);
  }

  /** Consulta todos los estados. */
  listarEstados(): Observable<ApiResponse<EstadoRecord[]>> {
    return this.http.get<ApiResponse<EstadoRecord[]>>(`${API_BASE_URL}/estado/listaestado`);
  }

  /** Filtra los estados por el identificador de tipo recibido. */
  listarEstadosPorTipo(id: number): Observable<ApiResponse<EstadoRecord[]>> {
    return this.http.get<ApiResponse<EstadoRecord[]>>(`${API_BASE_URL}/estado/listarestado/tipoestado/${id}`);
  }

  /** Crea un estado con los datos proporcionados. */
  crearEstado(record: Record<string, unknown>): Observable<ApiResponse<EstadoRecord>> {
    return this.http.post<ApiResponse<EstadoRecord>>(`${API_BASE_URL}/estado/guarda`, record);
  }

  /** Actualiza un estado con los datos proporcionados. */
  actualizarEstado(record: Record<string, unknown>): Observable<ApiResponse<EstadoRecord>> {
    return this.http.put<ApiResponse<EstadoRecord>>(`${API_BASE_URL}/estado/actualiza`, record);
  }

  /** Elimina un estado por su identificador. */
  eliminarEstado(id: number): Observable<ApiResponse<boolean>> {
    return this.http.delete<ApiResponse<boolean>>(`${API_BASE_URL}/estado/eliminar/${id}`);
  }

  /** Consulta las clases de documento disponibles. */
  listarTiposDocumento(): Observable<ApiResponse<TipoDocumentoRecord[]>> {
    return this.http.get<ApiResponse<TipoDocumentoRecord[]>>(`${API_BASE_URL}/tipodocumento/listartipodocumento`);
  }
}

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

@Injectable({ providedIn: 'root' })
export class ParametrizacionApiService {
  constructor(private readonly http: HttpClient) {}

  listarTiposEstado(): Observable<ApiResponse<TipoEstadoRecord[]>> {
    return this.http.get<ApiResponse<TipoEstadoRecord[]>>(`${API_BASE_URL}/tipoestado/listartipoestado`);
  }

  crearTipoEstado(record: Record<string, unknown>): Observable<ApiResponse<TipoEstadoRecord>> {
    return this.http.post<ApiResponse<TipoEstadoRecord>>(`${API_BASE_URL}/tipoestado/guardar`, record);
  }

  actualizarTipoEstado(record: Record<string, unknown>): Observable<ApiResponse<TipoEstadoRecord>> {
    return this.http.put<ApiResponse<TipoEstadoRecord>>(`${API_BASE_URL}/tipoestado/actualizar`, record);
  }

  eliminarTipoEstado(id: number): Observable<ApiResponse<boolean>> {
    return this.http.delete<ApiResponse<boolean>>(`${API_BASE_URL}/tipoestado/eliminar/${id}`);
  }

  listarEstados(): Observable<ApiResponse<EstadoRecord[]>> {
    return this.http.get<ApiResponse<EstadoRecord[]>>(`${API_BASE_URL}/estado/listaestado`);
  }

  listarEstadosPorTipo(id: number): Observable<ApiResponse<EstadoRecord[]>> {
    return this.http.get<ApiResponse<EstadoRecord[]>>(`${API_BASE_URL}/estado/listarestado/tipoestado/${id}`);
  }

  crearEstado(record: Record<string, unknown>): Observable<ApiResponse<EstadoRecord>> {
    return this.http.post<ApiResponse<EstadoRecord>>(`${API_BASE_URL}/estado/guarda`, record);
  }

  actualizarEstado(record: Record<string, unknown>): Observable<ApiResponse<EstadoRecord>> {
    return this.http.put<ApiResponse<EstadoRecord>>(`${API_BASE_URL}/estado/actualiza`, record);
  }

  eliminarEstado(id: number): Observable<ApiResponse<boolean>> {
    return this.http.delete<ApiResponse<boolean>>(`${API_BASE_URL}/estado/eliminar/${id}`);
  }

  listarTiposDocumento(): Observable<ApiResponse<TipoDocumentoRecord[]>> {
    return this.http.get<ApiResponse<TipoDocumentoRecord[]>>(`${API_BASE_URL}/tipodocumento/listartipodocumento`);
  }
}

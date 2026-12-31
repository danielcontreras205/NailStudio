import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import {
  ApiResponse,
  CiudadInfoRecord,
  CiudadRecord,
  DepartamentoRecord,
  PaisRecord,
  ProvinciaRecord
} from '../models/admin.model';
import { API_BASE_URL } from './api.config';

/**
 * Servicio de consulta geográfica para países, divisiones administrativas,
 * ciudades y la jerarquía asociada a una ciudad.
 */
@Injectable({ providedIn: 'root' })
export class GeografiaApiService {
  /** Recibe el cliente HTTP para consultar los catálogos geográficos. */
  constructor(private readonly http: HttpClient) {}

  /** Consulta el catálogo de países. */
  listarPaises(): Observable<ApiResponse<PaisRecord[]>> {
    return this.http.get<ApiResponse<PaisRecord[]>>(`${API_BASE_URL}/pais/listarpais`);
  }

  /** Obtiene los departamentos que pertenecen al país indicado. */
  listarDepartamentos(paisId: number): Observable<ApiResponse<DepartamentoRecord[]>> {
    return this.http.get<ApiResponse<DepartamentoRecord[]>>(
      `${API_BASE_URL}/departamento/listardepatamentosporpais/${paisId}`
    );
  }

  /** Obtiene las provincias que pertenecen al departamento indicado. */
  listarProvincias(departamentoId: number): Observable<ApiResponse<ProvinciaRecord[]>> {
    return this.http.get<ApiResponse<ProvinciaRecord[]>>(
      `${API_BASE_URL}/provincia/listarprovincia/${departamentoId}`
    );
  }

  /** Obtiene las ciudades que pertenecen a la provincia indicada. */
  listarCiudades(provinciaId: number): Observable<ApiResponse<CiudadRecord[]>> {
    return this.http.get<ApiResponse<CiudadRecord[]>>(
      `${API_BASE_URL}/ciudad/listarciudadporprovincia/${provinciaId}`
    );
  }

  /** Recupera país, departamento, provincia y ciudad para el identificador dado. */
  obtenerInformacionCiudad(id: number): Observable<ApiResponse<CiudadInfoRecord[]>> {
    return this.http.get<ApiResponse<CiudadInfoRecord[]>>(
      `${API_BASE_URL}/ciudad/listarinformacionciudad/${id}`
    );
  }
}

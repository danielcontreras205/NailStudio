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

@Injectable({ providedIn: 'root' })
export class GeografiaApiService {
  constructor(private readonly http: HttpClient) {}

  listarPaises(): Observable<ApiResponse<PaisRecord[]>> {
    return this.http.get<ApiResponse<PaisRecord[]>>(`${API_BASE_URL}/pais/listarpais`);
  }

  listarDepartamentos(paisId: number): Observable<ApiResponse<DepartamentoRecord[]>> {
    return this.http.get<ApiResponse<DepartamentoRecord[]>>(
      `${API_BASE_URL}/departamento/listardepatamentosporpais/${paisId}`
    );
  }

  listarProvincias(departamentoId: number): Observable<ApiResponse<ProvinciaRecord[]>> {
    return this.http.get<ApiResponse<ProvinciaRecord[]>>(
      `${API_BASE_URL}/provincia/listarprovincia/${departamentoId}`
    );
  }

  listarCiudades(provinciaId: number): Observable<ApiResponse<CiudadRecord[]>> {
    return this.http.get<ApiResponse<CiudadRecord[]>>(
      `${API_BASE_URL}/ciudad/listarciudadporprovincia/${provinciaId}`
    );
  }

  obtenerInformacionCiudad(id: number): Observable<ApiResponse<CiudadInfoRecord[]>> {
    return this.http.get<ApiResponse<CiudadInfoRecord[]>>(
      `${API_BASE_URL}/ciudad/listarinformacionciudad/${id}`
    );
  }
}

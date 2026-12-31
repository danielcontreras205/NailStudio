import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable, Subscription } from 'rxjs';

import {
  ApiResponse,
  CiudadInfoRecord,
  PersonaRecord,
  TipoEstadoRecord
} from '../../../../core/models/admin.model';
import { GeografiaApiService } from '../../../../core/services/geografia-api.service';
import { ParametrizacionApiService } from '../../../../core/services/parametrizacion-api.service';
import { PersonaApiService } from '../../../../core/services/persona-api.service';
import { UsuarioApiService } from '../../../../core/services/usuario-api.service';

interface AdminColumn {
  key: string;
  label: string;
}

interface AdminField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'number' | 'date' | 'password';
  source?: string;
}

interface ResourceConfig {
  title: string;
  description: string;
  idField: string;
  columns: AdminColumn[];
  fields: AdminField[];
  editable: boolean;
  parentPrompt?: string;
  parentRequired?: boolean;
}

@Component({
  selector: 'app-resource-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './resource-admin.component.html',
  styleUrl: './resource-admin.component.css'
})
export class ResourceAdminComponent implements OnInit, OnDestroy {
  readonly pageSize = 8;
  readonly resourceConfigs: Record<string, ResourceConfig> = {
    usuarios: {
      title: 'Usuarios',
      description: 'Consulta y administra las cuentas de acceso registradas.',
      idField: 'usuarioId',
      editable: true,
      columns: [
        { key: 'usuarioId', label: 'ID' },
        { key: 'usuarioUsuario', label: 'Usuario' },
        { key: 'estado.estadoNombre', label: 'Estado' },
        { key: 'rolId', label: 'Rol ID' }
      ],
      fields: [
        { name: 'usuarioUsuario', label: 'Nombre de usuario', type: 'text' },
        { name: 'usuarioContrasena', label: 'Contraseña', type: 'password' },
        { name: 'estadoId', label: 'ID de estado', type: 'number', source: 'estado.estadoId' },
        { name: 'rolId', label: 'ID de rol', type: 'number' },
        { name: 'usuarioEdicionId', label: 'ID de usuario editor', type: 'number' }
      ]
    },
    personas: {
      title: 'Personas',
      description: 'Administra la información personal y de contacto.',
      idField: 'personaId',
      editable: true,
      columns: [
        { key: 'personaId', label: 'ID' },
        { key: 'personaNumeroIdentificacion', label: 'Identificación' },
        { key: 'personaNombre', label: 'Nombre' },
        { key: 'personaApellido', label: 'Apellido' },
        { key: 'personaCorreo', label: 'Correo' },
        { key: 'estado.estadoNombre', label: 'Estado' }
      ],
      fields: [
        { name: 'personaNombre', label: 'Nombre', type: 'text' },
        { name: 'personaApellido', label: 'Apellido', type: 'text' },
        { name: 'personaCorreo', label: 'Correo electrónico', type: 'email' },
        { name: 'personaTelefonoMovil', label: 'Teléfono móvil', type: 'text' },
        { name: 'personaTelefonoFijo', label: 'Teléfono fijo', type: 'text' },
        { name: 'personaDireccion', label: 'Dirección', type: 'text' },
        { name: 'personaFechaNacimiento', label: 'Fecha de nacimiento', type: 'date' },
        { name: 'personaNumeroIdentificacion', label: 'Número de identificación', type: 'number' },
        { name: 'ciudadId', label: 'ID de ciudad', type: 'number', source: 'ciudad.ciudadId' },
        { name: 'tipoDocumentoId', label: 'ID de tipo de documento', type: 'number', source: 'tipoDocumento.tipoDocumentoId' },
        { name: 'estadoId', label: 'ID de estado', type: 'number', source: 'estado.estadoId' },
        { name: 'usuarioId', label: 'ID de usuario relacionado', type: 'number', source: 'usuario.usuarioId' },
        { name: 'personaUsuarioEdicionId', label: 'ID de usuario editor', type: 'number' }
      ]
    },
    'tipos-estado': {
      title: 'Tipos de estado',
      description: 'Mantén las categorías que organizan los estados del sistema.',
      idField: 'tipoEstadoId',
      editable: true,
      columns: [
        { key: 'tipoEstadoId', label: 'ID' },
        { key: 'tipoEstadoNombre', label: 'Nombre' },
        { key: 'tipoEstadoDescripcion', label: 'Descripción' }
      ],
      fields: [
        { name: 'tipoEstadoNombre', label: 'Nombre', type: 'text' },
        { name: 'tipoEstadoDescripcion', label: 'Descripción', type: 'text' },
        { name: 'tipoEstadoUsuarioEdicionId', label: 'ID de usuario editor', type: 'number' }
      ]
    },
    estados: {
      title: 'Estados',
      description: 'Administra estados y consulta por tipo de estado.',
      idField: 'estadoId',
      editable: true,
      parentPrompt: 'Filtrar por ID de tipo de estado (opcional)',
      columns: [
        { key: 'estadoId', label: 'ID' },
        { key: 'estadoNombre', label: 'Nombre' },
        { key: 'estadoDescripcion', label: 'Descripción' },
        { key: 'tipoEstado.tipoEstadoNombre', label: 'Tipo de estado' }
      ],
      fields: [
        { name: 'estadoNombre', label: 'Nombre', type: 'text' },
        { name: 'estadoDescripcion', label: 'Descripción', type: 'text' },
        { name: 'tipoEstadoId', label: 'Tipo de estado', type: 'number', source: 'tipoEstado.tipoEstadoId' },
        { name: 'estadoUsuarioEdicionId', label: 'ID de usuario editor', type: 'number' }
      ]
    },
    paises: {
      title: 'Países',
      description: 'Consulta el catálogo geográfico de países.',
      idField: 'paisId',
      editable: false,
      columns: [
        { key: 'paisId', label: 'ID' },
        { key: 'paisNombre', label: 'País' }
      ],
      fields: []
    },
    departamentos: {
      title: 'Departamentos',
      description: 'Consulta los departamentos asociados a un país.',
      idField: 'departamentoId',
      editable: false,
      parentPrompt: 'ID del país',
      parentRequired: true,
      columns: [
        { key: 'departamentoId', label: 'ID' },
        { key: 'departamentoNombre', label: 'Departamento' },
        { key: 'pais.paisNombre', label: 'País' }
      ],
      fields: []
    },
    provincias: {
      title: 'Provincias',
      description: 'Consulta las provincias asociadas a un departamento.',
      idField: 'provinciaId',
      editable: false,
      parentPrompt: 'ID del departamento',
      parentRequired: true,
      columns: [
        { key: 'provinciaId', label: 'ID' },
        { key: 'provinciaNombre', label: 'Provincia' },
        { key: 'departamento.departamentoNombre', label: 'Departamento' }
      ],
      fields: []
    },
    ciudades: {
      title: 'Ciudades',
      description: 'Consulta las ciudades por provincia y su jerarquía geográfica.',
      idField: 'ciudadId',
      editable: false,
      parentPrompt: 'ID de la provincia',
      parentRequired: true,
      columns: [
        { key: 'ciudadId', label: 'ID' },
        { key: 'ciudadNombre', label: 'Ciudad' },
        { key: 'provincia.provinciaNombre', label: 'Provincia' }
      ],
      fields: []
    },
    'tipos-documento': {
      title: 'Tipos de documento',
      description: 'Consulta las clases de identificación disponibles.',
      idField: 'tipoDocumentoId',
      editable: false,
      columns: [
        { key: 'tipoDocumentoId', label: 'ID' },
        { key: 'tipoDocumentoNombre', label: 'Nombre' },
        { key: 'tipoDocumentoSiglas', label: 'Siglas' },
        { key: 'tipoDocumentoDescripcion', label: 'Descripción' }
      ],
      fields: []
    }
  };

  config: ResourceConfig | null = null;
  resource = '';
  rows: unknown[] = [];
  loading = false;
  saving = false;
  deletingId: number | null = null;
  errorMessage = '';
  successMessage = '';
  searchTerm = '';
  identificationQuery = '';
  parentId = '';
  currentPage = 1;
  formVisible = false;
  editingId: number | null = null;
  formValues: Record<string, string> = {};
  tipoEstados: TipoEstadoRecord[] = [];
  tipoEstadosLoading = false;
  tipoEstadosLoaded = false;
  tipoEstadosError = '';
  cityDetails: CiudadInfoRecord[] = [];
  detailsForCity: number | null = null;
  personDetails: PersonaRecord | null = null;
  loadingPersonDetails = false;

  private readonly routeSubscription: Subscription;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly usuarioApi: UsuarioApiService,
    private readonly personaApi: PersonaApiService,
    private readonly parametrizacionApi: ParametrizacionApiService,
    private readonly geografiaApi: GeografiaApiService
  ) {
    this.routeSubscription = this.route.paramMap.subscribe(params => {
      this.resource = params.get('resource') ?? '';
      this.config = this.resourceConfigs[this.resource] ?? null;
      this.rows = [];
      this.searchTerm = '';
      this.identificationQuery = '';
      this.parentId = '';
      this.currentPage = 1;
      this.successMessage = '';
      this.personDetails = null;
      this.loadingPersonDetails = false;
      this.cityDetails = [];
      this.detailsForCity = null;
      this.closeForm();
      this.loadRows();
    });
  }

  ngOnInit(): void {}

  ngOnDestroy(): void {
    this.routeSubscription.unsubscribe();
  }

  get filteredRows(): unknown[] {
    const term = this.searchTerm.trim().toLocaleLowerCase();
    if (!term || !this.config) {
      return this.rows;
    }

    return this.rows.filter(row =>
      this.config!.columns.some(column =>
        this.displayCell(row, column.key).toLocaleLowerCase().includes(term)
      )
    );
  }

  get visibleRows(): unknown[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredRows.slice(start, start + this.pageSize);
  }

  get pageCount(): number {
    return Math.max(1, Math.ceil(this.filteredRows.length / this.pageSize));
  }

  loadRows(): void {
    if (!this.config) {
      return;
    }
    this.errorMessage = '';
    this.rows = [];

    if (this.config.parentRequired && !this.validParentId()) {
      return;
    }
    if (this.parentId.trim() && !this.validParentId()) {
      this.errorMessage = 'Ingresa un identificador entero mayor que cero.';
      return;
    }

    this.loading = true;
    let request: Observable<ApiResponse<unknown>> | undefined;

    switch (this.resource) {
      case 'usuarios':
        request = this.usuarioApi.listar();
        break;
      case 'personas':
        request = this.personaApi.listar();
        break;
      case 'tipos-estado':
        request = this.parametrizacionApi.listarTiposEstado();
        break;
      case 'estados':
        request = this.parentId.trim()
          ? this.parametrizacionApi.listarEstadosPorTipo(Number(this.parentId))
          : this.parametrizacionApi.listarEstados();
        break;
      case 'paises':
        request = this.geografiaApi.listarPaises();
        break;
      case 'departamentos':
        request = this.geografiaApi.listarDepartamentos(Number(this.parentId));
        break;
      case 'provincias':
        request = this.geografiaApi.listarProvincias(Number(this.parentId));
        break;
      case 'ciudades':
        request = this.geografiaApi.listarCiudades(Number(this.parentId));
        break;
      case 'tipos-documento':
        request = this.parametrizacionApi.listarTiposDocumento();
        break;
    }

    if (!request) {
      this.loading = false;
      return;
    }
    request.subscribe({
      next: response => {
        this.loading = false;
        this.rows = Array.isArray(response.datos) ? response.datos : [];
      },
      error: (error: HttpErrorResponse) => {
        this.loading = false;
        if (error.status === 404) {
          this.rows = [];
          return;
        }
        this.errorMessage = this.getErrorMessage(error);
      }
    });
  }

  applySearch(): void {
    this.currentPage = 1;
  }

  changePage(direction: number): void {
    this.currentPage = Math.min(this.pageCount, Math.max(1, this.currentPage + direction));
  }

  openCreateForm(): void {
    if (!this.config?.editable) {
      return;
    }
    this.editingId = null;
    this.formValues = this.resource === 'estados' ? { tipoEstadoId: '' } : {};
    this.formVisible = true;
    this.errorMessage = '';
    this.successMessage = '';
    this.loadTiposEstadoForForm();
  }

  openEditForm(row: unknown): void {
    if (!this.config?.editable) {
      return;
    }
    this.editingId = Number(this.readPath(row, this.config.idField));
    this.formValues = {};
    for (const field of this.config.fields) {
      const value = this.readPath(row, field.source ?? field.name);
      this.formValues[field.name] = value === null || value === undefined ? '' : String(value);
    }
    this.formVisible = true;
    this.errorMessage = '';
    this.successMessage = '';
    this.loadTiposEstadoForForm();
  }

  closeForm(): void {
    this.formVisible = false;
    this.editingId = null;
    this.formValues = {};
  }

  save(): void {
    if (!this.config?.editable || this.saving || !this.validateForm()) {
      return;
    }
    const payload = this.buildPayload();
    let request: Observable<ApiResponse<unknown>> | undefined;

    switch (this.resource) {
      case 'usuarios':
        request = this.editingId === null
          ? this.usuarioApi.crear(payload)
          : this.usuarioApi.actualizar({ ...payload, usuarioId: this.editingId });
        break;
      case 'personas':
        request = this.editingId === null
          ? this.personaApi.crear(payload)
          : this.personaApi.actualizar({ ...payload, personaId: this.editingId });
        break;
      case 'tipos-estado':
        request = this.editingId === null
          ? this.parametrizacionApi.crearTipoEstado(payload)
          : this.parametrizacionApi.actualizarTipoEstado({ ...payload, tipoEstadoId: this.editingId });
        break;
      case 'estados':
        request = this.editingId === null
          ? this.parametrizacionApi.crearEstado(payload)
          : this.parametrizacionApi.actualizarEstado({ ...payload, estadoId: this.editingId });
        break;
    }

    if (!request) {
      return;
    }
    this.saving = true;
    this.errorMessage = '';
    request.subscribe({
      next: response => {
        this.saving = false;
        this.successMessage = response.mesage || 'Cambios guardados correctamente.';
        this.closeForm();
        this.loadRows();
      },
      error: (error: HttpErrorResponse) => {
        this.saving = false;
        this.errorMessage = this.getErrorMessage(error);
      }
    });
  }

  deleteRow(row: unknown): void {
    if (!this.config?.editable || this.deletingId !== null) {
      return;
    }
    const id = Number(this.readPath(row, this.config.idField));
    if (!Number.isFinite(id) || !window.confirm(`¿Eliminar el registro ${id}? Esta acción no se puede deshacer.`)) {
      return;
    }
    let request: Observable<ApiResponse<unknown>> | undefined;
    switch (this.resource) {
      case 'usuarios':
        request = this.usuarioApi.eliminar(id);
        break;
      case 'personas':
        request = this.personaApi.eliminar(id);
        break;
      case 'tipos-estado':
        request = this.parametrizacionApi.eliminarTipoEstado(id);
        break;
      case 'estados':
        request = this.parametrizacionApi.eliminarEstado(id);
        break;
    }
    if (!request) {
      return;
    }
    this.deletingId = id;
    this.errorMessage = '';
    request.subscribe({
      next: response => {
        this.deletingId = null;
        this.successMessage = response.mesage || 'Registro eliminado correctamente.';
        this.loadRows();
      },
      error: (error: HttpErrorResponse) => {
        this.deletingId = null;
        this.errorMessage = this.getErrorMessage(error);
      }
    });
  }

  showCityDetails(row: unknown): void {
    const id = Number(this.readPath(row, 'ciudadId'));
    this.detailsForCity = id;
    this.cityDetails = [];
    this.geografiaApi.obtenerInformacionCiudad(id).subscribe({
      next: response => {
        this.cityDetails = Array.isArray(response.datos) ? response.datos : [];
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage = this.getErrorMessage(error);
      }
    });
  }

  showPersonDetails(row: unknown): void {
    const id = Number(this.readPath(row, 'personaId'));
    this.personDetails = null;
    this.loadingPersonDetails = true;
    this.personaApi.obtenerPorId(id).subscribe({
      next: response => {
        this.personDetails = response.datos;
        this.loadingPersonDetails = false;
      },
      error: (error: HttpErrorResponse) => {
        this.loadingPersonDetails = false;
        this.errorMessage = this.getErrorMessage(error);
      }
    });
  }

  searchPersonByIdentification(): void {
    const identification = this.identificationQuery.trim();
    if (!/^\d+$/.test(identification) || Number(identification) < 1) {
      this.errorMessage = 'Ingresa un número de identificación entero mayor que cero.';
      return;
    }
    this.errorMessage = '';
    this.personDetails = null;
    this.loadingPersonDetails = true;
    this.personaApi.obtenerPorIdentificacion(Number(identification)).subscribe({
      next: response => {
        this.personDetails = response.datos;
        this.loadingPersonDetails = false;
      },
      error: (error: HttpErrorResponse) => {
        this.loadingPersonDetails = false;
        this.errorMessage = this.getErrorMessage(error);
      }
    });
  }

  displayCell(row: unknown, path: string): string {
    const value = this.readPath(row, path);
    if (value === null || value === undefined || value === '') {
      return '—';
    }
    return typeof value === 'object' ? '—' : String(value);
  }

  private readPath(source: unknown, path: string): unknown {
    let value: unknown = source;
    for (const part of path.split('.')) {
      if (typeof value !== 'object' || value === null || !(part in value)) {
        return undefined;
      }
      value = (value as Record<string, unknown>)[part];
    }
    return value;
  }

  private validParentId(): boolean {
    return /^\d+$/.test(this.parentId.trim()) && Number(this.parentId) > 0;
  }

  loadTiposEstadoForForm(): void {
    if (this.resource !== 'estados' || this.tipoEstadosLoaded || this.tipoEstadosLoading) {
      return;
    }

    this.tipoEstadosLoading = true;
    this.tipoEstadosError = '';
    this.parametrizacionApi.listarTiposEstado().subscribe({
      next: response => {
        this.tipoEstados = Array.isArray(response.datos) ? response.datos : [];
        this.tipoEstadosLoaded = true;
        this.tipoEstadosLoading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.tipoEstadosLoading = false;
        this.tipoEstadosError = this.getErrorMessage(error);
      }
    });
  }

  private validateForm(): boolean {
    if (this.resource === 'usuarios') {
      const username = this.formValues['usuarioUsuario']?.trim() ?? '';
      const password = this.formValues['usuarioContrasena'] ?? '';
      if (!username || !password) {
        this.errorMessage = 'El nombre de usuario y la contraseña son obligatorios.';
        return false;
      }
      if (!/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{5,}$/.test(password)) {
        this.errorMessage = 'La contraseña debe tener 5 caracteres, una mayúscula, un número y un carácter especial permitido (@$!%*?&).';
        return false;
      }
    }
    if (this.resource === 'tipos-estado' && !this.formValues['tipoEstadoNombre']?.trim()) {
      this.errorMessage = 'El nombre del tipo de estado es obligatorio.';
      return false;
    }
    if (this.resource === 'estados' && !this.formValues['estadoNombre']?.trim()) {
      this.errorMessage = 'El nombre del estado es obligatorio.';
      return false;
    }
    if (this.resource === 'estados') {
      const tipoEstadoId = Number(this.formValues['tipoEstadoId']);
      if (!this.tipoEstadosLoaded || !this.tipoEstados.some(tipoEstado => tipoEstado.tipoEstadoId === tipoEstadoId)) {
        this.errorMessage = 'Selecciona un tipo de estado disponible.';
        return false;
      }
    }
    if (this.resource === 'personas' && this.formValues['personaCorreo'] &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.formValues['personaCorreo'])) {
      this.errorMessage = 'Escribe un correo electrónico válido.';
      return false;
    }
    const invalidNumber = this.config?.fields.find(field => {
      const value = this.formValues[field.name]?.trim();
      return field.type === 'number' && value !== undefined && value !== '' &&
        (!/^\d+$/.test(value) || Number(value) < 1);
    });
    if (invalidNumber) {
      this.errorMessage = `${invalidNumber.label} debe ser un número entero mayor que cero.`;
      return false;
    }
    this.errorMessage = '';
    return true;
  }

  private buildPayload(): Record<string, unknown> {
    const payload: Record<string, unknown> = {};
    const relationFields: Record<string, { property: string; id: string }> = {
      estadoId: { property: 'estado', id: 'estadoId' },
      tipoEstadoId: { property: 'tipoEstado', id: 'tipoEstadoId' },
      ciudadId: { property: 'ciudad', id: 'ciudadId' },
      tipoDocumentoId: { property: 'tipoDocumento', id: 'tipoDocumentoId' },
      usuarioId: { property: 'usuario', id: 'usuarioId' }
    };

    for (const field of this.config?.fields ?? []) {
      const value = this.formValues[field.name]?.trim();
      if (!value) {
        continue;
      }
      const relation = relationFields[field.name];
      if (relation) {
        payload[relation.property] = { [relation.id]: Number(value) };
      } else if (field.type === 'number') {
        payload[field.name] = Number(value);
      } else {
        payload[field.name] = value;
      }
    }
    return payload;
  }

  private getErrorMessage(error: HttpErrorResponse): string {
    const body = error.error as { mesage?: string; message?: string } | string | null;
    if (typeof body === 'string' && body.trim()) {
      return body;
    }
    if (body && typeof body === 'object') {
      const message = body.mesage ?? body.message;
      if (message) {
        return message;
      }
    }
    if (error.status === 0) {
      return 'No se pudo conectar con el backend. Verifica que la API esté disponible.';
    }
    return `La operación no pudo completarse (HTTP ${error.status}).`;
  }
}

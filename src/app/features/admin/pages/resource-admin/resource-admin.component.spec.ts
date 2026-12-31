import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { of } from 'rxjs';

import { ApiResponse, TipoEstadoRecord } from '../../../../core/models/admin.model';
import { GeografiaApiService } from '../../../../core/services/geografia-api.service';
import { ParametrizacionApiService } from '../../../../core/services/parametrizacion-api.service';
import { PersonaApiService } from '../../../../core/services/persona-api.service';
import { UsuarioApiService } from '../../../../core/services/usuario-api.service';
import { ResourceAdminComponent } from './resource-admin.component';

describe('ResourceAdminComponent tipos-estado', () => {
  let component: ResourceAdminComponent;
  let parametrizacionApi: jasmine.SpyObj<ParametrizacionApiService>;

  const apiResponse = <T>(datos: T): ApiResponse<T> => ({
    mesageCodigo: 200,
    mesage: 'OK',
    datos
  });

  beforeEach(async () => {
    sessionStorage.clear();
    parametrizacionApi = jasmine.createSpyObj<ParametrizacionApiService>(
      'ParametrizacionApiService',
      ['listarTiposEstado', 'crearTipoEstado', 'actualizarTipoEstado']
    );
    parametrizacionApi.listarTiposEstado.and.returnValue(of(apiResponse<TipoEstadoRecord[]>([])));
    parametrizacionApi.crearTipoEstado.and.returnValue(of(apiResponse({
      tipoEstadoId: 3,
      tipoEstadoNombre: 'Activo',
      tipoEstadoUsuarioEdicionId: 2
    })));
    parametrizacionApi.actualizarTipoEstado.and.returnValue(of(apiResponse({
      tipoEstadoId: 3,
      tipoEstadoNombre: 'Activo',
      tipoEstadoUsuarioEdicionId: 2
    })));

    await TestBed.configureTestingModule({
      imports: [ResourceAdminComponent],
      providers: [
        provideHttpClient(),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ resource: 'tipos-estado' })) }
        },
        { provide: UsuarioApiService, useValue: {} },
        { provide: PersonaApiService, useValue: {} },
        { provide: ParametrizacionApiService, useValue: parametrizacionApi },
        { provide: GeografiaApiService, useValue: {} }
      ]
    }).compileComponents();

    const fixture = TestBed.createComponent(ResourceAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => sessionStorage.clear());

  it('creates a tipo de estado with the authenticated usuarioId and no editor field in the form', () => {
    sessionStorage.setItem('nailstudio.auth.token', 'token');
    sessionStorage.setItem('nailstudio.auth.user', JSON.stringify({
      usuarioId: 2,
      usuarioEdicionId: 1,
      usuarioUuid: 'user-uuid',
      usuarioUsuario: 'administrador',
      rolId: null
    }));

    component.openCreateForm();
    component.formValues = {
      tipoEstadoNombre: 'Activo',
      tipoEstadoDescripcion: 'Estado activo'
    };
    component.save();

    expect(component.resourceConfigs['tipos-estado'].fields.map(field => field.name))
      .toEqual(['tipoEstadoNombre', 'tipoEstadoDescripcion']);
    expect(parametrizacionApi.crearTipoEstado).toHaveBeenCalledWith({
      tipoEstadoNombre: 'Activo',
      tipoEstadoDescripcion: 'Estado activo',
      tipoEstadoUsuarioEdicionId: 2
    });
  });

  it('updates a tipo de estado with the authenticated usuarioId', () => {
    sessionStorage.setItem('nailstudio.auth.token', 'token');
    sessionStorage.setItem('nailstudio.auth.user', JSON.stringify({
      usuarioId: 2,
      usuarioEdicionId: 1,
      usuarioUuid: 'user-uuid',
      usuarioUsuario: 'administrador',
      rolId: null
    }));

    component.openEditForm({
      tipoEstadoId: 3,
      tipoEstadoNombre: 'Activo',
      tipoEstadoDescripcion: 'Estado activo',
      tipoEstadoUsuarioEdicionId: 9
    });
    component.save();

    expect(parametrizacionApi.actualizarTipoEstado).toHaveBeenCalledWith({
      tipoEstadoNombre: 'Activo',
      tipoEstadoDescripcion: 'Estado activo',
      tipoEstadoUsuarioEdicionId: 2,
      tipoEstadoId: 3
    });
  });

  it('does not send a request if usuarioId is missing, even when usuarioEdicionId exists', () => {
    sessionStorage.setItem('nailstudio.auth.token', 'token');
    sessionStorage.setItem('nailstudio.auth.user', JSON.stringify({
      usuarioEdicionId: 1,
      usuarioUuid: 'user-uuid',
      usuarioUsuario: 'administrador',
      rolId: null
    }));

    component.openCreateForm();
    component.formValues = { tipoEstadoNombre: 'Activo' };
    component.save();

    expect(parametrizacionApi.crearTipoEstado).not.toHaveBeenCalled();
    expect(component.errorMessage).toContain('sesión válida');
  });

  it('does not send a request if the authentication token is missing', () => {
    sessionStorage.setItem('nailstudio.auth.user', JSON.stringify({
      usuarioId: 2,
      usuarioUuid: 'user-uuid',
      usuarioUsuario: 'administrador',
      rolId: null
    }));

    component.openCreateForm();
    component.formValues = { tipoEstadoNombre: 'Activo' };
    component.save();

    expect(parametrizacionApi.crearTipoEstado).not.toHaveBeenCalled();
    expect(component.errorMessage).toContain('sesión válida');
  });
});

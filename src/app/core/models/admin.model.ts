export interface ApiResponse<T> {
  mesageCodigo: number;
  mesage: string;
  datos: T;
}

export interface UsuarioRecord {
  usuarioId: number;
  usuarioUuid?: string;
  usuarioUsuario: string;
  estado?: { estadoId: number; estadoNombre?: string } | null;
  rolId: number | null;
  usuarioFechaCreacion?: string;
  usuarioFechaEdicion?: string | null;
}

export interface PersonaRecord {
  personaId: number;
  personaNombre: string;
  personaApellido: string;
  personaCorreo: string;
  personaTelefonoMovil: string;
  personaTelefonoFijo?: string | null;
  personaDireccion?: string | null;
  personaFechaNacimiento?: string | null;
  personaNumeroIdentificacion: number;
  personaUsuarioEdicionId?: number | null;
  ciudad?: { ciudadId: number } | null;
  usuario?: { usuarioId: number } | null;
  tipoDocumento?: { tipoDocumentoId: number } | null;
  estado?: { estadoId: number } | null;
}

export interface TipoEstadoRecord {
  tipoEstadoId: number;
  tipoEstadoNombre: string;
  tipoEstadoDescripcion?: string | null;
  tipoEstadoUsuarioEdicionId?: number | null;
}

export interface EstadoRecord {
  estadoId: number;
  estadoNombre: string;
  estadoDescripcion?: string | null;
  estadoUsuarioEdicionId?: number | null;
  tipoEstado?: { tipoEstadoId: number; tipoEstadoNombre?: string } | null;
}

export interface PaisRecord {
  paisId: number;
  paisNombre: string;
}

export interface DepartamentoRecord {
  departamentoId: number;
  departamentoNombre: string;
  pais?: { paisId: number; paisNombre?: string } | null;
}

export interface ProvinciaRecord {
  provinciaId: number;
  provinciaNombre: string;
  departamento?: { departamentoId: number; departamentoNombre?: string } | null;
}

export interface CiudadRecord {
  ciudadId: number;
  ciudadNombre: string;
  provincia?: { provinciaId: number; provinciaNombre?: string } | null;
}

export interface CiudadInfoRecord {
  paisId: number;
  paisNombre: string;
  departamentoId: number;
  departamentoNombre: string;
  provinciaId: number;
  provinciaNombre: string;
  ciudadId: number;
  ciudadNombre: string;
}

export interface TipoDocumentoRecord {
  tipoDocumentoId: number;
  tipoDocumentoNombre: string;
  tipoDocumentoSiglas?: string;
  tipoDocumentoDescripcion?: string;
}

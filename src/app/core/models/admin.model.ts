/** Contrato común de respuesta utilizado por los endpoints administrativos. */
export interface ApiResponse<T> {
  mesageCodigo: number;
  mesage: string;
  datos: T;
}

/** Datos de cuenta de usuario devueltos por los servicios administrativos. */
export interface UsuarioRecord {
  usuarioId: number;
  usuarioUuid?: string;
  usuarioUsuario: string;
  estado?: { estadoId: number; estadoNombre?: string } | null;
  rolId: number | null;
  usuarioFechaCreacion?: string;
  usuarioFechaEdicion?: string | null;
}

/** Datos personales y relaciones que expone la API de personas. */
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

/** Catálogo que agrupa estados relacionados. */
export interface TipoEstadoRecord {
  tipoEstadoId: number;
  tipoEstadoNombre: string;
  tipoEstadoDescripcion?: string | null;
  tipoEstadoUsuarioEdicionId?: number | null;
}

/** Estado del sistema y su posible relación con un tipo de estado. */
export interface EstadoRecord {
  estadoId: number;
  estadoNombre: string;
  estadoDescripcion?: string | null;
  estadoUsuarioEdicionId?: number | null;
  tipoEstado?: { tipoEstadoId: number; tipoEstadoNombre?: string } | null;
}

/** Registro del catálogo de países. */
export interface PaisRecord {
  paisId: number;
  paisNombre: string;
}

/** Registro de departamento relacionado opcionalmente con un país. */
export interface DepartamentoRecord {
  departamentoId: number;
  departamentoNombre: string;
  pais?: { paisId: number; paisNombre?: string } | null;
}

/** Registro de provincia relacionado opcionalmente con un departamento. */
export interface ProvinciaRecord {
  provinciaId: number;
  provinciaNombre: string;
  departamento?: { departamentoId: number; departamentoNombre?: string } | null;
}

/** Registro de ciudad relacionado opcionalmente con una provincia. */
export interface CiudadRecord {
  ciudadId: number;
  ciudadNombre: string;
  provincia?: { provinciaId: number; provinciaNombre?: string } | null;
}

/** Datos de la jerarquía geográfica devueltos para una ciudad. */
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

/** Clase de identificación disponible en el catálogo documental. */
export interface TipoDocumentoRecord {
  tipoDocumentoId: number;
  tipoDocumentoNombre: string;
  tipoDocumentoSiglas?: string;
  tipoDocumentoDescripcion?: string;
}

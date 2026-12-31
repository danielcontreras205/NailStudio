/** Datos de usuario almacenados y compartidos durante la sesión autenticada. */
export interface User {
  usuarioId: number;
  usuarioUuid: string;
  usuarioUsuario: string;
  rolId: number | null;
}

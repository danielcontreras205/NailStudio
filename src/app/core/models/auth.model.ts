import { User } from './user.model';

/** Credenciales enviadas al endpoint de autenticación. */
export interface LoginRequest {
  username: string;
  password: string;
}

/** Datos de sesión esperados tras autenticar una cuenta. */
export interface AuthResponse {
  token: string;
  user: User;
  message: string;
}

import { HttpInterceptorFn } from '@angular/common/http';

import { API_BASE_URL } from '../services/api.config';

/**
 * Interceptor HTTP de autenticación: adjunta el token de sesión a llamadas API
 * protegidas y deja intactos el login y los encabezados ya definidos.
 */
export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const token = sessionStorage.getItem('nailstudio.auth.token');
  const isApiRequest = request.url.startsWith(API_BASE_URL);
  const isLoginRequest = request.url.endsWith('/auntenticar/login');

  // Evitar modificar solicitudes sin token, ajenas a la API, de login o ya autorizadas.
  if (!token || !isApiRequest || isLoginRequest || request.headers.has('Authorization')) {
    return next(request);
  }

  return next(request.clone({
    setHeaders: { Authorization: `Bearer ${token}` }
  }));
};

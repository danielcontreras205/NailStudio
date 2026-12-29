import { HttpInterceptorFn } from '@angular/common/http';

import { API_BASE_URL } from '../services/api.config';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const token = sessionStorage.getItem('nailstudio.auth.token');
  const isApiRequest = request.url.startsWith(API_BASE_URL);
  const isLoginRequest = request.url.endsWith('/auntenticar/login');

  if (!token || !isApiRequest || isLoginRequest || request.headers.has('Authorization')) {
    return next(request);
  }

  return next(request.clone({
    setHeaders: { Authorization: `Bearer ${token}` }
  }));
};

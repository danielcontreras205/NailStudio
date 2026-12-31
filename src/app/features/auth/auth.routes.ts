import { Routes } from '@angular/router';

import { authGuard } from '../../core/guards/auth.guard';
import { AuthLayoutComponent } from '../../layout/auth-layout/auth-layout.component';

// Rutas del módulo de autenticación bajo /auth, alojadas en el layout correspondiente.
export const AUTH_ROUTES: Routes = [
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      {
        path: 'login',
        loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent)
      },
      {
        path: 'workspace',
        redirectTo: '/dashboard'
      },
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'login'
      }
    ]
  }
];

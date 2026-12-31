import { Routes } from '@angular/router';

import { authGuard } from '../../core/guards/auth.guard';
import { MainLayoutComponent } from '../../layout/main-layout/main-layout.component';

// Rutas protegidas del panel: inicio administrativo y páginas por recurso.
export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'admin/:resource',
        loadComponent: () => import('../admin/pages/resource-admin/resource-admin.component').then(m => m.ResourceAdminComponent)
      }
    ]
  }
];

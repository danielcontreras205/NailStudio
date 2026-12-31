import { Routes } from '@angular/router';

// Ruta pública de inicio con carga diferida del componente de presentación.
export const HOME_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
  }
];

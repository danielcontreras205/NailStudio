import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { User } from '../../core/models/user.model';
import { AuthService } from '../../core/services/auth.service';

/**
 * Estructura del área privada: presenta navegación lateral, usuario activo
 * y el título contextual de la ruta administrativa.
 */
@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.css'
})
export class MainLayoutComponent {
  sidebarOpen = false;
  readonly currentUser: User | null = this.getStoredUser();
  pageTitle = 'Panel principal';

  /** Recibe autenticación y enrutamiento para actualizar la sesión y el contexto visual. */
  constructor(
    private readonly authService: AuthService,
    private readonly router: Router
  ) {
    // Mantener título y menú sincronizados con cada cambio de URL.
    this.router.events.subscribe(() => {
      const pathSegments = this.router.url.split('/').filter(Boolean);
      const segment = pathSegments.at(-1) ?? '';
      this.pageTitle = pathSegments.length <= 1
        ? 'Panel principal'
        : this.moduleTitles[segment] ?? 'Administración';
      this.sidebarOpen = false;
    });
  }

  /** Etiquetas mostradas para las rutas conocidas del panel. */
  private readonly moduleTitles: Record<string, string> = {
    usuarios: 'Usuarios',
    personas: 'Personas',
    'tipos-estado': 'Tipos de estado',
    estados: 'Estados',
    paises: 'Países',
    departamentos: 'Departamentos',
    provincias: 'Provincias',
    ciudades: 'Ciudades',
    'tipos-documento': 'Tipos de documento'
  };

  /** Cierra la sesión local y redirige a la pantalla de acceso. */
  logout(): void {
    this.authService.logout();
    void this.router.navigate(['/auth/login']);
  }

  /** Recupera el usuario serializado durante la autenticación, si existe. */
  private getStoredUser(): User | null {
    const storedUser = sessionStorage.getItem('nailstudio.auth.user');
    return storedUser ? JSON.parse(storedUser) as User : null;
  }
}

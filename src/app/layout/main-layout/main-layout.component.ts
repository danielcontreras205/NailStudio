import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { User } from '../../core/models/user.model';
import { AuthService } from '../../core/services/auth.service';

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

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router
  ) {
    this.router.events.subscribe(() => {
      const pathSegments = this.router.url.split('/').filter(Boolean);
      const segment = pathSegments.at(-1) ?? '';
      this.pageTitle = pathSegments.length <= 1
        ? 'Panel principal'
        : this.moduleTitles[segment] ?? 'Administración';
      this.sidebarOpen = false;
    });
  }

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

  logout(): void {
    this.authService.logout();
    void this.router.navigate(['/auth/login']);
  }

  private getStoredUser(): User | null {
    const storedUser = sessionStorage.getItem('nailstudio.auth.user');
    return storedUser ? JSON.parse(storedUser) as User : null;
  }
}

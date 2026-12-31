import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';

/**
 * Componente del módulo de autenticación que valida las credenciales,
 * presenta errores del servicio y dirige al usuario tras iniciar sesión.
 */
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = '';
  password = '';
  showPassword = false;
  isLoading = false;
  errorMessage = '';
  readonly currentYear = new Date().getFullYear();

  /** Recibe los servicios de autenticación y navegación utilizados por la vista. */
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  /** Valida los campos, solicita autenticación y procesa la navegación o el error. */
  login(): void {
    // Evitar solicitudes duplicadas mientras hay un intento en curso.
    if (this.isLoading) {
      return;
    }

    const username = this.username.trim();
    // Exigir usuario y contraseña antes de invocar el servicio.
    if (!username || !this.password) {
      this.errorMessage = 'Escribe tu usuario y contraseña para continuar.';
      return;
    }

    this.errorMessage = '';
    this.isLoading = true;

    this.authService.login({ username, password: this.password }).subscribe({
      next: () => {
        this.isLoading = false;
        void this.router.navigate(['/auth/workspace']);
      },
      error: (error: HttpErrorResponse) => {
        this.isLoading = false;
        // Traducir errores comunes de autenticación y conectividad a mensajes para la vista.
        if (error.status === 403) {
          this.errorMessage = 'No pudimos validar tus datos. Revisa tu usuario y contraseña e inténtalo de nuevo.';
        } else if (error.status === 0) {
          this.errorMessage = 'No fue posible conectar con el servidor. Verifica que el servicio esté disponible e inténtalo de nuevo.';
        } else {
          this.errorMessage = 'Ocurrió un problema al iniciar sesión. Inténtalo de nuevo en un momento.';
        }
      }
    });
  }

  /** Alterna entre mostrar y ocultar el valor del campo de contraseña. */
  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }
}
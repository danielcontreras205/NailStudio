import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { Router } from '@angular/router';

/**
 * Página pública de presentación; gestiona la navegación de la portada
 * y la aparición progresiva de sus secciones al entrar en pantalla.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  @ViewChild('mainContent') mainContent!: ElementRef<HTMLElement>;

  readonly currentYear = new Date().getFullYear();
  menuOpen = false;

  private revealObserver?: IntersectionObserver;

  /** Recibe el enrutador para navegar al área de acceso. */
  constructor(private router: Router) {}

  /** Registra la observación de secciones y las revela al entrar en el viewport. */
  ngAfterViewInit(): void {
    const revealItems = this.mainContent.nativeElement.querySelectorAll('.reveal');

    // Si el navegador no soporta el observador, presentar el contenido sin animación.
    if (typeof IntersectionObserver === 'undefined') {
      revealItems.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    this.revealObserver = new IntersectionObserver((entries, observer) => {
      // Mostrar cada sección visible y dejar de observarla tras su primera aparición.
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => this.revealObserver?.observe(item));
  }

  /** Libera el observador asociado a la vista al destruir el componente. */
  ngOnDestroy(): void {
    this.revealObserver?.disconnect();
  }

  /** Invierte el estado de apertura del menú de navegación móvil. */
  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  /** Cierra el menú móvil, por ejemplo al seleccionar un enlace. */
  closeMenu(): void {
    this.menuOpen = false;
  }

  /** Cierra el menú y navega a la pantalla de autenticación. */
  goToLogin(): void {
    this.closeMenu();
    this.router.navigate(['/auth/login']);
  }
}
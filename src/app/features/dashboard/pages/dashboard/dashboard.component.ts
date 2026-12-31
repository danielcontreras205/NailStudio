import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Página principal del módulo administrativo; expone accesos a los catálogos
 * configurados para su consulta o mantenimiento.
 */
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  /** Catálogos y rutas que la plantilla presenta como accesos rápidos. */
  readonly modules = [
    { path: 'usuarios', title: 'Usuarios', description: 'Cuentas de acceso y estado', icon: '♙' },
    { path: 'personas', title: 'Personas', description: 'Información y contacto', icon: '♧' },
    { path: 'tipos-estado', title: 'Tipos de estado', description: 'Clasificación de estados', icon: '◈' },
    { path: 'estados', title: 'Estados', description: 'Estados y su categoría', icon: '◉' },
    { path: 'paises', title: 'Países', description: 'Catálogo geográfico', icon: '◎' },
    { path: 'departamentos', title: 'Departamentos', description: 'Consulta por país', icon: '⌖' },
    { path: 'provincias', title: 'Provincias', description: 'Consulta por departamento', icon: '⌖' },
    { path: 'ciudades', title: 'Ciudades', description: 'Consulta por provincia', icon: '⌖' },
    { path: 'tipos-documento', title: 'Tipos de documento', description: 'Catálogo de identificación', icon: '▤' }
  ];
}

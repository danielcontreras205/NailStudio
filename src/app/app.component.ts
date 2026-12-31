import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/**
 * Componente raíz de NailStudio; aloja el punto de inserción de las rutas.
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  /** Nombre de la aplicación mostrado por la vista raíz. */
  title = 'NailStudio';
}

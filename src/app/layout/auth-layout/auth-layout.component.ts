import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/** Contenedor visual del área de autenticación para sus rutas hijas. */
@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './auth-layout.component.html',
  styleUrl: './auth-layout.component.css'
})
export class AuthLayoutComponent {

}

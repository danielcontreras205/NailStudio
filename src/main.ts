import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

// Inicia la aplicación standalone con la configuración global de Angular.
bootstrapApplication(AppComponent, appConfig)
  // Reporta en consola cualquier error ocurrido durante el arranque.
  .catch((err) => console.error(err));

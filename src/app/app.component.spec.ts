import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

// Pruebas del componente raíz y del valor de título expuesto por su clase.
describe('AppComponent', () => {
  // Configura el entorno de pruebas e importa el componente standalone.
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  // Comprueba que Angular pueda crear la instancia del componente.
  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  // Verifica el valor de título definido por el componente raíz.
  it(`should have the 'NailStudio' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('NailStudio');
  });

  // Comprueba el texto de encabezado que renderiza la plantilla.
  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, NailStudio');
  });
});

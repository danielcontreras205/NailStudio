import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

import { MainLayoutComponent } from './main-layout.component';

// Prueba básica de creación del layout del área administrativa.
describe('MainLayoutComponent', () => {
  let component: MainLayoutComponent;
  let fixture: ComponentFixture<MainLayoutComponent>;

  // Proporciona HTTP y enrutamiento requeridos por las dependencias del layout.
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainLayoutComponent],
      providers: [provideHttpClient(), provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // Comprueba que el layout principal pueda crearse.
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

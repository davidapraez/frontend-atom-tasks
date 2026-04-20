import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { of, throwError } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

import { LoginComponent } from './login.component';
import { AuthService } from '../../../core/services/auth.service';
import { User } from '../../../core/models/user.model';

const mockUser: User = {
  id: 'user-1',
  email: 'test@atom.com',
  createdAt: new Date(),
};

describe('LoginComponent', () => {
  let fixture: ComponentFixture<LoginComponent>;
  let component: LoginComponent;
  let authSpy: jasmine.SpyObj<AuthService>;
  let routerSpy: jasmine.SpyObj<Router>;
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  let snackSpy: jasmine.SpyObj<MatSnackBar>;

  beforeEach(async () => {
    authSpy = jasmine.createSpyObj('AuthService', ['findByEmail', 'create', 'setSession']);
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    dialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
    snackSpy = jasmine.createSpyObj('MatSnackBar', ['open']);

    await TestBed.configureTestingModule({
      imports: [LoginComponent, ReactiveFormsModule, NoopAnimationsModule],
      providers: [
        { provide: AuthService, useValue: authSpy },
        { provide: Router, useValue: routerSpy },
        { provide: MatDialog, useValue: dialogSpy },
        { provide: MatSnackBar, useValue: snackSpy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('se crea correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('el formulario inicia inválido con email vacío', () => {
    expect(component.form.invalid).toBeTrue();
  });

  it('el formulario es válido con un email correcto', () => {
    component.form.setValue({ email: 'test@atom.com' });
    expect(component.form.valid).toBeTrue();
  });

  it('no llama al API si el formulario es inválido', () => {
    component.form.setValue({ email: 'no-es-email' });
    component.onSubmit();
    expect(authSpy.findByEmail).not.toHaveBeenCalled();
  });

  it('navega a /tasks si el usuario existe', () => {
    authSpy.findByEmail.and.returnValue(of(mockUser));
    component.form.setValue({ email: 'test@atom.com' });
    component.onSubmit();
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/tasks']);
  });

  it('abre diálogo de confirmación si el usuario no existe (404)', () => {
    const error = new HttpErrorResponse({ status: 404 });
    authSpy.findByEmail.and.returnValue(throwError(() => error));
    dialogSpy.open.and.returnValue({ afterClosed: () => of(false) } as any);

    component.form.setValue({ email: 'nuevo@atom.com' });
    component.onSubmit();

    expect(dialogSpy.open).toHaveBeenCalled();
  });

  it('muestra snackbar si hay error distinto a 404', () => {
    const error = new HttpErrorResponse({ status: 500 });
    authSpy.findByEmail.and.returnValue(throwError(() => error));

    component.form.setValue({ email: 'test@atom.com' });
    component.onSubmit();

    expect(snackSpy.open).toHaveBeenCalled();
  });
});

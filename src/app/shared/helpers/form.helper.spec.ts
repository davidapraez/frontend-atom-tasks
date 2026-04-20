import { FormControl, Validators } from '@angular/forms';
import { getFieldError } from './form.helper';

describe('form.helper — getFieldError', () => {
  it('retorna vacío si el control no tiene errores', () => {
    const control = new FormControl('valor@test.com', Validators.email);
    control.markAsTouched();
    expect(getFieldError(control)).toBe('');
  });

  it('retorna vacío si el control no ha sido tocado', () => {
    const control = new FormControl('', Validators.required);
    expect(getFieldError(control)).toBe('');
  });

  it('retorna mensaje de required', () => {
    const control = new FormControl('', Validators.required);
    control.markAsTouched();
    expect(getFieldError(control)).toBe('Este campo es requerido');
  });

  it('retorna mensaje de email inválido', () => {
    const control = new FormControl('no-es-email', Validators.email);
    control.markAsTouched();
    expect(getFieldError(control)).toBe('Ingresa un email válido');
  });

  it('retorna mensaje de minlength', () => {
    const control = new FormControl('ab', Validators.minLength(5));
    control.markAsTouched();
    expect(getFieldError(control)).toBe('Mínimo 5 caracteres');
  });

  it('retorna mensaje de maxlength', () => {
    const control = new FormControl('abcdef', Validators.maxLength(3));
    control.markAsTouched();
    expect(getFieldError(control)).toBe('Máximo 3 caracteres');
  });

  it('retorna vacío si el control es null', () => {
    expect(getFieldError(null)).toBe('');
  });
});

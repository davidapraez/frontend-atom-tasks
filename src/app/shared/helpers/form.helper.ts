import { AbstractControl } from '@angular/forms';

export function getFieldError(control: AbstractControl | null): string {
  if (!control || !control.errors || !control.touched) return '';

  if (control.errors['required']) return 'Este campo es requerido';
  if (control.errors['email']) return 'Ingresa un email válido';
  if (control.errors['minlength']) {
    const min = control.errors['minlength'].requiredLength;
    return `Mínimo ${min} caracteres`;
  }
  if (control.errors['maxlength']) {
    const max = control.errors['maxlength'].requiredLength;
    return `Máximo ${max} caracteres`;
  }

  return 'Campo inválido';
}

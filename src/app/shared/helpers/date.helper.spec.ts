import { formatDate, isToday } from './date.helper';

describe('date.helper', () => {
  describe('formatDate', () => {
    it('formatea una fecha en español', () => {
      const result = formatDate(new Date('2026-04-18T10:30:00'));
      expect(result).toContain('2026');
      expect(result).toContain('abril');
      expect(result).toContain('18');
    });

    it('acepta un string ISO como entrada', () => {
      const result = formatDate('2026-01-01T00:00:00');
      expect(result).toContain('2026');
    });
  });

  describe('isToday', () => {
    it('retorna true para la fecha de hoy', () => {
      expect(isToday(new Date())).toBeTrue();
    });

    it('retorna false para una fecha pasada', () => {
      expect(isToday(new Date('2020-01-01'))).toBeFalse();
    });

    it('retorna false para una fecha futura', () => {
      expect(isToday(new Date('2099-12-31'))).toBeFalse();
    });
  });
});

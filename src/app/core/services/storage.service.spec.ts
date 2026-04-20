import { TestBed } from '@angular/core/testing';
import { StorageService } from './storage.service';
import { User } from '../models/user.model';

const mockUser: User = {
  id: 'user-1',
  email: 'test@atom.com',
  createdAt: new Date('2026-01-01'),
};

describe('StorageService', () => {
  let service: StorageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StorageService);
    localStorage.clear();
  });

  afterEach(() => localStorage.clear());

  it('se crea correctamente', () => {
    expect(service).toBeTruthy();
  });

  it('retorna null si no hay usuario guardado', () => {
    expect(service.getUser()).toBeNull();
  });

  it('guarda y recupera un usuario', () => {
    service.setUser(mockUser);
    const result = service.getUser();
    expect(result).toBeTruthy();
    expect(result?.id).toBe('user-1');
    expect(result?.email).toBe('test@atom.com');
  });

  it('limpia el usuario del storage', () => {
    service.setUser(mockUser);
    service.clearUser();
    expect(service.getUser()).toBeNull();
  });

  it('retorna null si el JSON guardado está corrupto', () => {
    localStorage.setItem('atom_user', 'json-invalido{{{');
    expect(service.getUser()).toBeNull();
  });
});

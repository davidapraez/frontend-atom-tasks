import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuthService } from './auth.service';
import { StorageService } from './storage.service';
import { User } from '../models/user.model';
import { environment } from '../../../environments/environment';

const mockUser: User = {
  id: 'user-1',
  email: 'test@atom.com',
  createdAt: new Date('2026-01-01'),
};

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;
  let storageSpy: jasmine.SpyObj<StorageService>;

  beforeEach(() => {
    storageSpy = jasmine.createSpyObj('StorageService', ['getUser', 'setUser', 'clearUser']);
    storageSpy.getUser.and.returnValue(null);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        AuthService,
        { provide: StorageService, useValue: storageSpy },
      ],
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('se crea correctamente', () => {
    expect(service).toBeTruthy();
  });

  it('currentUser inicia en null si storage está vacío', () => {
    expect(service.currentUser()).toBeNull();
  });

  it('findByEmail hace GET al endpoint correcto', () => {
    service.findByEmail('test@atom.com').subscribe((user) => {
      expect(user).toEqual(mockUser);
    });

    const req = httpMock.expectOne(
      `${environment.apiUrl}/users?email=test@atom.com`
    );
    expect(req.request.method).toBe('GET');
    req.flush(mockUser);
  });

  it('create hace POST y guarda el usuario en sesión', () => {
    service.create({ email: 'nuevo@atom.com' }).subscribe((user) => {
      expect(user).toEqual(mockUser);
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/users`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ email: 'nuevo@atom.com' });
    req.flush(mockUser);

    expect(storageSpy.setUser).toHaveBeenCalledWith(mockUser);
    expect(service.currentUser()).toEqual(mockUser);
  });

  it('setSession actualiza el signal y el storage', () => {
    service.setSession(mockUser);
    expect(service.currentUser()).toEqual(mockUser);
    expect(storageSpy.setUser).toHaveBeenCalledWith(mockUser);
  });

  it('logout limpia el signal y el storage', () => {
    service.setSession(mockUser);
    service.logout();
    expect(service.currentUser()).toBeNull();
    expect(storageSpy.clearUser).toHaveBeenCalled();
  });
});

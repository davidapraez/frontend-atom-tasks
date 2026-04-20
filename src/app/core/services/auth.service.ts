import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { User, CreateUserDto } from '../models/user.model';
import { StorageService } from './storage.service';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly storageService = inject(StorageService);

  private readonly _currentUser = signal<User | null>(
    this.storageService.getUser()
  );
  readonly currentUser = this._currentUser.asReadonly();

  findByEmail(email: string): Observable<User> {
    return this.http.get<User>(`${environment.apiUrl}/users`, {
      params: { email },
    });
  }

  create(data: CreateUserDto): Observable<User> {
    return this.http.post<User>(`${environment.apiUrl}/users`, data).pipe(
      tap((user) => this.setSession(user))
    );
  }

  setSession(user: User): void {
    this._currentUser.set(user);
    this.storageService.setUser(user);
  }

  logout(): void {
    this._currentUser.set(null);
    this.storageService.clearUser();
  }
}

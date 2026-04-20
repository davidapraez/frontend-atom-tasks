import { Injectable } from '@angular/core';
import { User } from '../models/user.model';

const USER_KEY = 'atom_user';

@Injectable({ providedIn: 'root' })
export class StorageService {
  getUser(): User | null {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as User;
    } catch {
      return null;
    }
  }

  setUser(user: User): void {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  clearUser(): void {
    localStorage.removeItem(USER_KEY);
  }
}

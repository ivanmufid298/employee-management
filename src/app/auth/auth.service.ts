import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly sessionKey = 'employee-management.signed-in';

  signIn(username: string, password: string): boolean {
    if (username.trim() !== 'admin' || password !== 'admin123') {
      return false;
    }

    sessionStorage.setItem(this.sessionKey, 'true');
    return true;
  }

  isSignedIn(): boolean {
    return sessionStorage.getItem(this.sessionKey) === 'true';
  }

  signOut(): void {
    sessionStorage.removeItem(this.sessionKey);
  }
}
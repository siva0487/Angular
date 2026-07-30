import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private http = inject(HttpClient);

  readonly isLoggedIn = signal(false);

  constructor() {}

  login(email: string, password: string) {
    console.log('Login:', email);

    // We'll call the backend API here later.
  }

  logout() {
    localStorage.clear();
    this.isLoggedIn.set(false);
  }

  saveToken(token: string) {
    localStorage.setItem('token', token);
    this.isLoggedIn.set(true);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    return this.getToken() !== null;
  }
}
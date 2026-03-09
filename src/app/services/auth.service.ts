import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly AUTH_KEY = 'taskify_auth';
  private readonly USERS_KEY = 'taskify_users';

  constructor() {
    const users = this.getUsers();
    if (!users.find(u => u.username === 'admin')) {
      users.push({ username: 'admin', password: 'admin123' });
      localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    }
  }

  private getUsers(): { username: string; password: string }[] {
    const data = localStorage.getItem(this.USERS_KEY);
    return data ? JSON.parse(data) : [];
  }

  register(username: string, password: string): { success: boolean; message: string } {
    if (!username.trim() || !password.trim()) {
      return { success: false, message: 'Username and password are required.' };
    }
    if (password.length < 4) {
      return { success: false, message: 'Password must be at least 4 characters.' };
    }
    const users = this.getUsers();
    if (users.find(u => u.username === username)) {
      return { success: false, message: 'Username already exists.' };
    }
    users.push({ username, password });
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    return { success: true, message: 'Account created successfully!' };
  }

  login(username: string, password: string): boolean {
    const users = this.getUsers();
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      localStorage.setItem(this.AUTH_KEY, JSON.stringify({ username, loggedInAt: new Date().toISOString() }));
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem(this.AUTH_KEY);
  }

  isLoggedIn(): boolean {
    return localStorage.getItem(this.AUTH_KEY) !== null;
  }

  getCurrentUser(): { username: string; loggedInAt: string } | null {
    const data = localStorage.getItem(this.AUTH_KEY);
    return data ? JSON.parse(data) : null;
  }
}

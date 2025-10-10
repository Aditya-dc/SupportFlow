
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'   // makes it available app-wide
})
export class AuthService {

  private apiUrl = 'http://localhost:5000/auth'; // your backend base URL

  constructor(private http: HttpClient) { }

  // signup API call
  signup(userData: { name: string; email: string; password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/signup`, userData);
  }

  // login API call
  login(credentials: { email: string; password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credentials);
  }

  // logout (client-side only for now)
  logout() {
    localStorage.removeItem('token'); // clear token
  }

  // check if logged in
  isLoggedIn(): boolean {
    return !!localStorage.getItem('token'); // true if token exists
  }

  //Save token
  // saveToken(token: string) {
  //   localStorage.setItem('token', token);
  // }

  //Save user info
  // saveInfo(token: string) {
  //   localStorage.setItem('token', token);
  // }

  getCurrentUser() {
  // Example: decode JWT or get from localStorage
  return JSON.parse(localStorage.getItem('user') || '{}');
}


}

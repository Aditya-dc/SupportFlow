import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

interface User {
  name: string;
  email: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:5000/api/users';

  constructor(private http: HttpClient) {}
  //Fetching all user
  getAllUsers(): Observable<User[]> {
    const token = localStorage.getItem('token'); // Make sure login stores the JWT here
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.get<User[]>(this.apiUrl, { headers });
  }

  //Delete user by email
  deleteUser(email: string) {
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };
  return this.http.delete(`${this.apiUrl}/${email}`, { headers });
}

//Update user role
 updateUser(email:string, role:string){
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };
  return this.http.patch(`${this.apiUrl}/role`, { email, role }, { headers });
 }
}

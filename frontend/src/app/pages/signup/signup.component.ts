import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http'; // Only HttpClient needed here
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http'; // Only used in imports
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  name: string = '';
  email: string = '';
  password: string = '';
 
  constructor(private http: HttpClient,
     private router: Router,
     private authService: AuthService
  ) {}

  onSignup() {
    this.authService.signup({ name: this.name, email: this.email, password: this.password })
      .subscribe({
        next: (res: any) => {
          console.log('Signup success:', res);
          localStorage.setItem('token', res.token);
          localStorage.setItem('user', JSON.stringify(res.user));
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          console.error('Signup error:', err.error.message);
        }
      });
  }
}

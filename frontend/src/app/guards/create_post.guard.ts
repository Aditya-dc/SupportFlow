import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class CreatePostGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(): boolean {
    const user = this.authService.getCurrentUser(); // get user info (from token or state)
    
    if (user && user.role === 'user') {
      return true; // allow access
    }

    // redirect to a forbidden page or homepage
    this.router.navigate(['/']);
    return false;
  }
}

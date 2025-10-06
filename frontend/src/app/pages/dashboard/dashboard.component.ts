import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common'; // 👈 Import CommonModule

@Component({
  selector: 'app-dashboard',
  standalone: true,                  // 👈 make it standalone
  imports: [CommonModule],           // 👈 add CommonModule for *ngIf
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'] // 👈 fixed typo
})
export class DashboardComponent implements OnInit {
  username: string = '';

  constructor(private router: Router) {}

  ngOnInit(): void {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      const user = JSON.parse(userStr);
      this.username = user.name || ''; // adjust property name if needed
    }
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}

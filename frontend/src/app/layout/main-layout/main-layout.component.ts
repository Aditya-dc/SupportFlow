import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute, NavigationEnd, RouterModule } from '@angular/router'; // ✅ import RouterModule
import { CommonModule } from '@angular/common';
import { filter, map, mergeMap } from 'rxjs/operators';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterModule], // ✅ add RouterModule here
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.css']
})
export class MainLayoutComponent implements OnInit {
  username = ''; 
  headerTitle = '';

  constructor(private router: Router, private activatedRoute: ActivatedRoute) {}

ngOnInit(): void {
  // Load user info
  const userStr = localStorage.getItem('user');
  if (userStr) {
    const user = JSON.parse(userStr);
    this.username = user.name || '';
  }

  // --- 1. Set title on page load via snapshot
  let currentRoute = this.activatedRoute;
  while (currentRoute.firstChild) currentRoute = currentRoute.firstChild;
  this.headerTitle = currentRoute.snapshot.data['title'] || '';

  // --- 2. Update title dynamically on route changes
  this.router.events
    .pipe(
      filter(event => event instanceof NavigationEnd),
      map(() => this.activatedRoute),
      map(route => {
        while (route.firstChild) route = route.firstChild;
        return route;
      }),
      mergeMap(route => route.data)
    )
    .subscribe(data => {
      this.headerTitle = data['title'] || '';
    });
}


  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}

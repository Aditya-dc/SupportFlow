import { Routes } from '@angular/router';
// import { LoginComponent } from './pages/login/login.component';
// import { SignupComponent } from './pages/signup/signup.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AuthGuard } from './auth.guard';
import { NoAuthGuard } from './noauth.guard';
import { TicketListComponent } from './pages/ticket-list/ticket-list.component';
import { TicketDetailsComponent } from './pages/ticket-details/ticket-details.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.component').then(m => m.LoginComponent),
    canActivate: [NoAuthGuard],
  },
  {
    path: 'signup',
    loadComponent: () =>
      import('./pages/signup/signup.component').then(m => m.SignupComponent),
    canActivate: [NoAuthGuard],
  },
  // { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  // { path: 'tickets', component: TicketListComponent, canActivate: [AuthGuard] },
   {
    path: '',
    component: MainLayoutComponent, // Layout wrapper
    canActivate: [AuthGuard],
    children: [
      { path: 'dashboard', component: DashboardComponent, data: { title: 'Dashboard' }},
      { path: 'tickets', component: TicketListComponent,data: { title: 'Tickets' } },
      { path: 'ticketsdetails', component: TicketDetailsComponent,data: { title: 'Tickets-DETAILS' } },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  // fallback route

  { path: '**', redirectTo: 'dashboard' }
];

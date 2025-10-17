import { Routes } from '@angular/router';
// import { LoginComponent } from './pages/login/login.component';
// import { SignupComponent } from './pages/signup/signup.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AuthGuard } from './guards/auth.guard';
import { NoAuthGuard } from './guards/noauth.guard';
import { TicketListComponent } from './pages/ticket-list/ticket-list.component';
import { TicketDetailsComponent } from './pages/ticket-details/ticket-details.component';
import { CreateTicketComponent } from './pages/create-ticket/create-ticket.component';
import { UserManagementComponent } from './pages/user-management/user-management.component';
import { TicketManagementComponent } from './pages/ticket-management/ticket-management.component';
import { AssignedTicketsComponent } from './pages/assigned-tickets/assigned-tickets.component';
import { AdminGuard } from './guards/admin.guard';
import { CreatePostGuard } from './guards/create_post.guard';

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
      { path: 'tickets/create', component: CreateTicketComponent,data: { title: 'Create Ticket' },canActivate: [CreatePostGuard], },
      { path: 'tickets/assigned', component: AssignedTicketsComponent,data: { title: 'Assigned Ticket' } },
      { path: 'tickets/:id', component: TicketDetailsComponent,data: { title: 'Ticket Details' } },
      { path: 'user-management', component: UserManagementComponent,data: { title: 'User Management' }, canActivate: [AdminGuard], },
      { path: 'ticket-management', component: TicketManagementComponent,data: { title: 'Ticket Management' }, canActivate: [AdminGuard], },

      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  // fallback route

  { path: '**', redirectTo: 'dashboard' }
];

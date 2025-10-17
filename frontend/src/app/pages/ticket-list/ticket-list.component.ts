import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { TicketService } from '../../services/ticket.service';
import { UserService } from '../../services/user.service';
import { AuthService } from '../../services/auth.service';

interface Ticket {
  id: number;
  title: string;
  status: string;
  priority: string;
  assigned_to_name: string;
  created_at: string;
}
interface Assignee {
  name: string;
}
@Component({
  selector: 'app-ticket-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './ticket-list.component.html',
  styleUrls: ['./ticket-list.component.css']
})
export class TicketListComponent implements OnInit {

  tickets: Ticket[] = [];
  assignees : Assignee[] = [];
  selectedStatus = '';
selectedPriority = '';
selectedAssignee = '';
  // apiUrl = 'http://localhost:5000/api/tickets'; // Your backend endpoint

  constructor(private router: Router,private ticketService: TicketService, public auth: AuthService,private userService: UserService) {}

  ngOnInit(): void {
    this.loadTickets();
    this.loadAssignee();
  }
  filterTickets(): void {
  this.loadTickets({
    status: this.selectedStatus,
    priority: this.selectedPriority,
    assignee: this.selectedAssignee
  });
}

  loadTickets(
  filters?: { status?: string; priority?: string; assignee?: string }
): void {
  this.ticketService.getAllTickets(filters).subscribe({
    next: (data: any) => {
      console.log('Tickets:', data);
      this.tickets = data.tickets || data;
    },
    error: (err) => console.error('Error fetching tickets:', err)
  });
}


  goToTicket(id: number) {
  this.router.navigate(['/tickets', id]);
}
 createTicket() {
  this.router.navigate(['/tickets/create']);
 }

   isUser(): boolean {
    const user = this.auth.getCurrentUser();
    return user.role === 'user';
  }

  loadAssignee() {
    this.userService.getAllUsers().subscribe({
      next: (data) => this.assignees = data,
      error: (err) => console.error('Error fetching users:', err)
    });
  }
}

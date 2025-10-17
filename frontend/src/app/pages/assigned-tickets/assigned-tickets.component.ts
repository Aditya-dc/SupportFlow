import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { TicketService } from '../../services/ticket.service';
import { AuthService } from '../../services/auth.service';

interface Ticket {
   id: number;
  title: string;
  status: string;
  priority: string;
  created_by:string;
  // assigned_to_name: string;
  created_at: string;
  // description?: string;
  // attachments?: File[];
  assigned_by_name: string;
  assigned_at: string;
}

@Component({
  selector: 'app-ticket-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './assigned-tickets.component.html',
  styleUrls: ['./assigned-tickets.component.css']
})
export class AssignedTicketsComponent implements OnInit {
  tickets: Ticket[] = [];
  // apiUrl = 'http://localhost:5000/api/tickets'; // Your backend endpoint

  constructor(private router: Router,private ticketService: TicketService, public auth: AuthService) {}

  ngOnInit(): void {
    this.loadTickets();
  }

  loadTickets(): void {
     const user = this.auth.getCurrentUser();
  this.ticketService.getAssignedTicketsForUser(user.id).subscribe({
    next: (data: any) => {
      console.log(data); // 👈 check what comes from backend
      this.tickets = data.tickets || data; // handle both array or wrapper
    },
    error: (err) => console.error('Error fetching tickets:', err)
  });
  }


  goToTicket(id: number) {
  this.router.navigate(['/tickets', id]);
}


   isUser(): boolean {
    const user = this.auth.getCurrentUser();
    return user.role === 'user';
  }
}

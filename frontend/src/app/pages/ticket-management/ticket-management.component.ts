import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { TicketService } from '../../services/ticket.service';
import { UserService } from '../../services/user.service';
import { FormsModule } from '@angular/forms';


interface Ticket {
  id: number;
  title: string;
  status: string;
  priority: string;
  assigned_to_name: string;
  created_at: string;
}

interface User {
  id: number;
  name: string;
  role: string;
}

declare var bootstrap: any;

@Component({
  selector: 'app-ticket-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './ticket-management.component.html',
  styleUrls: ['./ticket-management.component.css']
})
export class TicketManagementComponent implements OnInit {
  tickets: Ticket[] = [];
  users: User[] = [];
  selectedTicket: Ticket | null = null;
  selectedUserId: number | null = null;
  assignModal: any;
  // currentAdminId: number = 1; // Replace with actual logged-in admin ID

  constructor(private router: Router, private ticketService: TicketService, private userService: UserService) {}

  ngOnInit(): void {
    this.loadUnassignedTickets();
    this.loadAgents();
  }

  loadUnassignedTickets(): void {
    this.ticketService.getUnassignedTickets().subscribe({
      next: (data: any) => {
        console.log(data);
        this.tickets = data.tickets || data;
      },
      error: (err) => console.error('Error fetching tickets:', err)
    });
  }

  loadAgents(): void {
    this.userService.getAllUsers().subscribe({
      next: (data: any) => {
        this.users = data;
      },
      error: (err) => console.error('Error fetching users:', err)
    });
  }

  goToTicket(id: number) {
    this.router.navigate(['/tickets', id]);
  }

  openAssignModal(ticket: Ticket) {
    this.selectedTicket = ticket;
    this.selectedUserId = null;
    const modalElement = document.getElementById('assignModal');
    this.assignModal = new bootstrap.Modal(modalElement);
    this.assignModal.show(); 
  }

  assignTicket(ticketId: number, userId: number | null) {
    // console.log('Assign clicked:', ticketId, userId);
    if (!userId) return alert('Please select a user.');
    const status="In Progress";
    this.ticketService.assignTicket(ticketId, userId, status).subscribe({
      next: () => {
        this.assignModal.hide();
        this.loadUnassignedTickets();
      },
      error: (err) => console.error(err)
    });
  }

  // assignToMe(ticketId: number) {
  //   this.assignTicket(ticketId, this.currentAdminId);
  // }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TicketService } from '../../services/ticket.service';

interface TicketStatusCount {
  total: number;
  open: number;
  inProgress: number;
  closed: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  tickets: TicketStatusCount = { total: 0, open: 0, inProgress: 0, closed: 0 };

  constructor(private ticketService: TicketService) {}

  ngOnInit(): void {
    this.loadTickets();
  }

  loadTickets() {
    this.ticketService.getTicketStats().subscribe((data: TicketStatusCount) => { 
      this.tickets = data;
    });
  }

  getPercentage(count: number) {
    return this.tickets.total ? Math.round((count / this.tickets.total) * 100) : 0;
  }
}

import { Component, OnInit } from '@angular/core';
import { TicketService } from '../../services/ticket.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ActivatedRoute } from '@angular/router';

interface Ticket {
  id: number;
  title: string;
  status: string;
  priority: string;
  created_by:string;
  assigned_to: string;
  created_at: string;
  assigned_at: string;
  completed_at?: string;
  description?: string;
  image?: File[];
}

interface Comment {
  id: number;
  user_id: number;
  name: string;
  avatar?: string;
  comment: string;
  created_at: string;
}

@Component({
  selector: 'app-ticket-details',
  standalone: true,
  imports: [CommonModule,FormsModule], 
  templateUrl: './ticket-details.component.html',
  styleUrls: ['./ticket-details.component.css']
})
export class TicketDetailsComponent implements OnInit {
  ticket?: Ticket;
  comments: Comment[] = [];
  newComment: string = '';

  constructor(
    private ticketService: TicketService,
    private route: ActivatedRoute,
  ) {}

  ngOnInit() {
    const ticketId = Number(this.route.snapshot.paramMap.get('id')); 

    // Fetch ticket details
    this.ticketService.getTicketById(ticketId).subscribe({
      next: (data: any) => {
        this.ticket = data.ticket || data;
      },
      error: (err) => console.error('Error fetching ticket:', err)
    });

    // Fetch comments
    this.ticketService.getComments(ticketId).subscribe({
      next: (data) => this.comments = data,
      error: (err) => console.error('Error fetching comments:', err)
    });
  }

  isStatus(): boolean {
    return this.ticket?.status?.toLowerCase() === 'in progress';
  }

  updateStatus(newStatus: string) {
    if (!this.ticket) return;
    this.ticketService.updateStatus(this.ticket.id, newStatus).subscribe(() => {
      this.ticket!.status = newStatus;
    });
  }

  sendComment() {
    const userId = Number(localStorage.getItem('userId')); // assuming stored on login
    if (!this.newComment.trim() || !this.ticket) return;

    this.ticketService.addComment(this.ticket.id, this.newComment, userId).subscribe({
      next: (comment) => {
        this.comments.push(comment);
        this.newComment = '';
      },
      error: (err) => console.error('Error adding comment:', err)
    });
  }
}

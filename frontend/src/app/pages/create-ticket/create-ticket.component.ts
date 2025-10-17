import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TicketService } from '../../services/ticket.service';

export interface Ticket {
  title: string;
  description: string;
  priority: string;
  attachments?: File[];
}

@Component({
  selector: 'app-create-ticket',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-ticket.component.html',
  styleUrls: ['./create-ticket.component.css']
})
export class CreateTicketComponent {
  title = '';
  description = '';
  priority = '';
  attachments: File[] = [];

  constructor(private ticketService: TicketService, private router: Router) {}

  onFileSelected(event: any) {
    this.attachments = Array.from(event.target.files);
  }

  onSubmit() {
  console.log('Form data being sent:', {
    title: this.title,
    description: this.description,
    priority: this.priority,
    attachments: this.attachments
  });

  const formData = new FormData();
  formData.append('title', this.title);
  formData.append('description', this.description);
  formData.append('priority', this.priority);

  this.attachments.forEach(file => {
    formData.append('image', file, file.name);
  });

  this.ticketService.createTicket(formData).subscribe({
    next: (res) => {
      alert('✅ Ticket created successfully!');
      console.log('Success response:', res);
      this.router.navigate(['/tickets']);
    },
    error: (err) => {
      console.error('Full error object:', err);
      console.error('Error status:', err.status);
      console.error('Error message:', err.error);
      alert(`❌ Failed to create ticket: ${err.error?.message || err.message}`);
    }
  });
}

}

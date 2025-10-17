import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface Ticket {
  id: number;
  title: string;
  status: string;
  priority: string;
  created_by:string;
  assigned_to_name: string;
  created_at: string;
  description?: string;
  attachments?: File[];
  assigned_by_name: string;
  assigned_at: string;
  completed_at: string;

}

interface Comment {
  id: number;
  user_id: number;
  name: string;
  avatar?: string;
  comment: string;
  created_at: string;
}


@Injectable({
  providedIn: 'root'
})
export class TicketService {
  private apiUrl = 'http://localhost:5000/api/tickets'; // ✅ your backend endpoint

  constructor(private http: HttpClient) {}
  
    getAllTickets(filters?: { status?: string; priority?: string; assignee?: string }): Observable<Ticket[]> {
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  let params = new URLSearchParams();
  if (filters?.status) params.append('status', filters.status);
  if (filters?.priority) params.append('priority', filters.priority);
  if (filters?.assignee) params.append('assignee', filters.assignee);

  return this.http.get<Ticket[]>(`${this.apiUrl}?${params.toString()}`, { headers });
}

    getUnassignedTickets(): Observable<Ticket[]> {
    const token = localStorage.getItem('token'); // Make sure login stores the JWT here
    const headers = { Authorization: `Bearer ${token}` };

    return this.http.get<Ticket[]>(`${this.apiUrl}/unassigned`, { headers });
  }
    getAssignedTicketsForUser(userId: number): Observable<Ticket[]> {
    const token = localStorage.getItem('token'); // Make sure login stores the JWT here
    const headers = { Authorization: `Bearer ${token}` };

    return this.http.get<Ticket[]>(`${this.apiUrl}/${userId}/assigned`, { headers });
  }
  
  createTicket(ticketData: FormData): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };
    return this.http.post(`${this.apiUrl}/create`, ticketData, { headers });
  }

  getTicketById(id: number): Observable<Ticket> {
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };
  return this.http.get<Ticket>(`${this.apiUrl}/${id}`, { headers });
}

 assignTicket(ticketId: number, userId: number, status: string): Observable<any> {
    const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };
    return this.http.post(`${this.apiUrl}/${ticketId}/assign`,{userId, status}, { headers });
  }

  updateStatus(id: number, status: string): Observable<any>{
     const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };
    return this.http.patch(`${this.apiUrl}/${id}/updatestatus`, {status}, { headers });
  }



  // inside TicketService
getComments(ticketId: number): Observable<Comment[]> {
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };
  return this.http.get<Comment[]>(`http://localhost:5000/api/comments/${ticketId}`, { headers });
}

addComment(ticketId: number, comment: string, userId: number): Observable<Comment> {
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };
  return this.http.post<Comment>(`http://localhost:5000/api/comments/${ticketId}`, { comment, userId }, { headers });
}


getTicketStats(): Observable<any> {
   const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };
    return this.http.get(`${this.apiUrl}/stats`, { headers} );
  }
  }


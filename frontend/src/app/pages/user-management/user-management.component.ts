import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';
import { FormsModule } from '@angular/forms';

interface User {
  name: string;
  email: string;
  role: string;
}
declare var bootstrap: any;

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './user-management.component.html',
  styleUrls: ['./user-management.component.css']
})
export class UserManagementComponent implements OnInit{
  users: User[] = [];
   selectedUser: User | null = null;
   

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getAllUsers().subscribe({
      next: (data) => this.users = data,
      error: (err) => console.error('Error fetching users:', err)
    });
  }

  //Open Edit Modal
  openEditModal(user : User) {
    this.selectedUser = { ...user };
    const modal = new bootstrap.Modal(document.getElementById('editUserModal'));
    modal.show();
  }
  //confirm edit
  confirmEdit(){
    if (!this.selectedUser) return;

    this.userService.updateUser(this.selectedUser.email, this.selectedUser.role).subscribe({
      next: () => {
        //finding user
      const index = this.users.findIndex(u => u.email === this.selectedUser!.email);
      //updating role locally
      if (index !== -1) {
        this.users[index].role = this.selectedUser!.role;
      }
        this.closeModal('editUserModal');
        this.selectedUser = null;
      },
      error: (err) => console.error('Update failed', err)

    });

  }

  // Open Delete Modal
  openDeleteModal(user: User) {
    this.selectedUser = user;
    const modal = new bootstrap.Modal(document.getElementById('deleteUserModal'));
    modal.show();
  }

  // Open Add user Modal
  // openAddUserModal() {
  //   const modal = new bootstrap.Modal(document.getElementById('addUserModal'));
  //   modal.show();
  // }

  // Confirm deletion
  confirmDelete() {
    if (!this.selectedUser) return;

    this.userService.deleteUser(this.selectedUser.email).subscribe({
      next: () => {
        this.users = this.users.filter(u => u.email !== this.selectedUser!.email);
        this.closeModal('deleteUserModal');
        this.selectedUser = null;
      },
      error: (err) => console.error('Delete failed', err)
    });
  }

  // Utility to close modal by ID
  closeModal(modalId: string) {
    const modalEl = document.getElementById(modalId);
    const modal = bootstrap.Modal.getInstance(modalEl);
    modal?.hide();
  }


}




import { Component, inject, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { User } from '../../../../shared/models';
import { UserService } from '../../services';
import { UserEditModalComponent } from '../user-edit-modal/user-edit-modal.component';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [DatePipe, UserEditModalComponent],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss'
})
export class UserListComponent implements OnInit {
  private readonly userService = inject(UserService);

  protected readonly users = signal<User[]>([]);
  protected readonly selectedUser = signal<User | null>(null);

  ngOnInit() {
    this.loadUsers();
  }

  private loadUsers() {
    this.userService.getUsers().subscribe((users: User[]) => {
      this.users.set(users);
    });
  }

  protected openModal(user: User) {
    this.selectedUser.set(user);
  }

  protected onUserSaved(updatedUser: User) {
    this.users.update((users: User[]) => 
      users.map((u: User) => u.id === updatedUser.id ? updatedUser : u)
    );
  }

  protected isNewUser(createdAt: string): boolean {
    const userDate = new Date(createdAt);
    const now = new Date();
    return userDate.getMonth() === 10 && userDate.getFullYear() === 2025; // November 2025
  }
}
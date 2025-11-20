import { Component } from '@angular/core';
import { UserListComponent } from './features/user-management';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UserListComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}

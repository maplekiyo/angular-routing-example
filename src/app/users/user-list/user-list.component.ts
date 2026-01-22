import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="user-list-container">
      <h2>Users List</h2>
      <ul class="user-list">
        @for (user of users; track user.id) {
          <li>
            <a [routerLink]="['/users', user.id]">{{ user.name }}</a>
          </li>
        }
      </ul>
      <a routerLink="/" class="back-link">Back to Home</a>
    </div>
  `,
  styles: [`
    .user-list-container {
      padding: 20px;
    }
    .user-list {
      list-style: none;
      padding: 0;
    }
    .user-list li {
      margin: 10px 0;
      padding: 10px;
      background-color: #f5f5f5;
      border-radius: 4px;
    }
    .user-list a {
      color: #3f51b5;
      text-decoration: none;
    }
    .user-list a:hover {
      text-decoration: underline;
    }
    .back-link {
      display: inline-block;
      margin-top: 20px;
      color: #666;
    }
  `]
})
export class UserListComponent {
  users = [
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Smith' },
    { id: 3, name: 'Bob Johnson' },
    { id: 4, name: 'Alice Williams' }
  ];
}

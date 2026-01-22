import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="user-detail-container">
      <h2>User Details</h2>
      @if (user) {
        <div class="user-card">
          <p><strong>ID:</strong> {{ user.id }}</p>
          <p><strong>Name:</strong> {{ user.name }}</p>
          <p><strong>Email:</strong> {{ user.email }}</p>
          <p><strong>Role:</strong> {{ user.role }}</p>
        </div>
      } @else {
        <p>User not found</p>
      }
      <div class="navigation">
        <a routerLink="/users" class="back-link">Back to Users List</a>
      </div>
    </div>
  `,
  styles: [`
    .user-detail-container {
      padding: 20px;
    }
    .user-card {
      background-color: #f5f5f5;
      padding: 20px;
      border-radius: 8px;
      max-width: 400px;
    }
    .user-card p {
      margin: 10px 0;
    }
    .navigation {
      margin-top: 20px;
    }
    .back-link {
      color: #3f51b5;
      text-decoration: none;
    }
    .back-link:hover {
      text-decoration: underline;
    }
  `]
})
export class UserDetailComponent implements OnInit {
  user: { id: number; name: string; email: string; role: string } | null = null;

  private users = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Editor' },
    { id: 4, name: 'Alice Williams', email: 'alice@example.com', role: 'User' }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.user = this.users.find(u => u.id === id) || null;
  }
}

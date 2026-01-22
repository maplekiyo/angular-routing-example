import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  template: `
    <div class="home-container">
      <h1>Welcome to Angular Routing Example</h1>
      <p>This application demonstrates Angular routing with multiple modules.</p>
      <nav>
        <a routerLink="/users">Go to Users</a>
      </nav>
    </div>
  `,
  styles: [`
    .home-container {
      padding: 20px;
      text-align: center;
    }
    nav a {
      display: inline-block;
      margin-top: 20px;
      padding: 10px 20px;
      background-color: #3f51b5;
      color: white;
      text-decoration: none;
      border-radius: 4px;
    }
    nav a:hover {
      background-color: #303f9f;
    }
  `]
})
export class HomeComponent {}

import { Component } from '@angular/core';
import { AuthService } from './services/auth.service';
import { User } from '@libs/interfaces/src/user.interface';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Stock Market';
  currentUser: User | null = null;

  stocks = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 150.25, change: 1.25 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 2800.50, change: -15.75 },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 3400.00, change: 10.00 }
  ];

  constructor(private authService: AuthService) {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  login(email: string, password: string): void {
    this.authService.login(email, password).subscribe(user => {
      this.currentUser = user;
    });
  }

  logout(): void {
    this.authService.logout();
    this.currentUser = null;
  }
}

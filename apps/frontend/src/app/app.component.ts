import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Stock Market';

  stocks = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 150.25, change: 1.25 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 2800.50, change: -15.75 },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 3400.00, change: 10.00 }
  ];
}

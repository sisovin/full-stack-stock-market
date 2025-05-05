import { Controller, Get } from '@nestjs/common';

@Controller('stocks')
export class AppController {
  @Get()
  getStockData() {
    return [
      { symbol: 'AAPL', name: 'Apple Inc.', price: 150.25, change: 1.2 },
      { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 2800.65, change: -15.3 },
      { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 3400.12, change: 5.6 },
    ];
  }
}

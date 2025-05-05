import { Controller, Get } from '@nestjs/common';
import { MarketDataService } from './market-data.service';

@Controller('market-data')
export class AppController {
  constructor(private readonly marketDataService: MarketDataService) {}

  @Get('indices')
  getMarketIndices() {
    return this.marketDataService.getMarketIndices();
  }

  @Get('historical')
  getHistoricalData() {
    return this.marketDataService.getHistoricalData();
  }
}

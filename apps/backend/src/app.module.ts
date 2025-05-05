import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MarketDataService } from './market-data.service';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService, MarketDataService],
})
export class AppModule {}

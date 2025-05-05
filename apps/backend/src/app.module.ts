import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MarketDataService } from './market-data.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { StocksModule } from './stocks/stocks.module';

@Module({
  imports: [AuthModule, UsersModule, StocksModule],
  controllers: [AppController],
  providers: [AppService, MarketDataService],
})
export class AppModule {}

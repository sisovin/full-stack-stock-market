import { Module, CacheModule } from '@nestjs/common';
import { StocksController } from './stocks.controller';
import { StocksService } from './stocks.service';
import { WebSocketModule } from '@nestjs/websockets';

@Module({
  imports: [CacheModule.register(), WebSocketModule],
  controllers: [StocksController],
  providers: [StocksService],
})
export class StocksModule {}

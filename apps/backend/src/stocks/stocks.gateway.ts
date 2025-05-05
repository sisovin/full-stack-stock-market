import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';
import { Stock } from './interfaces/stock.interface';

@WebSocketGateway()
export class StocksGateway {
  @WebSocketServer()
  server: Server;

  broadcastPriceUpdate(stock: Stock) {
    this.server.emit('priceUpdate', stock);
  }
}

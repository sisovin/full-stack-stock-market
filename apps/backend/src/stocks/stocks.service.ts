import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CacheService } from '../cache/cache.service';
import { Stock } from './interfaces/stock.interface';
import { CreateStockDto } from './dto/create-stock.dto';
import { UpdateStockDto } from './dto/update-stock.dto';
import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@Injectable()
export class StocksService {
  private stocks: Stock[] = [];

  constructor(private readonly cacheService: CacheService) {}

  async getStocks(page: number, limit: number, search?: string): Promise<Stock[]> {
    const cachedStocks = await this.cacheService.get('stocks');
    if (cachedStocks) {
      return cachedStocks;
    }

    let filteredStocks = this.stocks;
    if (search) {
      filteredStocks = this.stocks.filter(stock =>
        stock.name.toLowerCase().includes(search.toLowerCase()) ||
        stock.symbol.toLowerCase().includes(search.toLowerCase())
      );
    }

    const paginatedStocks = filteredStocks.slice((page - 1) * limit, page * limit);
    await this.cacheService.set('stocks', paginatedStocks);
    return paginatedStocks;
  }

  async getStock(symbol: string): Promise<Stock> {
    const cachedStock = await this.cacheService.get(`stock_${symbol}`);
    if (cachedStock) {
      return cachedStock;
    }

    const stock = this.stocks.find(stock => stock.symbol === symbol);
    if (!stock) {
      throw new NotFoundException('Stock not found');
    }

    await this.cacheService.set(`stock_${symbol}`, stock);
    return stock;
  }

  async createStock(createStockDto: CreateStockDto): Promise<Stock> {
    const { symbol, name, price, change } = createStockDto;

    if (this.stocks.find(stock => stock.symbol === symbol)) {
      throw new BadRequestException('Stock with this symbol already exists');
    }

    const newStock: Stock = { symbol, name, price, change };
    this.stocks.push(newStock);
    await this.cacheService.del('stocks');
    return newStock;
  }

  async updateStock(symbol: string, updateStockDto: UpdateStockDto): Promise<Stock> {
    const stockIndex = this.stocks.findIndex(stock => stock.symbol === symbol);
    if (stockIndex === -1) {
      throw new NotFoundException('Stock not found');
    }

    const updatedStock = { ...this.stocks[stockIndex], ...updateStockDto };
    this.stocks[stockIndex] = updatedStock;
    await this.cacheService.del('stocks');
    await this.cacheService.del(`stock_${symbol}`);
    return updatedStock;
  }

  @WebSocketGateway()
  export class StocksGateway {
    @WebSocketServer()
    server: Server;

    broadcastPriceUpdate(stock: Stock) {
      this.server.emit('priceUpdate', stock);
    }
  }
}

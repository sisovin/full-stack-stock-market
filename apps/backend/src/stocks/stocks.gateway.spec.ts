import { Test, TestingModule } from '@nestjs/testing';
import { StocksGateway } from './stocks.gateway';
import { Stock } from './interfaces/stock.interface';

describe('StocksGateway', () => {
  let gateway: StocksGateway;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [StocksGateway],
    }).compile();

    gateway = module.get<StocksGateway>(StocksGateway);
  });

  it('should be defined', () => {
    expect(gateway).toBeDefined();
  });

  describe('broadcastPriceUpdate', () => {
    it('should broadcast price update', () => {
      const stock: Stock = { symbol: 'AAPL', name: 'Apple Inc.', price: 150.25, change: 1.25 };
      const emitSpy = jest.spyOn(gateway.server, 'emit');

      gateway.broadcastPriceUpdate(stock);

      expect(emitSpy).toHaveBeenCalledWith('priceUpdate', stock);
    });
  });
});

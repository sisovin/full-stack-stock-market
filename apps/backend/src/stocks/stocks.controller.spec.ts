import { Test, TestingModule } from '@nestjs/testing';
import { StocksController } from './stocks.controller';
import { StocksService } from './stocks.service';
import { CreateStockDto } from './dto/create-stock.dto';
import { UpdateStockDto } from './dto/update-stock.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

describe('StocksController', () => {
  let stocksController: StocksController;
  let stocksService: StocksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StocksController],
      providers: [
        {
          provide: StocksService,
          useValue: {
            getStocks: jest.fn(),
            getStock: jest.fn(),
            createStock: jest.fn(),
            updateStock: jest.fn(),
          },
        },
      ],
    }).compile();

    stocksController = module.get<StocksController>(StocksController);
    stocksService = module.get<StocksService>(StocksService);
  });

  describe('getStocks', () => {
    it('should call StocksService getStocks method', async () => {
      const page = 1;
      const limit = 10;
      const search = 'test';
      await stocksController.getStocks(page, limit, search);
      expect(stocksService.getStocks).toHaveBeenCalledWith(page, limit, search);
    });
  });

  describe('getStock', () => {
    it('should call StocksService getStock method', async () => {
      const symbol = 'AAPL';
      await stocksController.getStock(symbol);
      expect(stocksService.getStock).toHaveBeenCalledWith(symbol);
    });
  });

  describe('createStock', () => {
    it('should call StocksService createStock method', async () => {
      const createStockDto: CreateStockDto = { symbol: 'AAPL', name: 'Apple Inc.', price: 150.25, change: 1.25 };
      await stocksController.createStock(createStockDto);
      expect(stocksService.createStock).toHaveBeenCalledWith(createStockDto);
    });
  });

  describe('updateStock', () => {
    it('should call StocksService updateStock method', async () => {
      const symbol = 'AAPL';
      const updateStockDto: UpdateStockDto = { price: 155.00, change: 2.00 };
      await stocksController.updateStock(symbol, updateStockDto);
      expect(stocksService.updateStock).toHaveBeenCalledWith(symbol, updateStockDto);
    });
  });
});

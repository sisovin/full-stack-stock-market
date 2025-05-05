import { Test, TestingModule } from '@nestjs/testing';
import { StocksService } from './stocks.service';
import { CacheService } from '../cache/cache.service';
import { CreateStockDto } from './dto/create-stock.dto';
import { UpdateStockDto } from './dto/update-stock.dto';
import { Stock } from './interfaces/stock.interface';
import { NotFoundException, BadRequestException } from '@nestjs/common';

describe('StocksService', () => {
  let service: StocksService;
  let cacheService: CacheService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        StocksService,
        {
          provide: CacheService,
          useValue: {
            get: jest.fn(),
            set: jest.fn(),
            del: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<StocksService>(StocksService);
    cacheService = module.get<CacheService>(CacheService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getStocks', () => {
    it('should return an array of stocks', async () => {
      const stocks: Stock[] = [
        { symbol: 'AAPL', name: 'Apple Inc.', price: 150.25, change: 1.25 },
        { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 2800.50, change: -15.75 },
      ];

      jest.spyOn(cacheService, 'get').mockResolvedValue(null);
      jest.spyOn(cacheService, 'set').mockResolvedValue(undefined);

      service['stocks'] = stocks;

      const result = await service.getStocks(1, 10);

      expect(result).toEqual(stocks);
      expect(cacheService.set).toHaveBeenCalledWith('stocks', stocks);
    });

    it('should return cached stocks if available', async () => {
      const cachedStocks: Stock[] = [
        { symbol: 'AAPL', name: 'Apple Inc.', price: 150.25, change: 1.25 },
      ];

      jest.spyOn(cacheService, 'get').mockResolvedValue(cachedStocks);

      const result = await service.getStocks(1, 10);

      expect(result).toEqual(cachedStocks);
    });
  });

  describe('getStock', () => {
    it('should return a stock by symbol', async () => {
      const stock: Stock = { symbol: 'AAPL', name: 'Apple Inc.', price: 150.25, change: 1.25 };

      jest.spyOn(cacheService, 'get').mockResolvedValue(null);
      jest.spyOn(cacheService, 'set').mockResolvedValue(undefined);

      service['stocks'] = [stock];

      const result = await service.getStock('AAPL');

      expect(result).toEqual(stock);
      expect(cacheService.set).toHaveBeenCalledWith('stock_AAPL', stock);
    });

    it('should return cached stock if available', async () => {
      const cachedStock: Stock = { symbol: 'AAPL', name: 'Apple Inc.', price: 150.25, change: 1.25 };

      jest.spyOn(cacheService, 'get').mockResolvedValue(cachedStock);

      const result = await service.getStock('AAPL');

      expect(result).toEqual(cachedStock);
    });

    it('should throw NotFoundException if stock not found', async () => {
      jest.spyOn(cacheService, 'get').mockResolvedValue(null);

      await expect(service.getStock('AAPL')).rejects.toThrow(NotFoundException);
    });
  });

  describe('createStock', () => {
    it('should create a new stock', async () => {
      const createStockDto: CreateStockDto = { symbol: 'AAPL', name: 'Apple Inc.', price: 150.25, change: 1.25 };
      const stock: Stock = { symbol: 'AAPL', name: 'Apple Inc.', price: 150.25, change: 1.25 };

      jest.spyOn(cacheService, 'del').mockResolvedValue(undefined);

      const result = await service.createStock(createStockDto);

      expect(result).toEqual(stock);
      expect(cacheService.del).toHaveBeenCalledWith('stocks');
    });

    it('should throw BadRequestException if stock with symbol already exists', async () => {
      const createStockDto: CreateStockDto = { symbol: 'AAPL', name: 'Apple Inc.', price: 150.25, change: 1.25 };

      service['stocks'] = [createStockDto];

      await expect(service.createStock(createStockDto)).rejects.toThrow(BadRequestException);
    });
  });

  describe('updateStock', () => {
    it('should update a stock', async () => {
      const updateStockDto: UpdateStockDto = { price: 160.00 };
      const stock: Stock = { symbol: 'AAPL', name: 'Apple Inc.', price: 150.25, change: 1.25 };

      jest.spyOn(cacheService, 'del').mockResolvedValue(undefined);

      service['stocks'] = [stock];

      const result = await service.updateStock('AAPL', updateStockDto);

      expect(result).toEqual({ ...stock, ...updateStockDto });
      expect(cacheService.del).toHaveBeenCalledWith('stocks');
      expect(cacheService.del).toHaveBeenCalledWith('stock_AAPL');
    });

    it('should throw NotFoundException if stock not found', async () => {
      const updateStockDto: UpdateStockDto = { price: 160.00 };

      await expect(service.updateStock('AAPL', updateStockDto)).rejects.toThrow(NotFoundException);
    });
  });
});

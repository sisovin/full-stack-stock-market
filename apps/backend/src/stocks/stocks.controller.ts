import { Controller, Get, Post, Patch, Param, Body, Query, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { StocksService } from './stocks.service';
import { CreateStockDto } from './dto/create-stock.dto';
import { UpdateStockDto } from './dto/update-stock.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('stocks')
export class StocksController {
  constructor(private readonly stocksService: StocksService) {}

  @Get()
  async getStocks(@Query('page') page: number, @Query('limit') limit: number, @Query('search') search?: string) {
    return this.stocksService.getStocks(page, limit, search);
  }

  @Get(':symbol')
  async getStock(@Param('symbol') symbol: string) {
    return this.stocksService.getStock(symbol);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @UsePipes(new ValidationPipe())
  async createStock(@Body() createStockDto: CreateStockDto) {
    return this.stocksService.createStock(createStockDto);
  }

  @Patch(':symbol')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @UsePipes(new ValidationPipe())
  async updateStock(@Param('symbol') symbol: string, @Body() updateStockDto: UpdateStockDto) {
    return this.stocksService.updateStock(symbol, updateStockDto);
  }
}

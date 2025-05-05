import { IsString, IsNumber, IsOptional } from 'class-validator';

export class UpdateStockDto {
  @IsString()
  @IsOptional()
  symbol?: string;

  @IsString()
  @IsOptional()
  name?: string;

  @IsNumber()
  @IsOptional()
  price?: number;

  @IsNumber()
  @IsOptional()
  change?: number;
}

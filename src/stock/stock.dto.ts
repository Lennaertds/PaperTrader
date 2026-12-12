import { ApiProperty } from '@nestjs/swagger';
import { IsString as NsdIsString, IsNumber as NsdIsNumber } from 'nestjs-swagger-dto';
import { IsPositive, Min, IsOptional } from 'class-validator';

export class StockRequestDto {
    @NsdIsString({
        name: 'ticker', 
        maxLength: 10,
        description: 'Ticker symbool (bv. AAPL)',
        example: 'AAPL',
    })
    ticker: string;

    @NsdIsString({
        name: 'name',
        maxLength: 255,
        description: 'Volledige naam van het aandeel',
        example: 'Apple Inc'
    })
    name: string;

    @NsdIsString({
        name: 'industry',
        maxLength: 255,
        description: 'Sector/Industrie',
        example: 'Technology'
    })
    industry: string;

    @IsPositive()
    @Min(0.01)
    @NsdIsNumber({
        name: 'currentPrice',
        description: 'Huidige prijs in euro (float)',
        example: 180.50
    })
    currentPrice: number;
}

export class UpdateStockRequestDto {
    @IsOptional()
    @NsdIsString({ name: 'ticker', optional: true })
    ticker?: string;

    @IsOptional()
    @NsdIsString({ name: 'name', optional: true })
    name?: string;

    @IsOptional()
    @IsPositive()
    @NsdIsNumber({ name: 'currentPrice', optional: true })
    currentPrice?: number;
}

export class StockResponseDto {
    @ApiProperty({ example: 1 })
    stockId: number; 

    @ApiProperty({ example: 'AAPL' })
    ticker: string;

    @ApiProperty({ example: 'Apple Inc' })
    name: string;

    @ApiProperty({ example: 'Technology' })
    industry: string;

    @ApiProperty({ example: 180.50 })
    currentPrice: number;
}

export class StockListResponseDto {
    @ApiProperty({ type: () => [StockResponseDto] })
    items: StockResponseDto[];
}
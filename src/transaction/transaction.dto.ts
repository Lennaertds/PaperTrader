// src/transaction/transaction.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsPositive, IsInt, Min, IsEnum, IsNotEmpty, IsOptional } from 'class-validator';
import { StockResponseDto } from 'src/stock/stock.dto';

export enum TransactionType {
    BUY = 'BUY',
    SELL = 'SELL',
}

export class CreateTransactionRequestDto {
    @ApiProperty({ enum: TransactionType, example: TransactionType.BUY })
    @IsEnum(TransactionType)
    @IsNotEmpty()
    type: TransactionType;

    @ApiProperty({ example: 10, description: 'Aantal aandelen' })
    @IsNumber()
    @IsPositive()
    quantity: number; 

    @ApiProperty({ example: 150.75, description: 'Prijs per aandeel in euro' })
    @IsNumber()
    @IsPositive()
    priceAtExecution: number; 

    @ApiProperty({ example: 1 })
    @IsInt()
    @IsPositive()
    stockId: number;

    @ApiProperty({ example: 1 })
    @IsInt()
    @IsPositive()
    portfolioId: number;
}

export class TransactionResponseDto {
    @ApiProperty({ example: 1 })
    transactionId: number;

    @ApiProperty({ example: 'BUY' })
    type: string;

    @ApiProperty({ example: 10 })
    quantity: number;

    @ApiProperty({ example: 150.75 })
    priceAtExecution: number;

    @ApiProperty({ example: 1 })
    portfolioId: number;

    @ApiProperty({ example: 1 })
    stockId: number;

    @ApiProperty({ example: '2026-03-19T14:00:00.000Z' })
    executedAt: Date;
}

export class UpdateTransactionRequestDto {
    @ApiProperty({ example: 5, description: 'Nieuw aantal aandelen', required: false })
    @IsNumber()
    @IsPositive()
    @IsOptional()
    quantity?: number;

    @ApiProperty({ example: 160.00, description: 'Nieuwe prijs per aandeel in euro', required: false })
    @IsNumber()
    @IsPositive()
    @IsOptional()
    priceAtExecution?: number;
}

export class TransactionListResponseDto {
    @ApiProperty({ 
        type: () => [TransactionResponseDto],
        description: 'Lijst met transacties' 
    })
    items: TransactionResponseDto[];
}
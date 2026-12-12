// src/portfolio/portfolio.dto.ts

import { ApiProperty } from '@nestjs/swagger';
import { IsString as NsdIsString } from 'nestjs-swagger-dto';


export class CreatePortfolioRequestDto {
    @NsdIsString({
        name: 'name',
        maxLength: 255,
        description: 'Naam van de portefeuille',
        example: 'Mijn Crypto Avontuur'
    })
    name: string;
}

export class UpdatePortfolioRequestDto {
    @NsdIsString({
        name: 'name',
        maxLength: 255,
        optional: true,
        description: 'Nieuwe naam van de portefeuille (optioneel)',
        example: 'Mijn Gecorrigeerde Portefeuille'
    })
    name?: string;
}

export class PortfolioResponseDto {
    @ApiProperty({ example: 1 })
    portfolioId: number;

    @ApiProperty({ example: 'Mijn Portfolio' })
    name: string;

    @ApiProperty({ example: 1 })
    userId: number;

    @ApiProperty({ example: 0, description: 'Balans in centen' })
    currentBalance: number;

    @ApiProperty({ example: 1, required: false })
    botId?: number; 
}

export class PortfolioListResponseDto {
    @ApiProperty({ type: () => [PortfolioResponseDto], description: 'Lijst met portefeuilles' })
    items: PortfolioResponseDto[];
}
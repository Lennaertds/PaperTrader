// src/bot/bot.dto.ts
import { IsString, IsNotEmpty, IsOptional, IsBoolean, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBotDto {
    @ApiProperty({ example: 'AlphaBot 3000' })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({ example: 'RSI_TREND' })
    @IsString()
    @IsNotEmpty()
    strategyType: string;

    @ApiProperty({ example: 1, description: 'ID van het gekoppelde portfolio' })
    @IsInt()
    portfolioId: number;
}

export class UpdateBotDto {
    @ApiProperty({ example: 'New Bot Name', required: false })
    @IsOptional()
    @IsString()
    name?: string;

    @ApiProperty({ example: 'MEAN_REVERSION', required: false })
    @IsOptional()
    @IsString()
    strategyType?: string;

    @ApiProperty({ example: true, required: false })
    @IsOptional()
    @IsBoolean()
    isActive?: boolean;
}

export class BotResponseDto {
    @ApiProperty({ example: 1 })
    id: number;

    @ApiProperty({ example: 'AlphaBot 3000' })
    name: string;

    @ApiProperty({ example: 'RSI_TREND' })
    strategyType: string;

    @ApiProperty({ example: 'true' })
    isActive: string;
}
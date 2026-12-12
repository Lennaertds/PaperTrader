import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';
import { StockService } from './stock.service';
import { StockController } from './stock.controller';
import { StockRepository } from './stock.repository';
import { StockPriceApiService } from './stock-price-api.service';
import { DrizzleModule } from '../drizzle/drizzle.module';
import { StockGateway } from './gateways/stock.gateway';

@Module({
    imports: [DrizzleModule, HttpModule, ConfigModule],
    providers: [StockService, StockRepository, StockGateway, StockPriceApiService],
    controllers: [StockController],
    exports: [StockService, StockRepository],
})
export class StockModule { }

import { Module } from '@nestjs/common';
import { PortfolioController } from './portfolio.controller';
import { PortfolioService } from './portfolio.service';
import { PortfolioRepository } from './portfolio.repository';
import { DrizzleModule } from '../drizzle/drizzle.module';

@Module({
    imports: [DrizzleModule],
    controllers: [PortfolioController],
    providers: [PortfolioService, PortfolioRepository],
    exports: [PortfolioService],
})
export class PortfolioModule { }
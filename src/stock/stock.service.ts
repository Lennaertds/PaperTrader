// src/stock/stock.service.ts
import { ConflictException, Injectable, Logger, NotFoundException, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { StockRequestDto, StockResponseDto, StockListResponseDto, UpdateStockRequestDto } from './stock.dto';
import { StockGateway } from './gateways/stock.gateway';
import { StockRepository } from './stock.repository';
import { StockPriceApiService } from './stock-price-api.service';

@Injectable()
export class StockService implements OnModuleInit, OnModuleDestroy {
    private readonly logger = new Logger(StockService.name);
    private tickerInterval: NodeJS.Timeout;
    private syncInterval: NodeJS.Timeout;

    constructor(
        private readonly stockRepository: StockRepository,
        private readonly stockGateway: StockGateway,
        private readonly stockPriceApiService: StockPriceApiService,
    ) { }

    onModuleInit() {
        this.startPriceTicker();
        this.startExternalPriceSync();
    }

    onModuleDestroy() {
        clearInterval(this.tickerInterval);
        clearInterval(this.syncInterval);
    }

    private toResponseDto(item: { stockId: number; ticker: string; name: string; industry?: string | null; currentPrice: number }): StockResponseDto {
        return {
            stockId: item.stockId,
            ticker: item.ticker,
            name: item.name,
            industry: item.industry ?? null,
            currentPrice: Number(item.currentPrice) / 100,
        };
    }

    private startExternalPriceSync() {
        this.syncInterval = setInterval(async () => {
            const allStocks = await this.stockRepository.findAll();

            for (const stock of allStocks) {
                const realPrice = await this.stockPriceApiService.fetchPrice(stock.ticker);
                if (realPrice !== null) {
                    const priceInCents = Math.round(realPrice * 100);
                    await this.stockRepository.updatePrice(stock.stockId, priceInCents);
                    this.logger.log(`Synced ${stock.ticker}: €${realPrice}`);
                }
            }
        }, 60_000); // elke 60 seconden
    }

    private startPriceTicker() {
        this.tickerInterval = setInterval(async () => {
            const allStocks = await this.getAll();

            const updates = allStocks.items.map(stock => ({
                ticker: stock.ticker,
                newPrice: parseFloat((stock.currentPrice * (1 + (Math.random() * 0.01 - 0.005))).toFixed(2)),
                timestamp: new Date().toISOString(),
            }));

            this.stockGateway.sendStockUpdate(updates);
        }, 2000); // om de 2 seconden
    }

    async getAll(): Promise<StockListResponseDto> {
        const results = await this.stockRepository.findAll();
        return { items: results.map(item => this.toResponseDto(item)) };
    }

    async getById(id: number): Promise<StockResponseDto> {
        const item = await this.stockRepository.findById(id);
        if (!item) throw new NotFoundException(`Stock with ID ${id} not found.`);
        return this.toResponseDto(item);
    }

    async create(dto: StockRequestDto): Promise<StockResponseDto> {
        const existing = await this.stockRepository.findByTicker(dto.ticker);
        if (existing) throw new ConflictException(`A stock with ticker ${dto.ticker} already exists`);

        const newStock = await this.stockRepository.insert({
            ticker: dto.ticker,
            name: dto.name,
            industry: dto.industry,
            currentPrice: Math.round(dto.currentPrice * 100),
        });

        return this.toResponseDto(newStock);
    }

    async update(id: number, dto: UpdateStockRequestDto): Promise<StockResponseDto> {
        const updateData: Partial<{ ticker: string; name: string; currentPrice: number; industry: string }> = {};
        if (dto.ticker !== undefined) updateData.ticker = dto.ticker;
        if (dto.name !== undefined) updateData.name = dto.name;
        if (dto.currentPrice !== undefined) updateData.currentPrice = Math.round(dto.currentPrice * 100);

        const updated = await this.stockRepository.update(id, updateData);
        if (!updated) throw new NotFoundException(`Stock with ID ${id} not found.`);
        return this.toResponseDto(updated);
    }

    async deleteById(id: number): Promise<void> {
        const deleted = await this.stockRepository.delete(id);
        if (!deleted) throw new NotFoundException(`Stock with ID ${id} not found.`);
    }
}

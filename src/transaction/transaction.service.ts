// src/transaction/transaction.service.ts
import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { CreateTransactionRequestDto, UpdateTransactionRequestDto, TransactionListResponseDto, TransactionResponseDto } from './transaction.dto';
import { PortfolioService } from '../portfolio/portfolio.service';
import { StockService } from '../stock/stock.service';
import { TransactionRepository } from './transaction.repository';

@Injectable()
export class TransactionService {
    constructor(
        private readonly transactionRepository: TransactionRepository,
        private readonly portfolioService: PortfolioService,
        private readonly stockService: StockService,
    ) { }

    private mapToResponseDto(item: any): TransactionResponseDto {
        return {
            ...item,
            priceAtExecution: Number(item.priceAtExecution) / 100,
        };
    }

    async getAll(userId?: number): Promise<TransactionListResponseDto> {
        const items = userId
            ? await this.transactionRepository.findAllByUser(userId)
            : await this.transactionRepository.findAll();
        return { items: items.map(i => this.mapToResponseDto(i)) };
    }

    async getById(id: number, requestingUserId?: number): Promise<TransactionResponseDto> {
        const item = await this.transactionRepository.findById(id);
        if (!item) throw new NotFoundException(`Transaction ${id} niet gevonden`);
        if (requestingUserId && item.portfolio?.userId !== requestingUserId) {
            throw new ForbiddenException('Geen toegang tot deze transactie');
        }
        return this.mapToResponseDto(item);
    }

    async create(dto: CreateTransactionRequestDto, requestingUserId?: number): Promise<TransactionResponseDto> {
        await this.portfolioService.getById(dto.portfolioId, requestingUserId);
        await this.stockService.getById(dto.stockId);

        const priceInCents = Math.round(dto.priceAtExecution * 100);

        const newTransaction = await this.transactionRepository.insert({
            portfolioId: dto.portfolioId,
            stockId: dto.stockId,
            type: dto.type,
            quantity: dto.quantity,
            priceAtExecution: priceInCents,
        });

        const totalCents = dto.quantity * priceInCents;
        const balanceChangeInEuro = dto.type === 'BUY'
            ? -(totalCents / 100)
            : (totalCents / 100);

        await this.portfolioService.updateBalance(dto.portfolioId, balanceChangeInEuro);
        return this.getById(newTransaction.transactionId);
    }

    async update(id: number, dto: UpdateTransactionRequestDto, requestingUserId?: number): Promise<TransactionResponseDto> {
        const old = await this.getById(id, requestingUserId);

        const oldPriceInCents = Math.round(old.priceAtExecution * 100);
        const oldEffect = old.quantity * oldPriceInCents / 100 * (old.type === 'BUY' ? -1 : 1);

        const newQuantity = dto.quantity ?? old.quantity;
        const newPriceInCents = dto.priceAtExecution != null
            ? Math.round(dto.priceAtExecution * 100)
            : oldPriceInCents;
        const newEffect = newQuantity * newPriceInCents / 100 * (old.type === 'BUY' ? -1 : 1);
        const balanceDelta = newEffect - oldEffect;

        await this.transactionRepository.update(id, {
            ...(dto.quantity != null && { quantity: dto.quantity }),
            ...(dto.priceAtExecution != null && { priceAtExecution: newPriceInCents }),
        });

        if (balanceDelta !== 0) {
            await this.portfolioService.updateBalance(old.portfolioId, balanceDelta);
        }

        return this.getById(id);
    }

    async deleteById(id: number, requestingUserId?: number): Promise<void> {
        await this.getById(id, requestingUserId);
        const deleted = await this.transactionRepository.delete(id);
        if (!deleted) throw new NotFoundException(`Transactie ${id} niet gevonden`);
    }
}

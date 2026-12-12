// src/portfolio/portfolio.service.ts
import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreatePortfolioRequestDto, UpdatePortfolioRequestDto, PortfolioResponseDto, PortfolioListResponseDto } from './portfolio.dto';
import { PortfolioRepository } from './portfolio.repository';

@Injectable()
export class PortfolioService {
    constructor(private readonly portfolioRepository: PortfolioRepository) { }

    async getById(id: number, requestingUserId?: number): Promise<PortfolioResponseDto> {
        const portfolio = await this.portfolioRepository.findById(id);
        if (!portfolio) throw new NotFoundException(`Portfolio with ID ${id} not found.`);
        if (requestingUserId && portfolio.userId !== requestingUserId) {
            throw new ForbiddenException('Geen toegang tot dit portfolio');
        }
        return portfolio as PortfolioResponseDto;
    }

    async getAll(userId?: number): Promise<PortfolioListResponseDto> {
        const items = userId
            ? await this.portfolioRepository.findAllByUser(userId)
            : await this.portfolioRepository.findAll();
        return { items: items as PortfolioResponseDto[] };
    }

    async create(dto: CreatePortfolioRequestDto, userId: number): Promise<PortfolioResponseDto> {
        const newPortfolio = await this.portfolioRepository.insert({
            userId,
            name: dto.name,
            currentBalance: 0,
        });
        return this.getById(newPortfolio.portfolioId);
    }

    async update(id: number, dto: UpdatePortfolioRequestDto, requestingUserId?: number): Promise<PortfolioResponseDto> {
        await this.getById(id, requestingUserId);
        const updated = await this.portfolioRepository.update(id, { name: dto.name });
        if (!updated) throw new NotFoundException(`Portfolio with ID ${id} not found for update.`);
        return this.getById(id);
    }

    async deleteById(id: number, requestingUserId?: number): Promise<void> {
        await this.getById(id, requestingUserId);
        const deleted = await this.portfolioRepository.delete(id);
        if (!deleted) throw new NotFoundException(`Portfolio with ID ${id} not found for deletion.`);
    }

    async updateBalance(portfolioId: number, amount: number): Promise<void> {
        const portfolio = await this.getById(portfolioId);
        const newBalance = portfolio.currentBalance + amount;
        if (newBalance < 0) throw new BadRequestException('Onvoldoende saldo');
        await this.portfolioRepository.updateBalance(portfolioId, newBalance);
    }
}

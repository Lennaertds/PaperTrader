// src/bot/bot.service.ts
import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { CreateBotDto, UpdateBotDto } from './bot.dto';
import { BotRepository } from './bot.repository';

@Injectable()
export class BotService {
    constructor(private readonly botRepository: BotRepository) { }

    async create(userId: number, dto: CreateBotDto) {
        const portfolio = await this.botRepository.findPortfolioByIdAndUser(dto.portfolioId, userId);
        if (!portfolio) throw new NotFoundException('Portfolio niet gevonden of niet van jou');

        const newBot = await this.botRepository.insert({
            userId,
            name: dto.name,
            strategyType: dto.strategyType,
            isActive: true,
        });

        await this.botRepository.linkToPortfolio(dto.portfolioId, newBot.botId);
        return newBot;
    }

    async findAllByUser(userId: number) {
        return this.botRepository.findAllByUser(userId);
    }

    async findOne(userId: number, botId: number) {
        const bot = await this.botRepository.findById(botId);
        if (!bot) throw new NotFoundException('Bot niet gevonden');
        if (bot.userId !== userId) throw new ForbiddenException('Dit is niet jouw bot');
        return bot;
    }

    async update(userId: number, botId: number, dto: UpdateBotDto) {
        await this.findOne(userId, botId);

        const updateData: Partial<{ name: string; strategyType: string; isActive: boolean }> = {};
        if (dto.name !== undefined) updateData.name = dto.name;
        if (dto.strategyType !== undefined) updateData.strategyType = dto.strategyType;
        if (dto.isActive !== undefined) updateData.isActive = dto.isActive;

        const updated = await this.botRepository.update(botId, updateData);
        if (!updated) throw new NotFoundException('Bot niet gevonden');
        return updated;
    }

    async remove(userId: number, botId: number) {
        await this.findOne(userId, botId);
        await this.botRepository.unlinkFromPortfolios(botId);
        await this.botRepository.delete(botId);
    }
}

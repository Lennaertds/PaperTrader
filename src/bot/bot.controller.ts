// src/bot/bot.controller.ts
import { Controller, Get, Post, Body, Put, Param, Delete, UseGuards, HttpStatus, HttpCode, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiResponse, ApiOperation, ApiParam } from '@nestjs/swagger';
import { BotService } from './bot.service';
import { CreateBotDto, UpdateBotDto, BotResponseDto } from './bot.dto';
import { AuthGuard } from '../auth/guards/auth.guard';
import { CurrentUser } from '../auth/decorators/currentUser.decorator';
import { Session } from '../types/auth';

@ApiTags('Bots')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('bots')
export class BotController {
  constructor(private readonly botService: BotService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Maak een nieuwe trading bot aan' })
  @ApiResponse({ status: 201, description: 'Bot succesvol aangemaakt', type: BotResponseDto })
  @ApiResponse({ status: 400, description: 'Bad Request: Ongeldige invoer' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 404, description: 'Not Found: Portfolio niet gevonden' })
  async create(@CurrentUser() user: Session, @Body() dto: CreateBotDto) {
    return this.botService.create(user.userId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Haal al jouw bots op' })
  @ApiResponse({ status: 200, description: 'Lijst van bots', type: [BotResponseDto] })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async findAll(@CurrentUser() user: Session) {
    return this.botService.findAllByUser(user.userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Haal een bot op via id' })
  @ApiParam({ name: 'id', type: Number, description: 'ID van de bot', example: 1 })
  @ApiResponse({ status: 200, description: 'De gevraagde bot', type: BotResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden: Bot is niet van jou' })
  @ApiResponse({ status: 404, description: 'Not Found: Bot niet gevonden' })
  async findOne(
    @CurrentUser() user: Session,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.botService.findOne(user.userId, id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Wijzig een bot' })
  @ApiParam({ name: 'id', type: Number, description: 'ID van de bot', example: 1 })
  @ApiResponse({ status: 200, description: 'Bot succesvol bijgewerkt', type: BotResponseDto })
  @ApiResponse({ status: 400, description: 'Bad Request: Ongeldige invoer' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden: Bot is niet van jou' })
  @ApiResponse({ status: 404, description: 'Not Found: Bot niet gevonden' })
  async update(
    @CurrentUser() user: Session,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBotDto,
  ) {
    return this.botService.update(user.userId, id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Verwijder een bot' })
  @ApiParam({ name: 'id', type: Number, description: 'ID van de bot', example: 1 })
  @ApiResponse({ status: 204, description: 'Bot succesvol verwijderd' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden: Bot is niet van jou' })
  @ApiResponse({ status: 404, description: 'Not Found: Bot niet gevonden' })
  async remove(@CurrentUser() user: Session, @Param('id', ParseIntPipe) id: number) {
    return this.botService.remove(user.userId, id);
  }
}

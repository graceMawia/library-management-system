import {
  Controller,
  Post,
  Body,
  Get,
  UseGuards,
} from '@nestjs/common';

import { BorrowRequestsService } from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';

@Controller('borrow-requests')
export class BorrowRequestsController {
  constructor(
    private readonly borrowRequestsService: BorrowRequestsService,
  ) {}

  @Post()
  create(@Body() dto: CreateBorrowRequestDto) {
    // Temporary user ID for development.
    return this.borrowRequestsService.create(1, dto);
  }

  @Get()
  findAll() {
    return this.borrowRequestsService.findAll();
  }
}
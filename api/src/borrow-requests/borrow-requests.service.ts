import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { BorrowStatus } from '@prisma/client';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: { id: dto.bookId },
    });

    if (!book) {
      throw new NotFoundException('Book not found');
    }

    if (book.availableCopies < 1) {
      throw new ConflictException('No available copies of this book');
    }

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: book.id,
        bookTitle: book.title,
        bookAuthor: book.author,
      },
    });
  }

  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        user: true,
        book: true,
      },
    });
  }

  async updateStatus(id: number, dto: UpdateBorrowRequestDto) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!request) {
      throw new NotFoundException('Borrowing request not found');
    }

    const dueDate = dto.dueDate
      ? new Date(dto.dueDate)
      : request.dueDate;

    const returnDate = dto.returnDate
      ? new Date(dto.returnDate)
      : new Date();

    let fineAmount = request.fineAmount;

    if (dto.status === BorrowStatus.RETURNED) {
      if (!dueDate) {
        throw new BadRequestException(
          'A due date is required before returning a book',
        );
      }

      fineAmount = calculateFine(dueDate, returnDate, 10);
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status: dto.status,
        ...(dto.dueDate ? { dueDate } : {}),
        ...(dto.status === BorrowStatus.RETURNED
          ? { returnDate, fineAmount }
          : {}),
      },
    });
  }
}
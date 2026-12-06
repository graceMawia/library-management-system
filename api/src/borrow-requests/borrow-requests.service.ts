import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { BorrowStatus, Prisma } from '@prisma/client';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: { id: dto.bookId },
    });

    if (!book) throw new NotFoundException('Book not found');
    if (book.availableCopies < 1) {
      throw new ConflictException('No available copies');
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
      include: { user: true, book: true },
    });
  }

  async updateStatus(id: number, dto: UpdateBorrowRequestDto) {
    return this.prisma.$transaction(async (tx) => {
      const request = await tx.borrowRequest.findUnique({
        where: { id },
      });

      if (!request) {
        throw new NotFoundException('Borrowing request not found');
      }

      if (
        request.status === BorrowStatus.BORROWED ||
        request.status === BorrowStatus.RETURNED
      ) {
        throw new ConflictException('This request has already been issued or returned');
      }

      const dueDate = dto.dueDate
        ? new Date(dto.dueDate)
        : request.dueDate;

      const returnDate = dto.returnDate
        ? new Date(dto.returnDate)
        : new Date();

      let fineAmount = request.fineAmount;

      if (dto.status === BorrowStatus.BORROWED) {
        const result = await tx.book.updateMany({
          where: { id: request.bookId, availableCopies: { gt: 0 } },
          data: { availableCopies: { decrement: 1 } },
        });

        if (result.count === 0) {
          throw new ConflictException('No available copies');
        }
      }

      if (dto.status === BorrowStatus.RETURNED) {
        if (!dueDate) {
          throw new BadRequestException('A due date is required before returning a book');
        }

        fineAmount = calculateFine(dueDate, returnDate, 10);

        await tx.book.update({
          where: { id: request.bookId },
          data: { availableCopies: { increment: 1 } },
        });
      }

      return tx.borrowRequest.update({
        where: { id },
        data: {
          status: dto.status,
          ...(dto.dueDate ? { dueDate } : {}),
          ...(dto.status === BorrowStatus.RETURNED
            ? { returnDate, fineAmount }
            : {}),
        },
      });
    });
  }
}

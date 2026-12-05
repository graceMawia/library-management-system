import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';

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
      throw new NotFoundException('No available copies of this book');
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

  async updateStatus(
    id: number,
    status: 'APPROVED' | 'BORROWED' | 'RETURNED' | 'OVERDUE' | 'CANCELLED',
    dueDate?: Date,
    returnDate?: Date,
  ) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!request) {
      throw new NotFoundException('Borrowing request not found');
    }

    let fineAmount = request.fineAmount;

    if (status === 'RETURNED' && dueDate && returnDate) {
      const { calculateFine } = await import('./fine-calculator');

      fineAmount = calculateFine(dueDate, returnDate, 10);
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status,
        dueDate,
        returnDate,
        fineAmount,
      },
    });
  }
}
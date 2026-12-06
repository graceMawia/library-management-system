import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { BookingStatus } from '@prisma/client';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBookingDto) {
    // Check whether the requested space exists.
    const space = await this.prisma.space.findUnique({
      where: { id: dto.spaceId },
    });

    if (!space) {
      throw new NotFoundException('Library space not found');
    }

    // Convert the supplied date and times into Date objects.
    const bookingDate = new Date(`${dto.date}T00:00:00.000Z`);
    const startDateTime = new Date(
      `${dto.date}T${dto.startTime}:00.000Z`,
    );
    const endDateTime = new Date(
      `${dto.date}T${dto.endTime}:00.000Z`,
    );

    // Make sure the end time is later than the start time.
    if (endDateTime <= startDateTime) {
      throw new BadRequestException(
        'End time must be later than start time',
      );
    }

    // Check whether another confirmed booking overlaps.
    const conflict = await this.prisma.booking.findFirst({
      where: {
        spaceId: dto.spaceId,
        date: bookingDate,
        status: BookingStatus.CONFIRMED,
        startTime: { lt: endDateTime },
        endTime: { gt: startDateTime },
      },
    });

    if (conflict) {
      throw new ConflictException(
        'This space is already booked during that time',
      );
    }

    // Create the booking if there is no conflict.
    return this.prisma.booking.create({
      data: {
        userId,
        spaceId: dto.spaceId,
        date: bookingDate,
        startTime: startDateTime,
        endTime: endDateTime,
      },
    });
  }
}
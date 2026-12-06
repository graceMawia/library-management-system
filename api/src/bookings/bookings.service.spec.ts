import { Test, TestingModule } from '@nestjs/testing';
import { BookingsService } from './bookings.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';

describe('BookingsService', () => {
  let service: BookingsService;

  const prisma = {
    space: { findUnique: jest.fn() },
    booking: {
      findFirst: jest.fn(),
      create: jest.fn(),
    },
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BookingsService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<BookingsService>(BookingsService);
  });

  const dto = {
    spaceId: 1,
    date: '2026-12-10',
    startTime: '09:00',
    endTime: '10:00',
  };

  it('creates a booking successfully', async () => {
    prisma.space.findUnique.mockResolvedValue({ id: 1 });
    prisma.booking.findFirst.mockResolvedValue(null);
    prisma.booking.create.mockResolvedValue({ id: 1 });

    await expect(service.create(1, dto)).resolves.toEqual({ id: 1 });
  });

  it('throws when space does not exist', async () => {
    prisma.space.findUnique.mockResolvedValue(null);

    await expect(service.create(1, dto)).rejects.toThrow(NotFoundException);
  });

  it('throws when end time is before start time', async () => {
    prisma.space.findUnique.mockResolvedValue({ id: 1 });

    await expect(
      service.create(1, { ...dto, startTime: '11:00', endTime: '10:00' }),
    ).rejects.toThrow(BadRequestException);
  });

  it('throws when booking overlaps', async () => {
    prisma.space.findUnique.mockResolvedValue({ id: 1 });
    prisma.booking.findFirst.mockResolvedValue({ id: 2 });

    await expect(service.create(1, dto)).rejects.toThrow(ConflictException);
  });
});

import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { GenresController } from './genres.controller';

@Module({
  imports: [PrismaModule],
  controllers: [GenresController],
})
export class GenresModule {}

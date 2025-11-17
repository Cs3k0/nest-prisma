import { Module } from '@nestjs/common';
import { MyusersService } from './myusers.service';
import { MyusersController } from './myusers.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [MyusersController],
  providers: [MyusersService, PrismaService],
})
export class MyusersModule {}

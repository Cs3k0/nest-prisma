import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { PrismaService } from './prisma.service';
import { MyusersModule } from './myusers/myusers.module';
import { ServersModule } from './servers/servers.module';

@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true,
  }), MyusersModule, ServersModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}

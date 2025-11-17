import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Injectable()
export class AppService {
  constructor(private readonly db: PrismaService) {}

  getHello(): string {
    return 'Hello World!';
  }

  async getStatistics() {
    const userCount = await this.db.user.count();
    const serverCount = await this.db.server.count();
    const totalMemory = await this.db.server.aggregate({
      _sum: {
        memory: true,
      },
    });
    const totalHdd = await this.db.server.aggregate({
      _sum: {
        hdd: true,
      },
    });

    return {
      users: userCount,
      servers: serverCount,
      totalMemoryGB: totalMemory._sum.memory || 0,
      totalHddGB: totalHdd._sum.hdd || 0,
    };
  }
}

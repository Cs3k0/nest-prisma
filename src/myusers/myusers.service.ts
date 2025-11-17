import { Injectable } from '@nestjs/common';
import { CreateMyuserDto } from './dto/create-myuser.dto';
import { UpdateMyuserDto } from './dto/update-myuser.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class MyusersService {
  constructor(private readonly db: PrismaService) {}

  create(createMyuserDto: CreateMyuserDto) {
    return this.db.user.create({
      data: createMyuserDto
    })
  }

  findAll() {
    return this.db.user.findMany();
  }

  findOne(id: number) {
    return this.db.user.findUnique({
      where: {
        id: id
      }
    })
  }

  update(id: number, updateMyuserDto: UpdateMyuserDto) {
    return this.db.user.update({
      where: { id },
      data: updateMyuserDto
    })
  }

  remove(id: number) {
    return this.db.user.delete({
      where: {
        id
      }
    })
  }
}

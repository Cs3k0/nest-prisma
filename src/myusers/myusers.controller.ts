import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { MyusersService } from './myusers.service';
import { CreateMyuserDto } from './dto/create-myuser.dto';
import { UpdateMyuserDto } from './dto/update-myuser.dto';

@Controller('myusers')
export class MyusersController {
  constructor(private readonly myusersService: MyusersService) {}

  @Post()
  create(@Body() createMyuserDto: CreateMyuserDto) {
    return this.myusersService.create(createMyuserDto);
  }

  @Get()
  findAll() {
    return this.myusersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.myusersService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateMyuserDto: UpdateMyuserDto) {
    return this.myusersService.update(+id, updateMyuserDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.myusersService.remove(+id);
  }
}

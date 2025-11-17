import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Patch,
  Post,
  Render,
} from '@nestjs/common';
import { AppService } from './app.service';
import { CreateMyuserDto } from './myusers/dto/create-myuser.dto';
import { UpdateMyuserDto } from './myusers/dto/update-myuser.dto';
import { CreateServerDto } from './servers/dto/create-server.dto';
import { UpdateServerDto } from './servers/dto/update-server.dto';


@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Render('index')
  getHello() {
    return { message: this.appService.getHello() };
  }

  @Get('statistics')
  getStatistics() {
    return this.appService.getStatistics();
  }
}


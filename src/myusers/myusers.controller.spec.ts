import { Test, TestingModule } from '@nestjs/testing';
import { MyusersController } from './myusers.controller';
import { MyusersService } from './myusers.service';

describe('MyusersController', () => {
  let controller: MyusersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MyusersController],
      providers: [MyusersService],
    }).compile();

    controller = module.get<MyusersController>(MyusersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

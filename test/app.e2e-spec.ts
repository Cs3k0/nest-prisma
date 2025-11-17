import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  it('/statistics (GET)', () => {
    return request(app.getHttpServer())
      .get('/statistics')
      .expect(200)
      .expect((res) => {
        expect(res.body).toHaveProperty('users');
        expect(res.body).toHaveProperty('servers');
        expect(res.body).toHaveProperty('totalMemoryGB');
        expect(res.body).toHaveProperty('totalHddGB');
        expect(typeof res.body.users).toBe('number');
        expect(typeof res.body.servers).toBe('number');
        expect(typeof res.body.totalMemoryGB).toBe('number');
        expect(typeof res.body.totalHddGB).toBe('number');
      });
  });
});

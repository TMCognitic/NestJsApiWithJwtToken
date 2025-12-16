import { Module } from '@nestjs/common';
import { AppController } from './controllers/app/app.controller';
import { AppService } from './app.service';
import { AuthController } from './controllers/auth/auth.controller';
import { DataController } from './controllers/data/data.controller';
import { Dispatcher } from './tools/cqrs/Dispatcher';

@Module({
  imports: [],
  controllers: [AppController, AuthController, DataController],
  providers: [AppService, Dispatcher],
})
export class AppModule {}

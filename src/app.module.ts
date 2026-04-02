import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TaskModule } from './task/task.module';
import { MuvieModule } from './muvie/muvie.module';

@Module({
  imports: [TaskModule, MuvieModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

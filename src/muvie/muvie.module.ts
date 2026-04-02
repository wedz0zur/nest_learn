import { Module } from '@nestjs/common';
import { MuvieService } from './muvie.service';
import { MuvieController } from './muvie.controller';

@Module({
  controllers: [MuvieController],
  providers: [MuvieService],
  exports: [MuvieService]
})
export class MuvieModule {}

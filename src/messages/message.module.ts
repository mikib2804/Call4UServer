import { Module } from '@nestjs/common';
import { MessageController } from './message.controller';
import { MassageService } from './message.service';

@Module({
  controllers: [MessageController],
  providers: [MassageService],
  exports: [MassageService],
})
export class MessageModule {}

import { Module } from '@nestjs/common';
import { EventController } from './event.controller';
import { EventsService } from './event.service';

@Module({
  controllers: [EventController],
  providers: [EventsService],
  exports: [EventsService],
})
export class EventsModule {}

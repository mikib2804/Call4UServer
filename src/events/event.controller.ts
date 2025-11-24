import {
  Controller,
  Get,
  Query,
  Param,
  Post,
  Patch,
  Body,
} from '@nestjs/common';
import { EventsService } from './event.service';
import { CreateEventDto } from './event-create.dto';

@Controller('events')
export class EventController {
  constructor(private readonly service: EventsService) {}
  @Get()
  getAll() {
    return this.service.getAll();
  }

  @Get('search')
  search(@Query('name') name: string) {
    return this.service.search(name);
  }

  @Get(':id')
  getById(@Param('id') id: string) {
    return this.service.getById(Number(id));
  }

  @Post('create')
  create(
    @Body()
    body: CreateEventDto,
  ) {
    return this.service.create(body);
  }

  @Patch('update/:id')
  update(
    @Param('id') id: string,
    @Body()
    body: Partial<CreateEventDto>,
  ) {
    return this.service.update(Number(id), body);
  }
}

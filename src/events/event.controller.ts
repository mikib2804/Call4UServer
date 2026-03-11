import {
  Controller,
  Get,
  Query,
  Param,
  Post,
  Patch,
  Body,
} from '@nestjs/common';
import { EntityT } from '../types/EntityT';
import { EventsService } from './event.service';
import { CreateEntityDto, CreateEventDto } from './event-create.dto';

@Controller('events')
export class EventController {
  constructor(private readonly service: EventsService) {}
  @Get()
  getAll() {
    return this.service.getAll();
  }
  @Get('byUser/:id')
  getAllByUserId(@Param('id') userId: number) {
    return this.service.getAllbyUserId(userId);
  }

  @Get('search')
  search(@Query('name') name: string) {
    return this.service.search(name);
  }
  @Get('getTypes')
  getAllEventsType() {
    return this.service.getAllEventsType();
  }

  @Get(':id')
  getById(@Param('id') id: string) {
    return this.service.getById(Number(id));
  }
  @Get('SubHostsById/:id')
  getSubHosts(@Param('id') id: string) {
    return this.service.getSubHosts(Number(id));
  }

  @Post('create')
  create(@Body() body: { event: CreateEventDto; entity: EntityT[] }) {
    return this.service.create(body.event, body.entity);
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

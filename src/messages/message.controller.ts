import {
  Controller,
  Get,
  Query,
  Param,
  Post,
  Patch,
  Body,
} from '@nestjs/common';
import { CreateEntityDto, CreateEventDto } from './custom_messages.dto';
import { MassageService } from './message.service';
import { where } from 'sequelize';

@Controller('messages')
export class MessageController {
  constructor(private readonly service: MassageService) {}
  @Get('GetTypes')
  getAll() {
    return this.service.getAll();
  }
  // @Get('byUser/:id')
  // getAllByUserId(@Param('id') userId: number) {
  //   return this.service.getAllbyUserId(userId);
  // }

  // @Get('search')
  // search(@Query('name') name: string) {
  //   return this.service.search(name);
  // }
  // @Get('getTypes')
  // getAllEventsType() {
  //   return this.service.getAllEventsType();
  // }

  // @Get(':id')
  // getById(@Param('id') id: string) {
  //   return this.service.getById(Number(id));
  // }

  // @Post('create')
  // create(@Body() body: { event: CreateEventDto; entity: CreateEntityDto }) {
  //   return this.service.create(body.event, body.entity);
  // }

  // @Patch('update/:id')
  // update(
  //   @Param('id') id: string,
  //   @Body()
  //   body: Partial<CreateEventDto>,
  // ) {
  //   return this.service.update(Number(id), body);
  // }
}

import {
  Controller,
  Get,
  Query,
  Param,
  Post,
  Patch,
  Body,
} from '@nestjs/common';
import { GuestsService } from './guests.service';
import { UpdateGuestDto } from './update-guest.dto';
import { CreateGuestDto } from './create-guest.dto';

@Controller('guests')
export class GuestsController {
  constructor(private readonly service: GuestsService) {}

  @Get('event/:eventId')
  getAllByEvent(@Param('eventId') eventId: string) {
    return this.service.getAllByEvent(Number(eventId));
  }
  @Get('search')
  search(@Query('name') name: string) {
    return this.service.search(name ?? '');
  }

  @Get('phone/:phone')
  findGuestByPhone(@Param('phone') phone: string) {
    return this.service.findGuestByPhone(phone);
  }

  @Get(':id')
  getGuestById(@Param('id') id: string) {
    return this.service.geGuestById(Number(id));
  }

  @Get('count/type')
  countGuestsByType(
    @Query('eventId') eventId: string,
    @Query('type') type: string,
  ) {
    return this.service.countGuestsByType(Number(eventId), Number(type));
  }
  @Get('countByEvent/:eventId')
  countByEvent(@Query('eventId') eventId: string) {
    return this.service.countByEvent(Number(eventId));
  }

  @Get('count/total/:eventId')
  countTotalGuests(@Param('eventId') eventId: string) {
    return this.service.countTotalGuests(Number(eventId));
  }

  @Post('create')
  create(@Body() dto: CreateGuestDto) {
    console.log(dto);

    return this.service.create(dto);
  }

  @Patch('create/:id')
  update(@Param('id') id: string, @Body() dto: UpdateGuestDto) {
    return this.service.update(Number(id), dto);
  }
}

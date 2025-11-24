import {
  Controller,
  Get,
  Query,
  Param,
  Post,
  Patch,
  Body,
} from '@nestjs/common';
import { UsersService } from './user.service';

@Controller('users')
export class UsersController {
  constructor(private readonly service: UsersService) {}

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

  @Post('addNewUser')
  create(
    @Body()
    body: {
      full_name: string;
      phone: string;
      email: string;
      password: string;
    },
  ) {
    console.log(body);

    return this.service.create(body);
  }

  @Patch('updateUser/:id')
  update(
    @Param('id') id: string,
    @Body()
    body: Partial<{
      full_name: string;
      phone: string;
      email: string;
      password: string;
    }>,
  ) {
    return this.service.update(Number(id), body);
  }
}

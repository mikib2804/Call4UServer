import {
  Controller,
  Get,
  Query,
  Param,
  Post,
  Patch,
  Body,
} from '@nestjs/common';
import { PermissionsService } from './permissions.service';

@Controller('permissions')
export class PermissionsController {
  constructor(private readonly service: PermissionsService) {}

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

  @Post('addPermission')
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

  @Patch(':id')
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

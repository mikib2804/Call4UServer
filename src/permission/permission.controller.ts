import { Controller, Get, Query, Param } from '@nestjs/common';
import { db } from 'src/db';

@Controller('permissions')
export class PermissionsController {
  @Get()
  getAll() {
    return db.permissions.findMany();
  }

  @Get('search')
  search(@Query('name') name: string) {
    return db.permissions.findMany({
      where: {
        full_name: { contains: name, mode: 'insensitive' },
      },
    });
  }

  @Get('userByID/:id')
  getById(@Param('id') id: string) {
    return db.permissions.findFirst({
      where: { id: Number(id) },
    });
  }
}

import { Module } from '@nestjs/common';
import { PermissionsController } from './permission.controller';

@Module({
  controllers: [PermissionsController],
})
export class PermissionModule {}

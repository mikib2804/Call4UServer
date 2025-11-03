import { Module } from '@nestjs/common';
import { PermissionModule } from './permission/permission.module';
// import { AppController } from './app.controller';
// import { AppService } from './app.service';

@Module({
  imports: [PermissionModule],
})
export class AppModule {}

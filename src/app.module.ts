import { Module } from '@nestjs/common';
import { PermissionsModule } from './permission/permission.module';
// import { AppController } from './app.controller';
// import { AppService } from './app.service';

@Module({
  imports: [PermissionsModule],
})
export class AppModule {}

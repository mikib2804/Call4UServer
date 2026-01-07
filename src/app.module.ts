import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/user.module';
import { AuthModule } from './auth/auth.module';
import { EventsModule } from './events/event.module';
import { GuestModule } from './guests/guests.module';
import { MessageModule } from './messages/message.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    UsersModule,
    AuthModule,
    EventsModule,
    GuestModule,
    MessageModule,
  ],
})
export class AppModule {}

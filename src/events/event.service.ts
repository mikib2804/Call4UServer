import { Injectable } from '@nestjs/common';
import { db } from 'src/db';
import { CreateEventDto } from './event-create.dto';

@Injectable()
export class EventsService {
  getAll() {
    return db.events.findMany({
      include: {
        Entity: true,
        EventTypes: true,
        Users: true,
        Guests: true,
        MessageProfiles: true,
      },
    });
  }

  getById(id: number) {
    return db.events.findUnique({
      where: { event_id: id },
      include: {
        Entity: true,
        EventTypes: true,
        Users: true,
        Guests: true,
        MessageProfiles: true,
      },
    });
  }

  search(fullName: string) {
    return db.events.findMany({
      where: {
        full_name_invitation: {
          contains: fullName,
          mode: 'insensitive',
        },
      },
    });
  }

  create(data: CreateEventDto) {
    return db.events.create({
      data,
    });
  }

  update(id: number, data: Partial<CreateEventDto>) {
    return db.events.update({
      where: { event_id: id },
      data,
    });
  }

  delete(id: number) {
    return db.events.delete({
      where: { event_id: id },
    });
  }
}

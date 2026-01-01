import { Injectable } from '@nestjs/common';
import { db } from 'src/db';
import * as bcrypt from 'bcrypt';
import { CreateGuestDto } from './create-guest.dto';
import { UpdateGuestDto } from './update-guest.dto';

@Injectable()
export class GuestsService {
  getAllByEvent(id: number) {
    return db.guests.findMany({
      where: { event_id: id },
      select: {
        guest_id: true,
        first_name: true,
        last_name: true,
        phone: true,
        relation: true,
        estimated_guests: true,
        actual_guests: true,
        response_status_id: true,
      },
    });
  }

  search(name: string) {
    return db.guests.findMany({
      where: {
        OR: [
          { first_name: { contains: name, mode: 'insensitive' } },
          { last_name: { contains: name, mode: 'insensitive' } },
          {
            AND: [
              {
                first_name: {
                  contains: name.split(' ')[0] ?? '',
                  mode: 'insensitive',
                },
              },
              {
                last_name: {
                  contains: name.split(' ')[1] ?? '',
                  mode: 'insensitive',
                },
              },
            ],
          },
        ],
      },
    });
  }

  findGuestByPhone(phone: string) {
    return db.employees.findFirst({
      where: {
        phone: phone,
      },
    });
  }

  geGuestById(id: number) {
    return db.guests.findFirst({
      where: { guest_id: id },
    });
  }

  async countGuestsByType(eventId: number, type: number) {
    const byType = await db.guests.count({
      where: {
        event_id: eventId,
        response_status_id: type,
      },
    });
    return byType;
  }
  async countByEvent(eventId: number) {
    const allTypes = await db.responseTypes.findMany();
    const results = await Promise.all(
      allTypes.map(async (item, _) => {
        const count = await this.countGuestsByType(eventId, item.id);
        return {
          responseTypeId: item.id,
          resName: item.typeName,
          count,
        };
      }),
    );
    const total = await this.countTotalGuests(eventId);
    return { results, total };
  }
  async countTotalGuests(eventId: number) {
    const guests = await db.guests.findMany({
      where: { event_id: eventId },
      select: {
        estimated_guests: true,
        actual_guests: true,
      },
    });
    const total = guests.reduce((sum, guest) => {
      const est = guest.estimated_guests ?? 0;
      const act = guest.actual_guests ?? 0;
      return sum + Math.min(est, act);
    }, 0);

    return total;
  }

  async create(dto: CreateGuestDto) {
    return db.guests.create({
      data: {
        event_id: Number(dto.event_id),
        relation: dto.relation,
        phone: dto.phone,
        estimated_guests: Number(dto.estimated_guests),
        actual_guests: Number(dto.actual_guests),
        custom_message: dto.custom_message,
        first_name: dto.first_name,
        last_name: dto.last_name,
        response_status_id: dto.response_status_id ?? 4,
        created_at: new Date(),
        last_updated: new Date(),
      },
    });
  }

  async update(id: number, dto: UpdateGuestDto) {
    return db.guests.update({
      where: { guest_id: id },
      data: {
        ...dto,
        last_updated: new Date(),
      },
    });
  }
}

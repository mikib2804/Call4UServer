import { Injectable } from '@nestjs/common';
import { db } from 'src/db';
import * as bcrypt from 'bcrypt';
import { CreateGuestDto } from './create-guest.dto';
import { UpdateGuestDto } from './update-guest.dto';

@Injectable()
export class GuestsService {
  getAllByEvent(id: number) {
    return db.guests.findMany({ where: { event_id: id } });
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

  countGuestsByType(eventId: number, type: number) {
    const countField =
      type === 4 || type === 3
        ? { estimated_guests: { gt: 0 } }
        : { actual_guests: { gt: 0 } };
    return db.guests.count({
      where: {
        event_id: eventId,
        response_status_id: type,
        ...countField,
      },
      select: {
        response_status_id: true,
      },
    });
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

    return results;
  }
  async countTotalGuests(eventId: number) {
    const guests = await db.guests.findMany({
      where: { event_id: eventId },
      select: {
        estimated_guests: true,
        actual_guests: true,
      },
    });
    let total = 0;
    for (const g of guests) {
      const est = g.estimated_guests ?? 0;
      const act = g.actual_guests ?? 0;
      const value = est > act ? act : est;
      total += value;
    }
    return total;
  }

  async create(dto: CreateGuestDto) {
    return db.guests.create({
      data: {
        event_id: dto.event_id,
        relation: dto.relation,
        phone: dto.phone,
        estimated_guests: dto.estimated_guests,
        actual_guests: dto.actual_guests,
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

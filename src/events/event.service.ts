import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { db } from 'src/db';
import { CreateEntityDto, CreateEventDto } from './event-create.dto';
import { EntityT } from 'src/types/EntityT';

@Injectable()
export class EventsService {
  async getAll() {
    try {
      return await db.events.findMany({
        include: {
          Entity: true,
          EventTypes: true,
          Users: true,
          Guests: true,
          MessageProfiles: true,
        },
      });
    } catch (err) {
      throw new InternalServerErrorException(err.message);
    }
  }
  async getAllbyUserId(userId: number) {
    try {
      return await db.events.findMany({
        where: {
          user_id: Number(userId),
        },
        include: {
          //   Entity: true,
          EventTypes: true,
          //   Users: true,
          //   Guests: true,
          //   MessageProfiles: true,
        },
      });
    } catch (err) {
      throw new InternalServerErrorException(err.message);
    }
  }

  async getAllEventsType() {
    try {
      const events = await db.eventTypes.findMany();
      return events.map((event) => ({
        ...event,
        first_time_name: event.first_time_name ?? '',
        second_time_name: event.second_time_name ?? '',
        priority_entity: event.priority_entity ?? '',
      }));
    } catch (err) {
      throw new InternalServerErrorException(err.message);
    }
  }

  async getById(id: number) {
    try {
      const event = await db.events.findUnique({
        where: { event_id: id },
        // include: {
        //   Entity: true,
        //   EventTypes: true,
        //   Users: true,
        //   Guests: true,
        //   MessageProfiles: true,
        // },
      });
      if (!event) throw new NotFoundException(`Event ID ${id} not found`);
      return event;
    } catch (err) {
      throw new InternalServerErrorException(err.message);
    }
  }

  async search(fullName: string) {
    try {
      return await db.events.findMany({
        where: {
          full_name_invitation: {
            contains: fullName,
            mode: 'insensitive',
          },
        },
      });
    } catch (err) {
      throw new InternalServerErrorException(err.message);
    }
  }
  // async create(data: CreateEventDto, entityInfo: EntityT) {
  //   try {
  //     console.log(data, entityInfo);

  //     // Create the main event
  //     const newEvent = await db.events.create({ data });

  //     // If no entities to create, return the event as is
  //     if (!newEvent.event_id || !newEvent.has_entities) {
  //       return newEvent;
  //     }
  //     try {
  //       // Create related Entity
  //       const createdEntity = await db.entity.create({
  //         data: {
  //           event_id: newEvent.event_id,
  //           sub_hosts_name: entityInfo.sub_hosts_name,
  //           sub_hosts_id: newEvent.event_type_id,
  //         },
  //       });
  //       // Return event with related Entity
  //       return { ...newEvent, Entity: [createdEntity] };
  //     } catch (err: any) {
  //       if (err.code === 'P2003') {
  //         throw new BadRequestException(
  //           `Foreign key failed: event_id ${newEvent.event_id} does not exist`,
  //         );
  //       }
  //       throw err;
  //     }
  //   } catch (err: any) {
  //     throw new InternalServerErrorException(err.message);
  //   }
  // }
  async create(data: CreateEventDto, entityInfo: EntityT[]) {
    try {
      console.log(data, entityInfo);
      const newEvent = await db.events.create({ data });
      if (!newEvent.event_id || !newEvent.has_entities || !entityInfo?.length) {
        return newEvent;
      }
      try {
        const createdEntities = await Promise.all(
          entityInfo.map((subHost) =>
            db.entity.create({
              data: {
                event_id: newEvent.event_id,
                sub_hosts_name: subHost.sub_hosts_name,
                sub_hosts_id: newEvent.event_type_id,
              },
            }),
          ),
        );

        return { ...newEvent, Entity: createdEntities };
      } catch (err: any) {
        if (err.code === 'P2003') {
          throw new BadRequestException(
            `Foreign key failed: event_id ${newEvent.event_id} does not exist`,
          );
        }
        throw err;
      }
    } catch (err: any) {
      throw new InternalServerErrorException(err.message);
    }
  }

  async update(id: number, data: Partial<CreateEventDto>) {
    try {
      return await db.events.update({
        where: { event_id: id },
        data,
      });
    } catch (err: any) {
      if (err.code === 'P2025') {
        throw new NotFoundException(`Event ID ${id} not found`);
      }
      throw new InternalServerErrorException(err.message);
    }
  }
  async getSubHosts(id: number) {
    try {
      const subHosts = await db.sub_hosts.findMany({
        where: { eventTypes_id: id },
      });
      console.log(subHosts);

      return subHosts;
    } catch (err: any) {
      if (err.code === 'P2025') {
        throw new NotFoundException(`Sub Hosts ID ${id} not found`);
      }
      throw new InternalServerErrorException(err.message);
    }
  }

  async delete(id: number) {
    try {
      return await db.events.delete({
        where: { event_id: id },
      });
    } catch (err: any) {
      if (err.code === 'P2025') {
        throw new NotFoundException(`Event ID ${id} not found`);
      }
      throw new InternalServerErrorException(err.message);
    }
  }
}

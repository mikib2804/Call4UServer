import { Injectable } from '@nestjs/common';
import { db } from 'src/db';
import * as bcrypt from 'bcrypt';

@Injectable()
export class GuestsService {
  getAll() {
    return db.guests.findMany();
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

  findByEmail(email: string) {
    return db.employees.findFirst({
      where: {
        email: email,
      },
    });
  }

  getById(id: number) {
    return db.employees.findFirst({
      where: { employee_id: id },
    });
  }

  async create(data: {
    full_name: string;
    phone: string;
    email: string;
    password: string;
  }) {
    const hashed = await bcrypt.hash(data.password, 10);
    return db.employees.create({
      data: {
        email: data.email,
        phone: data.phone,
        password: hashed,
        full_name: data.full_name,
      },
    });
  }

  update(
    id: number,
    data: Partial<{
      full_name: string;
      phone: string;
      password: string;
      email: string;
    }>,
  ) {
    return db.employees.update({
      where: { employee_id: id },
      data: {
        email: data.email,
        phone: data.phone,
        password: data.password,
        full_name: data.full_name,
      },
    });
  }
}

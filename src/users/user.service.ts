import { Injectable } from '@nestjs/common';
import { db } from 'src/db';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  getAll() {
    return db.users.findMany();
  }

  search(name: string) {
    return db.users.findMany({
      where: {
        full_name: { contains: name, mode: 'insensitive' },
      },
    });
  }

  findByEmail(email: string) {
    return db.users.findFirst({
      where: {
        email: email,
      },
    });
  }

  getById(id: number) {
    return db.users.findFirst({
      where: { user_id: id },
    });
  }

  async create(data: {
    full_name: string;
    phone: string;
    email: string;
    password: string;
  }) {
    const hashed = await bcrypt.hash(data.password, 10);
    return db.users.create({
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
    return db.users.update({
      where: { user_id: id },
      data: {
        email: data.email,
        phone: data.phone,
        password: data.password,
        full_name: data.full_name,
      },
    });
  }
}

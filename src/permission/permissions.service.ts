import { Injectable } from '@nestjs/common';
import { db } from 'src/db';

@Injectable()
export class PermissionsService {
  getAll() {
    return db.permissions.findMany();
  }

  search(name: string) {
    return db.permissions.findMany({
      where: {
        full_name: { contains: name, mode: 'insensitive' },
      },
    });
  }

  findByEmail(email: string) {
    return db.permissions.findMany({
      where: {
        email: email,
      },
    });
  }

  getById(id: number) {
    return db.permissions.findFirst({
      where: { id },
    });
  }

  create(data: {
    full_name: string;
    phone: string;
    email: string;
    password: string;
  }) {
    return db.permissions.create({
      data,
    });
  }

  update(id: number, data: Partial<{ full_name: string; phone: string }>) {
    return db.permissions.update({
      where: { id },
      data,
    });
  }
}

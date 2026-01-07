import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { db } from 'src/db';

@Injectable()
export class MassageService {
  async getAll() {
    try {
      return await db.invited_by_type.findMany({ where: { enable: true } });
    } catch (err) {
      throw new InternalServerErrorException(err.message);
    }
  }
}

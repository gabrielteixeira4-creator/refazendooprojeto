import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/shared/databases/prisma.database';
import { CreateTodoDto } from '../dto/create-todo.dto';

@Injectable()
export class FindAllTodoRepository {
  constructor(private readonly prisma: PrismaService) {}

  findMany(data: CreateTodoDto) {
    throw new Error("Method not implemented.");
  }

  async findAll() {
    return await this.prisma.todo.findMany();
  }
}
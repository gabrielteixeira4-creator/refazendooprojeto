import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/shared/databases/prisma.database';
import { CreateTodoDto } from '../dto/create-todo.dto';
import { UpdateTodoDto } from '../dto/update-todo.dto';

@Injectable()
export class FindTodoRepository {
  delete(id: string) {
      throw new Error("Method not implemented.");
  }
  findById(id: string) {
      throw new Error("Method not implemented.");
  }
  
  constructor(private readonly prisma: PrismaService) {}

  async execute(id: string) {
    return await this.prisma.todo.findUnique({
      where: { id }
    });
  }
}

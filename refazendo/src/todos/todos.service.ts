import { Injectable, Logger } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { CreateTodoRepository, DeleteTodoRepository, FindAllTodoRepository, FindTodoRepository, UpdateTodoRepository } from './repository';

@Injectable()
export class TodosService {

  constructor(
          private readonly createTodoRepository: CreateTodoRepository,
          private readonly deleteTodoRepository: DeleteTodoRepository,
          private readonly findTodoByIdRepository: FindTodoRepository,
          private readonly findAllTodoRepository: FindAllTodoRepository,
          private readonly updateTodoByIdRepository: UpdateTodoRepository,
      ) { }
  
  async create(data: CreateTodoDto) {
    return await this.createTodoRepository.create(data);
  
  }

  async findAll() {
    return await this.findAllTodoRepository.findAll();
  }

  async findOne(id: string) {
    return await this.findTodoByIdRepository.findById(id);
     
  }

  async update(id: string, data: UpdateTodoDto) {
    return await this.updateTodoByIdRepository.execute(id, data);
  
  }

  async remove(id: string) {
    return await this.deleteTodoRepository.execute(id);

  }
}

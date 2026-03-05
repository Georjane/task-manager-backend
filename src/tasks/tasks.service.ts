import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task, TaskStatus } from './task.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private tasksRepository: Repository<Task>,
  ) {}

  createTask(title: string, description: string, userId: number) {
    const task = this.tasksRepository.create({
      title,
      description,
      status: TaskStatus.OPEN,
      user: { id: userId } as any, // Link to the user
    });
    return this.tasksRepository.save(task);
  }

  async getUserTasks(userId: number) {
    return this.tasksRepository.find({ where: { user: { id: userId } } });
  }
}
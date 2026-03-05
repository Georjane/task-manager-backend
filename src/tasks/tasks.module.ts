import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { Task } from './task.entity'; // 1. Import your Entity

@Module({
  imports: [
    // 2. This line tells NestJS to provide the 'TaskRepository' here
    TypeOrmModule.forFeature([Task]), 
  ],
  controllers: [TasksController],
  providers: [TasksService],
  exports: [TasksService], // Export if other modules (like Analytics) need it
})
export class TasksModule {}
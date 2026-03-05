import { Controller, Get, Post, UseGuards, Request, Body } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import { TasksService } from './tasks.service';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('tasks')
@ApiBearerAuth() // Tells Swagger this controller needs a JWT
@UseGuards(AuthGuard) // 🛡️ This locks all routes in this controller
@Controller('tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Get()
  findAll(@Request() req) {
    // Because of the Guard, req.user is now available!
    return this.tasksService.getUserTasks(req.user.sub);
  }

  @Post()
  create(@Request() req, @Body() body: any) {
    return this.tasksService.createTask(body.title, body.description, req.user.sub);
  }
}
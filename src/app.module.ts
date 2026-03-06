import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/user.entity';
import { Task } from './tasks/task.entity';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { TasksModule } from './tasks/tasks.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'password', // Matches your docker-compose.yml
      database: 'task_db',
      entities: [User, Task], // Tell TypeORM which tables to create
      synchronize: true, // Auto-creates tables (Perfect for your 2-day demo)
    }),
    UsersModule,
    AuthModule,
    TasksModule,
  ],
})
export class AppModule {}
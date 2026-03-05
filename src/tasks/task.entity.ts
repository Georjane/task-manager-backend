import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  CreateDateColumn, 
  ManyToOne, 
  UpdateDateColumn 
} from 'typeorm';
import { User } from '../users/user.entity'; // Import the User entity

// Enums make your code "type-safe" and prevent random strings in the DB
export enum TaskStatus {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE',
}

@Entity() // This decorator tells TypeORM to create a table named 'task'
export class Task {
  @PrimaryGeneratedColumn('uuid') // UUIDs are more secure than simple IDs (1, 2, 3)
  id: string;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    type: 'enum',
    enum: TaskStatus,
    default: TaskStatus.OPEN,
  })
  status: TaskStatus;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // RELATIONSHIP: Many tasks belong to one user
  // We use 'eager: false' because we don't always want to load the user data
  @ManyToOne(() => User, (user) => user.tasks, { eager: false })
  user: User;

  // This column stores the ID of the user owner without loading the whole object
  @Column()
  userId: number;
}
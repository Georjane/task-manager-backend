import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  // 1. The Sign In Method (Login)
  async signIn(email: string, pass: string) {
    const user = await this.usersService.findOneByEmail(email);
    
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    
    const isMatch = await bcrypt.compare(pass, user.password);
    
    if (!isMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }
    
    const payload = { sub: user.id, email: user.email };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  // 2. The NEW Sign Up Method (Registration)
  async signUp(email: string, pass: string) {
    // Check if user already exists
    const existingUser = await this.usersService.findOneByEmail(email);
    if (existingUser) {
      throw new BadRequestException('User already exists');
    }

    // Hash the password - 10 is the "salt rounds"
    const hashedPassword = await bcrypt.hash(pass, 10);

    // Save the user with the HASHED password
    const user = await this.usersService.create({
      email,
      password: hashedPassword,
    });

    // Optionally return the user (without the password)
    const { password, ...result } = user;
    return result;
  }
}
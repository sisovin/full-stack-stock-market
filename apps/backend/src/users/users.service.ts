import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as argon2 from 'argon2';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const { email, password, name } = createUserDto;

    // Data validation
    if (!email || !password || !name) {
      throw new BadRequestException('Missing required fields');
    }

    // Password hashing
    const hashedPassword = await argon2.hash(password);

    const user = this.userRepository.create({
      email,
      password: hashedPassword,
      name,
      role: 'user', // Default role
    });

    try {
      return await this.userRepository.save(user);
    } catch (error) {
      throw new BadRequestException('Error creating user');
    }
  }

  async findAll(page: number, limit: number, search?: string): Promise<User[]> {
    const query = this.userRepository.createQueryBuilder('user');

    // Role-based access control
    query.andWhere('user.role != :role', { role: 'admin' });

    // Pagination
    query.skip((page - 1) * limit).take(limit);

    // Search/filter capabilities
    if (search) {
      query.andWhere('user.email LIKE :search OR user.name LIKE :search', { search: `%${search}%` });
    }

    try {
      return await query.getMany();
    } catch (error) {
      throw new BadRequestException('Error fetching users');
    }
  }

  async findOne(id: string): Promise<User> {
    const user = await this.userRepository.findOne(id);

    // Role-based access control
    if (user.role === 'admin') {
      throw new ForbiddenException('Access to admin user is forbidden');
    }

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const { email, password, name } = updateUserDto;

    // Data validation
    if (!email && !password && !name) {
      throw new BadRequestException('No fields to update');
    }

    if (email) {
      user.email = email;
    }

    if (password) {
      // Password hashing
      user.password = await argon2.hash(password);
    }

    if (name) {
      user.name = name;
    }

    try {
      return await this.userRepository.save(user);
    } catch (error) {
      throw new BadRequestException('Error updating user');
    }
  }

  async remove(id: string): Promise<void> {
    const user = await this.findOne(id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    try {
      await this.userRepository.remove(user);
    } catch (error) {
      throw new BadRequestException('Error removing user');
    }
  }

  async findById(id: number): Promise<User> {
    const user = await this.userRepository.findOne(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }
}

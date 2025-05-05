import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { Repository } from 'typeorm';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as argon2 from 'argon2';

describe('UsersService', () => {
  let service: UsersService;
  let repository: Repository<User>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    repository = module.get<Repository<User>>(getRepositoryToken(User));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new user', async () => {
      const createUserDto: CreateUserDto = { email: 'test@example.com', password: 'password', name: 'Test User' };
      const hashedPassword = await argon2.hash(createUserDto.password);
      const user: User = { id: 1, email: createUserDto.email, password: hashedPassword, name: createUserDto.name, role: 'user' };

      jest.spyOn(repository, 'create').mockReturnValue(user);
      jest.spyOn(repository, 'save').mockResolvedValue(user);

      const result = await service.create(createUserDto);

      expect(result).toEqual(user);
      expect(repository.create).toHaveBeenCalledWith({
        email: createUserDto.email,
        password: hashedPassword,
        name: createUserDto.name,
        role: 'user',
      });
      expect(repository.save).toHaveBeenCalledWith(user);
    });
  });

  describe('findAll', () => {
    it('should return an array of users', async () => {
      const users: User[] = [
        { id: 1, email: 'test1@example.com', password: 'password1', name: 'Test User 1', role: 'user' },
        { id: 2, email: 'test2@example.com', password: 'password2', name: 'Test User 2', role: 'user' },
      ];

      jest.spyOn(repository, 'createQueryBuilder').mockReturnValue({
        andWhere: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        take: jest.fn().mockReturnThis(),
        getMany: jest.fn().mockResolvedValue(users),
      } as any);

      const result = await service.findAll(1, 10);

      expect(result).toEqual(users);
    });
  });

  describe('findOne', () => {
    it('should return a user', async () => {
      const user: User = { id: 1, email: 'test@example.com', password: 'password', name: 'Test User', role: 'user' };

      jest.spyOn(repository, 'findOne').mockResolvedValue(user);

      const result = await service.findOne('1');

      expect(result).toEqual(user);
    });

    it('should throw NotFoundException if user not found', async () => {
      jest.spyOn(repository, 'findOne').mockResolvedValue(null);

      await expect(service.findOne('1')).rejects.toThrow('User not found');
    });
  });

  describe('update', () => {
    it('should update a user', async () => {
      const updateUserDto: UpdateUserDto = { email: 'updated@example.com', name: 'Updated User' };
      const user: User = { id: 1, email: 'test@example.com', password: 'password', name: 'Test User', role: 'user' };

      jest.spyOn(service, 'findOne').mockResolvedValue(user);
      jest.spyOn(repository, 'save').mockResolvedValue({ ...user, ...updateUserDto });

      const result = await service.update('1', updateUserDto);

      expect(result).toEqual({ ...user, ...updateUserDto });
      expect(repository.save).toHaveBeenCalledWith({ ...user, ...updateUserDto });
    });

    it('should throw NotFoundException if user not found', async () => {
      jest.spyOn(service, 'findOne').mockResolvedValue(null);

      await expect(service.update('1', {})).rejects.toThrow('User not found');
    });
  });

  describe('remove', () => {
    it('should remove a user', async () => {
      const user: User = { id: 1, email: 'test@example.com', password: 'password', name: 'Test User', role: 'user' };

      jest.spyOn(service, 'findOne').mockResolvedValue(user);
      jest.spyOn(repository, 'remove').mockResolvedValue(user);

      await service.remove('1');

      expect(repository.remove).toHaveBeenCalledWith(user);
    });

    it('should throw NotFoundException if user not found', async () => {
      jest.spyOn(service, 'findOne').mockResolvedValue(null);

      await expect(service.remove('1')).rejects.toThrow('User not found');
    });
  });
});

import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { CreateUserDto, UpdateUserDto } from './dto';

describe('UsersController', () => {
  let usersController: UsersController;
  let usersService: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        {
          provide: UsersService,
          useValue: {
            create: jest.fn(),
            findAll: jest.fn(),
            findOne: jest.fn(),
            update: jest.fn(),
            remove: jest.fn(),
          },
        },
      ],
    }).compile();

    usersController = module.get<UsersController>(UsersController);
    usersService = module.get<UsersService>(UsersService);
  });

  describe('create', () => {
    it('should call UsersService create method', async () => {
      const createUserDto: CreateUserDto = { email: 'test@example.com', password: 'password', name: 'Test User' };
      await usersController.create(createUserDto);
      expect(usersService.create).toHaveBeenCalledWith(createUserDto);
    });
  });

  describe('findAll', () => {
    it('should call UsersService findAll method', async () => {
      const page = 1;
      const limit = 10;
      const search = 'test';
      await usersController.findAll(page, limit, search);
      expect(usersService.findAll).toHaveBeenCalledWith(page, limit, search);
    });
  });

  describe('findOne', () => {
    it('should call UsersService findOne method', async () => {
      const id = '1';
      await usersController.findOne(id);
      expect(usersService.findOne).toHaveBeenCalledWith(id);
    });
  });

  describe('update', () => {
    it('should call UsersService update method', async () => {
      const id = '1';
      const updateUserDto: UpdateUserDto = { email: 'updated@example.com', name: 'Updated User' };
      await usersController.update(id, updateUserDto);
      expect(usersService.update).toHaveBeenCalledWith(id, updateUserDto);
    });
  });

  describe('remove', () => {
    it('should call UsersService remove method', async () => {
      const id = '1';
      await usersController.remove(id);
      expect(usersService.remove).toHaveBeenCalledWith(id);
    });
  });
});

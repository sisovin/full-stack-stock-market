import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { RateLimiterGuard } from './rate-limiter.guard';
import { JwtAuthGuard } from './jwt-auth.guard';
import { CreateUserDto, LoginUserDto } from './dto';
import { CurrentUser } from './current-user.decorator';
import { User } from '../users/user.entity';

describe('AuthController', () => {
  let authController: AuthController;
  let authService: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: {
            login: jest.fn(),
            register: jest.fn(),
            me: jest.fn(),
            refresh: jest.fn(),
            logout: jest.fn(),
          },
        },
      ],
    }).compile();

    authController = module.get<AuthController>(AuthController);
    authService = module.get<AuthService>(AuthService);
  });

  describe('login', () => {
    it('should call AuthService login method', async () => {
      const loginUserDto: LoginUserDto = { email: 'test@example.com', password: 'password' };
      await authController.login(loginUserDto);
      expect(authService.login).toHaveBeenCalledWith(loginUserDto);
    });
  });

  describe('register', () => {
    it('should call AuthService register method', async () => {
      const createUserDto: CreateUserDto = { email: 'test@example.com', password: 'password', name: 'Test User' };
      await authController.register(createUserDto);
      expect(authService.register).toHaveBeenCalledWith(createUserDto);
    });
  });

  describe('me', () => {
    it('should call AuthService me method', async () => {
      const user: User = { id: 1, email: 'test@example.com', name: 'Test User', password: 'password', role: 'user' };
      await authController.me(user);
      expect(authService.me).toHaveBeenCalledWith(user);
    });
  });

  describe('refresh', () => {
    it('should call AuthService refresh method', async () => {
      const refreshToken = 'some-refresh-token';
      await authController.refresh({ refreshToken });
      expect(authService.refresh).toHaveBeenCalledWith(refreshToken);
    });
  });

  describe('logout', () => {
    it('should call AuthService logout method', async () => {
      const refreshToken = 'some-refresh-token';
      await authController.logout({ refreshToken });
      expect(authService.logout).toHaveBeenCalledWith(refreshToken);
    });
  });
});

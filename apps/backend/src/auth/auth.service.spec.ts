import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UsersService } from './users.service';
import { JwtService } from '@nestjs/jwt';
import { CreateUserDto, LoginUserDto } from './dto';
import { User } from './user.entity';

describe('AuthService', () => {
  let service: AuthService;
  let usersService: UsersService;
  let jwtService: JwtService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: UsersService,
          useValue: {
            validateUser: jest.fn(),
            create: jest.fn(),
            validateRefreshToken: jest.fn(),
            invalidateRefreshToken: jest.fn(),
          },
        },
        {
          provide: JwtService,
          useValue: {
            sign: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    usersService = module.get<UsersService>(UsersService);
    jwtService = module.get<JwtService>(JwtService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('login', () => {
    it('should return an access token', async () => {
      const loginUserDto: LoginUserDto = { email: 'test@example.com', password: 'password' };
      const user: User = { id: '1', email: 'test@example.com', name: 'Test User' };
      const accessToken = 'access_token';

      jest.spyOn(usersService, 'validateUser').mockResolvedValue(user);
      jest.spyOn(jwtService, 'sign').mockReturnValue(accessToken);

      const result = await service.login(loginUserDto);

      expect(result).toEqual({ accessToken });
      expect(usersService.validateUser).toHaveBeenCalledWith(loginUserDto);
      expect(jwtService.sign).toHaveBeenCalledWith({ username: user.username, sub: user.id });
    });
  });

  describe('register', () => {
    it('should create a new user', async () => {
      const createUserDto: CreateUserDto = { email: 'test@example.com', password: 'password', name: 'Test User' };
      const user: User = { id: '1', email: 'test@example.com', name: 'Test User' };

      jest.spyOn(usersService, 'create').mockResolvedValue(user);

      const result = await service.register(createUserDto);

      expect(result).toEqual(user);
      expect(usersService.create).toHaveBeenCalledWith(createUserDto);
    });
  });

  describe('me', () => {
    it('should return the current user', async () => {
      const user: User = { id: '1', email: 'test@example.com', name: 'Test User' };

      const result = await service.me(user);

      expect(result).toEqual(user);
    });
  });

  describe('refresh', () => {
    it('should return a new access token', async () => {
      const refreshToken = 'refresh_token';
      const user: User = { id: '1', email: 'test@example.com', name: 'Test User' };
      const accessToken = 'new_access_token';

      jest.spyOn(usersService, 'validateRefreshToken').mockResolvedValue(user);
      jest.spyOn(jwtService, 'sign').mockReturnValue(accessToken);

      const result = await service.refresh(refreshToken);

      expect(result).toEqual({ accessToken });
      expect(usersService.validateRefreshToken).toHaveBeenCalledWith(refreshToken);
      expect(jwtService.sign).toHaveBeenCalledWith({ username: user.username, sub: user.id });
    });
  });

  describe('logout', () => {
    it('should invalidate the refresh token', async () => {
      const refreshToken = 'refresh_token';

      jest.spyOn(usersService, 'invalidateRefreshToken').mockResolvedValue(undefined);

      await service.logout(refreshToken);

      expect(usersService.invalidateRefreshToken).toHaveBeenCalledWith(refreshToken);
    });
  });
});

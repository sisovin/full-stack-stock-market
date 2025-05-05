import { Test, TestingModule } from '@nestjs/testing';
import { JwtStrategy } from './jwt.strategy';
import { AuthService } from './auth.service';
import { UnauthorizedException } from '@nestjs/common';

describe('JwtStrategy', () => {
  let jwtStrategy: JwtStrategy;
  let authService: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        JwtStrategy,
        {
          provide: AuthService,
          useValue: {
            validateUserByJwt: jest.fn(),
          },
        },
      ],
    }).compile();

    jwtStrategy = module.get<JwtStrategy>(JwtStrategy);
    authService = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(jwtStrategy).toBeDefined();
  });

  describe('validate', () => {
    it('should return a user if validation is successful', async () => {
      const payload = { username: 'testuser', sub: '1' };
      const user = { id: '1', username: 'testuser' };

      jest.spyOn(authService, 'validateUserByJwt').mockResolvedValue(user);

      const result = await jwtStrategy.validate(payload);

      expect(result).toEqual(user);
      expect(authService.validateUserByJwt).toHaveBeenCalledWith(payload);
    });

    it('should throw an UnauthorizedException if validation fails', async () => {
      const payload = { username: 'testuser', sub: '1' };

      jest.spyOn(authService, 'validateUserByJwt').mockResolvedValue(null);

      await expect(jwtStrategy.validate(payload)).rejects.toThrow(UnauthorizedException);
      expect(authService.validateUserByJwt).toHaveBeenCalledWith(payload);
    });
  });
});

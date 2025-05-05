import { RateLimiterGuard } from './rate-limiter.guard';
import { ExecutionContext, HttpException, HttpStatus } from '@nestjs/common';
import { RateLimiterMemory } from 'rate-limiter-flexible';

describe('RateLimiterGuard', () => {
  let rateLimiterGuard: RateLimiterGuard;
  let context: ExecutionContext;

  beforeEach(() => {
    rateLimiterGuard = new RateLimiterGuard();
    context = {
      switchToHttp: jest.fn().mockReturnThis(),
      getRequest: jest.fn().mockReturnValue({ ip: '127.0.0.1' }),
    } as unknown as ExecutionContext;
  });

  it('should be defined', () => {
    expect(rateLimiterGuard).toBeDefined();
  });

  it('should allow request if rate limit is not exceeded', async () => {
    jest.spyOn(rateLimiterGuard['rateLimiter'], 'consume').mockResolvedValueOnce({ remainingPoints: 4 });

    const result = await rateLimiterGuard.canActivate(context);
    expect(result).toBe(true);
  });

  it('should throw HttpException if rate limit is exceeded', async () => {
    jest.spyOn(rateLimiterGuard['rateLimiter'], 'consume').mockRejectedValueOnce(new Error('Rate limit exceeded'));

    await expect(rateLimiterGuard.canActivate(context)).rejects.toThrow(HttpException);
    await expect(rateLimiterGuard.canActivate(context)).rejects.toThrow('Too many requests');
  });
});

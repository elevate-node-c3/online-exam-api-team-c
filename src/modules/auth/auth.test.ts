process.env.MONGO_URI = 'mongodb://localhost:27017/test';
process.env.JWT_SECRET = 'test_secret';
process.env.PORT = '3000';
process.env.OTP_EXPIRES_IN_MINUTES = '5';
process.env.RESET_TOKEN_EXPIRES_IN_MINUTES = '5';

// تعريف الـ Mocks مباشرة داخل الـ factory لمنع مشاكل الـ Hoisting
const mockRepositoryInstance = {
  findOne: jest.fn(),
  create: jest.fn(),
  findOneAndUpdate: jest.fn(),
};

jest.mock('../../DB/repos/user.repo', () => {
  return {
    userRepository: jest.fn().mockImplementation(() => mockRepositoryInstance),
  };
});

jest.mock('../../utils/otp', () => ({
  generateOTP: jest.fn().mockReturnValue('123456'),
  hashOTP: jest.fn().mockReturnValue('hashed_otp'),
  generateSecureToken: jest.fn().mockReturnValue('secure_token'),
  hashToken: jest.fn().mockReturnValue('hashed_token'),
}));

jest.mock('bcrypt', () => ({
  default: {
    hash: jest.fn().mockResolvedValue('hashed_password'),
    compare: jest.fn().mockResolvedValue(true),
  },
  hash: jest.fn().mockResolvedValue('hashed_password'),
  compare: jest.fn().mockResolvedValue(true),
}));

jest.mock('../../utils/jwt', () => ({
  signAccessToken: jest.fn().mockReturnValue('mock_token'),
}));

jest.mock('../../utils/mailer', () => ({
  sendOTPEmail: jest.fn().mockResolvedValue(true),
}));

import * as authService from './auth.service';

describe('Auth Service Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('registerUser', () => {
    it('should throw conflict error if email already exists', async () => {
      mockRepositoryInstance.findOne.mockResolvedValue({ email: 'test@test.com' });

      await expect(
        authService.registerUser({
          firstName: 'Mustafa',
          lastName: 'Sadek',
          email: 'test@test.com',
          password: 'Password123!',
        })
      ).rejects.toThrow();
    });

    it('should successfully register a new user and return token', async () => {
      mockRepositoryInstance.findOne.mockResolvedValue(null);
      mockRepositoryInstance.create.mockResolvedValue({
        _id: '123',
        firstName: 'Mustafa',
        lastName: 'Sadek',
        email: 'mustafa@test.com',
        role: 'USER',
      });

      const result = await authService.registerUser({
        firstName: 'Mustafa',
        lastName: 'Sadek',
        email: 'mustafa@test.com',
        password: 'Password123!',
      });

      expect(result).toHaveProperty('token', 'mock_token');
      expect(result.user).toHaveProperty('email', 'mustafa@test.com');
    });
  });

  describe('loginUser', () => {
    it('should throw unauthorized error if email not found', async () => {
      mockRepositoryInstance.findOne.mockResolvedValue(null);

      await expect(
        authService.loginUser({
          email: 'wrong@test.com',
          password: 'Password123!',
        })
      ).rejects.toThrow();
    });

    it('should successfully login user and return token', async () => {
      mockRepositoryInstance.findOne.mockResolvedValue({
        _id: '123',
        firstName: 'Mustafa',
        lastName: 'Sadek',
        email: 'mustafa@test.com',
        password: 'hashed_password',
        role: 'USER',
      });

      const result = await authService.loginUser({
        email: 'mustafa@test.com',
        password: 'Password123!',
      });

      expect(result).toHaveProperty('token', 'mock_token');
      expect(result.user).toHaveProperty('email', 'mustafa@test.com');
    });
  });
});
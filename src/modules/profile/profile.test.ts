import { ProfileService } from './profile.services';
import { userRepository } from 'DB/repos/user.repo';

// تعريف الميثود الوهمية مباشرة
const mockFindById = jest.fn();

jest.mock('DB/repos/user.repo', () => {
  return {
    userRepository: jest.fn().mockImplementation(() => {
      return {
        findById: mockFindById,
      };
    }),
  };
});

describe('ProfileService', () => {
  let profileService: ProfileService;

  beforeEach(() => {
    jest.clearAllMocks();
    mockFindById.mockReset();
    profileService = new ProfileService();
  });

  describe('getProfile', () => {
    it('should throw unauthorized error if tokenData is missing', async () => {
      await expect(profileService.getProfile(null)).rejects.toThrow();
    });

    it('should throw bad request error if userId is missing in tokenData', async () => {
      await expect(profileService.getProfile({})).rejects.toThrow();
    });

    it('should throw not found error if user does not exist in db', async () => {
      mockFindById.mockResolvedValue(null);

      await expect(profileService.getProfile({ userId: '123' })).rejects.toThrow();
    });

    it('should return user profile data when valid token and user exist', async () => {
      const mockUser = {
        _id: '123',
        firstName: 'Mustafa',
        lastName: 'Sadek',
        email: 'mustafa@test.com',
        profilePictureUrl: 'url',
        role: 'USER',
        isVerified: true,
        numOfCorrectAnswers: 10,
        fastestQuizTime: 15,
        passedQuizzesCount: 5,
      };

      mockFindById.mockResolvedValue(mockUser);

      const result = await profileService.getProfile({ userId: '123' });

      expect(result).toEqual({
        id: mockUser._id,
        firstName: mockUser.firstName,
        lastName: mockUser.lastName,
        email: mockUser.email,
        profilePictureUrl: mockUser.profilePictureUrl,
        role: mockUser.role,
        isVerified: mockUser.isVerified,
        numOfCorrectAnswers: mockUser.numOfCorrectAnswers,
        fastestQuizTime: mockUser.fastestQuizTime,
        passedQuizzesCount: mockUser.passedQuizzesCount,
      });
    });
  });
});
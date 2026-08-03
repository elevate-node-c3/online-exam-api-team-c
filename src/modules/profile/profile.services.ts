import { userRepository } from "DB/repos/user.repo";
import { ApiError } from "../../utils/errors/ApiError";

export class ProfileService {
  async getProfile(tokenData: any) {
    if (!tokenData) {
      throw ApiError.unauthorized();
    }

    const userId =
      tokenData.userId || tokenData.id || tokenData._id;

    if (!userId) {
      throw ApiError.badRequest("Invalid token payload: missing user id");
    }

    const repo = new userRepository();

    const user = await repo.findById({
      id: userId,
      projection: {
        password: 0,
        emailOtp: 0,
        passwordOtp: 0,
      },
    });

    if (!user) {
      throw ApiError.notFound("User not found");
    }

    return {
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      profilePictureUrl: user.profilePictureUrl,
      role: user.role,
      isVerified: user.isVerified,
      numOfCorrectAnswers: user.numOfCorrectAnswers,
      fastestQuizTime: user.fastestQuizTime,
      passedQuizzesCount: user.passedQuizzesCount,
    };
  }
}

export const profileService = new ProfileService();
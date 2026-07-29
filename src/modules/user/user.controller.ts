import { Request, Response, NextFunction } from 'express';
import { asyncHandler } from 'utils/asyncHandler';
import { verifyToken } from 'utils/secuirty/token';
import { ApiError } from 'utils/errors/ApiError';
import { userRepository } from 'DB/repos/user.repo';

export const authenticate = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new ApiError( 401, 'Unauthorized: Token is missing or invalid');
    }

    const token = authHeader.split(' ')[1];

    const decoded = verifyToken({
      token,
      signature: process.env.JWT_SECRET || 'your_default_secret', 
    });

    if (!decoded) {
      throw new ApiError(401 ,'Unauthorized: Invalid or expired token');
    }

    (req as any).user = decoded;

    next();
  }
);

export const getProfile = asyncHandler(async (req: Request, res: Response) => {
  const tokenData = (req as any).user;

  if (!tokenData) {
    throw ApiError.unauthorized();
  }

  const userId = (tokenData as any).userId || (tokenData as any).id || (tokenData as any)._id;
  if (!userId) {
    throw ApiError.badRequest('Invalid token payload: missing user id');
  }

  const repo = new userRepository();
  const user = await repo.findById({ id: userId, projection: { password: 0, emailOtp: 0, passwordOtp: 0 } });

  if (!user) {
    throw ApiError.notFound('User not found');
  }

  const safeUser = {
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

  res.json({ data: safeUser });
});



import bcrypt from 'bcrypt';
import { IUser } from '../../common/types/user.types';
import { UserRole } from '../../common/enums/userRole.enum';
import { userRepository } from '../../DB/repos/user.repo';
import { ApiError } from '../../utils/errors/ApiError';
import { signAccessToken } from '../../utils/jwt';
import { generateOTP, hashOTP, generateSecureToken, hashToken } from '../../utils/otp';
import { sendOTPEmail } from '../../utils/mailer';
import { env } from '../../config/env';

import {
  RegisterInput,
  LoginInput,
  ForgotPasswordInput,
  VerifyOtpInput,
  ResetPasswordInput
} from './auth.validation';

const SALT_ROUNDS = 10;

interface AuthResult {
  user: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: UserRole;
  };
  token: string;
}

const userRepo = new userRepository();

export async function registerUser(input: RegisterInput): Promise<AuthResult> {
  const existing = await userRepo.findOne({ filter: { email: input.email } });
  if (existing) {
    throw ApiError.conflict('An account with this email already exists');
  }

  const hashedPassword = await bcrypt.hash(input.password, SALT_ROUNDS);

  const user = await userRepo.create({
    doc: {
      firstName: input.firstName,
      lastName: input.lastName,
      email: input.email,
      password: hashedPassword,
      role: UserRole.USER
    }
  });

  const token = signAccessToken({
    userId: user._id.toString(),
    email: user.email,
    role: user.role
  });

  return {
    user: { id: user._id.toString(), firstName: user.firstName, lastName: user.lastName, email: user.email, role: user.role },
    token
  };
}

export async function loginUser(input: LoginInput): Promise<AuthResult> {
  const user = await userRepo.findOne({
    filter: { email: input.email },
    projection: '+password'
  });
  if (!user) {
    throw ApiError.unauthorized('Invalid email or password');
  }

  const isMatch = await bcrypt.compare(input.password, user.password);
  if (!isMatch) {
    throw ApiError.unauthorized('Invalid email or password');
  }

  const token = signAccessToken({
    userId: user._id.toString(),
    email: user.email,
    role: user.role
  });

  return {
    user: { id: user._id.toString(), firstName: user.firstName, lastName: user.lastName, email: user.email, role: user.role },
    token
  };
}

export async function forgotPassword(input: ForgotPasswordInput): Promise<void> {
  const user = await userRepo.findOne({ filter: { email: input.email } });

  // Do not reveal whether the email exists — always respond the same way.
  if (!user) {
    return;
  }

  const otp = generateOTP(6);
  const otpHash = hashOTP(otp);
  const expiresAt = new Date(Date.now() + env.otpExpiresInMinutes * 60 * 1000);

  await userRepo.findOneAndUpdate({
    filter: { _id: user._id },
    update: {
      emailOtp: {
        otp: otpHash,
        expiredAt: expiresAt
      }
    }
  });

  await sendOTPEmail(user.email, otp);
}

export async function verifyOtp(input: VerifyOtpInput): Promise<{ resetToken: string }> {
  const user = await userRepo.findOne({
    filter: { email: input.email }
  });

  if (!user || !user.emailOtp?.otp || !user.emailOtp?.expiredAt) {
    throw ApiError.badRequest('Invalid or expired OTP');
  }

  if (new Date(user.emailOtp.expiredAt).getTime() < Date.now()) {
    throw ApiError.badRequest('Invalid or expired OTP');
  }

  const providedHash = hashOTP(input.otp);
  if (providedHash !== user.emailOtp.otp) {
    throw ApiError.badRequest('Invalid or expired OTP');
  }

  // OTP is single-use: clear it and issue a short-lived reset token.
  const resetToken = generateSecureToken();
  const resetTokenExpiresAt = new Date(
    Date.now() + env.resetTokenExpiresInMinutes * 60 * 1000
  );

  await userRepo.findOneAndUpdate({
    filter: { _id: user._id },
    update: {
      emailOtp: { otp: undefined, expiredAt: undefined },
      passwordOtp: {
        otp: hashToken(resetToken),
        expiredAt: resetTokenExpiresAt
      }
    }
  });

  return { resetToken };
}

export async function resetPassword(input: ResetPasswordInput): Promise<void> {
  const user = await userRepo.findOne({
    filter: { email: input.email }
  });

  if (!user || !user.passwordOtp?.otp || !user.passwordOtp?.expiredAt) {
    throw ApiError.badRequest('Invalid or expired reset token');
  }

  if (new Date(user.passwordOtp.expiredAt).getTime() < Date.now()) {
    throw ApiError.badRequest('Invalid or expired reset token');
  }

  const providedHash = hashToken(input.resetToken);
  if (providedHash !== user.passwordOtp.otp) {
    throw ApiError.badRequest('Invalid or expired reset token');
  }

  const hashedPassword = await bcrypt.hash(input.newPassword, SALT_ROUNDS);

  await userRepo.findOneAndUpdate({
    filter: { _id: user._id },
    update: {
      password: hashedPassword,
      passwordOtp: { otp: undefined, expiredAt: undefined }
    }
  });
}

export type { IUser };

export const env = {
  port: Number(process.env.PORT) || 5000,
  dbUrl: process.env.DB_URL as string,
  jwtSecret: process.env.JWT_SECRET as string,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  bcryptSaltRounds: Number(process.env.BCRYPT_SALT_ROUNDS) || 10,
  otpExpiresInMinutes: Number(process.env.OTP_EXPIRES_IN_MINUTES) || 10,
  resetTokenExpiresInMinutes: Number(process.env.RESET_TOKEN_EXPIRES_IN_MINUTES) || 15,
  email: process.env.EMAIL as string,
  emailPass: process.env.PASS as string,
}

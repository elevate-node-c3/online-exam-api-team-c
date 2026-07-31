import crypto from 'crypto'
import { customAlphabet } from 'nanoid'

/**
 * Generate a numeric OTP of the specified length
 */
export const generateOTP = (length: number = 6): string => {
  const nanoid = customAlphabet('0123456789', length)
  return nanoid()
}

/**
 * Hash an OTP using SHA-256
 */
export const hashOTP = (otp: string): string => {
  return crypto.createHash('sha256').update(otp).digest('hex')
}

/**
 * Generate a secure random token (hex string)
 */
export const generateSecureToken = (): string => {
  return crypto.randomBytes(32).toString('hex')
}

/**
 * Hash a token using SHA-256
 */
export const hashToken = (token: string): string => {
  return crypto.createHash('sha256').update(token).digest('hex')
}

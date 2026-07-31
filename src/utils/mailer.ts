import { SendEmail } from './services/email.service'
import { template } from './services/generate.html'

/**
 * Send an OTP email to the user
 */
export const sendOTPEmail = async (email: string, otp: string): Promise<void> => {
  const html = template({
    code: otp,
    name: email,
    subject: 'Password Reset OTP'
  })

  SendEmail({
    to: email,
    subject: 'Password Reset OTP',
    html
  })
}

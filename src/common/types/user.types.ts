import { HydratedDocument } from "mongoose"
import { UserRole } from "../enums/userRole.enum"

export interface IUser {
  firstName: string
  lastName: string
  email: string
  password: string
  profilePictureUrl?: string,
  role: UserRole,
  isVerified:boolean,
  emailOtp?: {
  otp: string
  expiredAt: Date
}
passwordOtp?: {
  otp: string,
  expiredAt: Date
},
numOfCorrectAnswers: number,
fastestQuizTime: number,
passedQuizzesCount: number

}
export type HUserDoc = HydratedDocument<IUser>
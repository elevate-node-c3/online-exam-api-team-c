import mongoose, { model, models } from "mongoose";
import { IUser } from "../../common/types/user.types";
import { UserRole } from "../../common/enums/userRole.enum";

const userSchema = new mongoose.Schema({

  firstName: {
     type: String,
      required: true
     },

  lastName: {
     type: String,
      required: true
     },

  email:{
     type:String ,
      required:true , 
      unique: true
    },

  password:{
     type:String ,
      required:true,
      select: false
    },

  profilePictureUrl:{ 
    type:String
 },

 role: {
  type: String,
  enum: Object.values(UserRole), 
  default: UserRole.USER,
  required: true
},
     
  emailOtp: {
     otp: String,
     expiredAt: Date
},

   passwordOtp: {
    otp: String,
    expiredAt: Date
},

  isVerified:{
    type: Boolean,
     default: false
    },

  numOfCorrectAnswers:{ 
    type:Number ,
     default:0
    },

  fastestQuizTime:{
    type:Number ,
     default:0
    },

    passedQuizzesCount:{
      type:Number ,
       default:0
      },

},{timestamps:true}
)

export const UserModel = models.users || model<IUser>('users',userSchema) 
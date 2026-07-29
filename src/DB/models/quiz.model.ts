import mongoose, { model, models } from "mongoose";
import { IQuiz } from "../../common/types/quiz.types";

const quizSchema = new mongoose.Schema({
  title: { type: String, required: true },
  duration: {type: Number, required: true},
  numOfQuestions:{type:Number , required:true},
  instructions:[{type: String , required:true}],
  iconUrl:{type:String , required:true},
  type:{type:String , required:true},
  diplomaId:{
    type: mongoose.Schema.Types.ObjectId, 
    ref:'diplomas',
    required:true
  },

},
{timestamps:true}
)
export const Quiz =models.quizzes || model<IQuiz>('quizzes', quizSchema);
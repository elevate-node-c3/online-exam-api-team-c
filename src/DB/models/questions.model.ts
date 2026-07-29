import mongoose, { model, models } from "mongoose";
import { IQuestion } from "../../common/types/questions.types";

const questionSchema = new mongoose.Schema({
  question: {type:String, required: true },
  options:[{type:String , required:true}],
  correctAnswers:[{type:String , required:true}],
  quizId:{
   type: mongoose.Schema.Types.ObjectId, 
    ref:'quizzes',
    required:true
  }
},{timestamps:true}
)
export const Question =models.questions || model<IQuestion>('questions', questionSchema);
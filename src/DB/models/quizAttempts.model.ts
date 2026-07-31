import mongoose, { model, models } from "mongoose";
import { IQuizAttempt } from "../../common/types/quizAttempts.types";

const quizAttemptSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'users',           
    required: true
  },

  quizId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'quizzes',         
    required: true
  },

  userAnswers: [{
    type: String,
    required: true
  }],

  startQuiz: {
    type: Date,
    required: true
  },

  takenTime: {
    type: Number,
    required: true
  },

  score: {
    type: Number,
    required: true
  }

}, { timestamps: true });

export const QuizAttemptModel = models.quizAttempts || model<IQuizAttempt>('quizAttempts', quizAttemptSchema);
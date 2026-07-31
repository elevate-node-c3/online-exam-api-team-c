import { HydratedDocument } from "mongoose";

export interface IQuizAttempt {
  userId: string;
  quizId: string;
  userAnswers: string[];
  startQuiz: Date;
  takenTime: number;
  score: number;
}

export type HQuizAttempt = HydratedDocument<IQuizAttempt>
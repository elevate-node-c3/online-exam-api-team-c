import { IQuizAttempt } from "@common/types/quizAttempts.types"
import { DBRepo } from "DB/DBRepo"
import { QuizAttemptModel } from "DB/models/quizAttempts.model"
import { Model } from "mongoose"

export class QuizAttemptRepo extends DBRepo<IQuizAttempt> {
  constructor(protected model: Model<IQuizAttempt> = QuizAttemptModel) { 
    super(model)
  }
}

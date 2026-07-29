import { IQuiz } from "@common/types/quiz.types"
import { DBRepo } from "DB/DBRepo"
import { Quiz } from "DB/models/quiz.model"
import { Model } from "mongoose"

export class QuizRepo extends DBRepo<IQuiz> {
  constructor(protected model: Model<IQuiz> = Quiz) { 
    super(model)
  }
}

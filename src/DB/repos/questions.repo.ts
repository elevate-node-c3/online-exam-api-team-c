import { IQuestion } from "@common/types/questions.types"
import { DBRepo } from "DB/DBRepo"
import { Question } from "DB/models/questions.model"
import { Model } from "mongoose"

export class QuestionRepo extends DBRepo<IQuestion> {
  constructor(protected model: Model<IQuestion> = Question) { 
    super(model)
  }
}

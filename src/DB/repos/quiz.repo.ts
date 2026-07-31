import { IQuiz } from "@common/types/quiz.types";
import { DBRepo } from "DB/DBRepo";
import { Quiz } from "DB/models/quiz.model"; // مسار الـ Quiz Model عندك
import { Model, ProjectionType, QueryOptions } from "mongoose";

export class QuizRepo extends DBRepo<IQuiz> {
  constructor(protected model: Model<IQuiz> = Quiz) {
    super(model);
  }

  getQuizzesByDiploma = async (diplomaId: string) => {
    
    return await this.model.find({ diplomaId });
  };

  getQuizMetaData = async (quizId: string) => {  
    const quiz =  await this.model.findOne({ _id:quizId });
    const metaData = {
      id:quiz?._id,
      title:quiz?.title,
      instructions:quiz?.instructions,
      duration:quiz?.duration,
      numOfQuestions:quiz?.numOfQuestions,
    }
    return metaData
  };



}
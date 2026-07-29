import { asyncHandler } from 'utils/asyncHandler';
import { Request, Response } from 'express';
import { QuizRepo } from 'DB/repos/quiz.repo';


  const repo = new QuizRepo()


export const getQuizMetaData = asyncHandler(async (req: Request, res: Response) => {

  const quizId = req.params.quizId as string; 

  const metaData = await repo.getQuizMetaData(quizId)

  res.status(200).json({
    status: 'success',
    data:metaData
  })


})




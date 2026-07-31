import { asyncHandler } from 'utils/asyncHandler';
import { NextFunction, Request, Response } from 'express';
import { QuizService } from './quiz.services';
import { getQuizAnswersParamsSchema, submitQuizBodySchema, submitQuizParamsSchema } from './quiz.validation';


const quizService = new QuizService()
 
export const startQuizController = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { quizId } = req.params as { quizId: string };
 
   
    const userId = (req as any).user?.id //from auth middleware
 
    const quiz = await quizService.startQuiz({ quizId, userId })
 
    return res.status(200).json({
      status: 'SUCCESS',
      message: 'Quiz started successfully',
      quiz
    })
  }
)

export const quizHistory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const userId = req.body.user?.id; // Assuming the user ID is attached to the request body by the auth middleware
  const { type } = req.query as { type: string };

  const history = await quizService.quizHistory(userId, type);

  return (res.status(200).json({
    status: "success",
    message: "Quiz history retrieved successfully",
    data: history,
  }));
}

export const submitQuizController = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { quizId } = submitQuizParamsSchema.parse(req.params)
    const { answers } = submitQuizBodySchema.parse(req.body)
 
    
    const userId = (req as any).user?.id
 
    const result = await quizService.submitQuiz({ quizId, userId, answers })
 
    return res.status(200).json({
      status: 'SUCCESS',
      message: 'Quiz submitted successfully',
      result
    })
  }
)

export const getQuizAnswersController = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { quizId } = getQuizAnswersParamsSchema.parse(req.params)
 
    // TODO: replace with req.user.id once the auth middleware attaches
    // the decoded token payload to the request
    const userId = (req as any).user?.id
 
    const answers = await quizService.getQuizAnswers({ quizId, userId })
 
    return res.status(200).json({
      status: 'SUCCESS',
      message: 'Quiz answers fetched successfully',
      answers
    })
  }
)

export const getQuizMetaData = asyncHandler(async (req: Request, res: Response) => {
  const quizId = req.params.quizId as string; 

  const metaData = await quizService.getQuizMetaData(quizId);

  res.status(200).json({
    status: 'success',
    data: metaData
  });
})
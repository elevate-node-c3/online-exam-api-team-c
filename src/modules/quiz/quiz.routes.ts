import { Router } from 'express';
import { getQuizAnswersController, getQuizMetaData, startQuizController, submitQuizController } from './quiz.controller';
import { auth } from '@common/middleware/auth.middleware';

const quizRouter = Router();


quizRouter.get('/:quizId', getQuizMetaData);
quizRouter.get('/start/:quizId',  auth,  startQuizController)
quizRouter.post('/submit/:quizId', auth,  submitQuizController)
quizRouter.get('/:quizId/answers',  auth,  getQuizAnswersController)

export default quizRouter;
import { Router } from 'express';
import { getQuizMetaData } from './quiz.controller';

const quizRouter = Router();


quizRouter.get('/:quizId', getQuizMetaData);

export default quizRouter;
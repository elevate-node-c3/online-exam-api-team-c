import { Router } from 'express';
import { getAllDiplomas, getDiplomaQuizzes } from './diploma.controller';
const diplomaRouter = Router();

diplomaRouter.get('/', getAllDiplomas);


diplomaRouter.get('/:diplomaId/quizzes', getDiplomaQuizzes);

export default diplomaRouter;
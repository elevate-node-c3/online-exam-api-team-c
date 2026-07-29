import { asyncHandler } from 'utils/asyncHandler';
import { Request, Response, NextFunction } from 'express';
import { DiplomaRepo } from 'DB/repos/diploma.repo';
import { QuizRepo } from 'DB/repos/quiz.repo';


    const quizRepo = new QuizRepo();
    const repo = new DiplomaRepo();


export const getAllDiplomas = asyncHandler(async (req: Request, res: Response) => {

    const diplomas = await repo.getAllDiplomas();
    
    res.status(200).json({
    status: 'success',
    results: diplomas.length,
    data: diplomas,
  });

})



export const getDiplomaQuizzes = asyncHandler(async (req: Request, res: Response) => {

    const diplomaId = req.params.diplomaId as string;
    
    const quizzes = await quizRepo.getQuizzesByDiploma(diplomaId);

    res.status(200).json({
    status: 'success',
    results: quizzes.length,
    data: quizzes,
    });

});
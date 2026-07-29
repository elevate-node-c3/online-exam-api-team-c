import { DiplomaRepo } from '../../DB/repos/diploma.repo';
import { QuizRepo } from '../../DB/repos/quiz.repo';

export class DiplomaService {
  private diplomaRepo = new DiplomaRepo();
  private quizRepo = new QuizRepo();

  async getAllDiplomas() {
    const diplomas = await this.diplomaRepo.getAllDiplomas();
    return diplomas;
  }

  async getDiplomaQuizzes(diplomaId: string) {
    const quizzes = await this.quizRepo.getQuizzesByDiploma(diplomaId);
    return quizzes;
  }
}
import { DiplomaService } from './diploma.services';
import { DiplomaRepo } from 'DB/repos/diploma.repo';
import { QuizRepo } from 'DB/repos/quiz.repo';

jest.mock('DB/repos/diploma.repo');
jest.mock('DB/repos/quiz.repo');

describe('DiplomaService', () => {
  let diplomaService: DiplomaService;

  beforeEach(() => {
    jest.clearAllMocks();
    diplomaService = new DiplomaService();
  });

  describe('getAllDiplomas', () => {
    it('should return an array of diplomas', async () => {
      const mockDiplomas = [{ _id: '1', title: 'Full Stack', description: 'Web dev', iconUrl: 'url' }];
      
      (diplomaService as any).diplomaRepo = {
        getAllDiplomas: jest.fn().mockResolvedValue(mockDiplomas)
      };

      const result = await diplomaService.getAllDiplomas();

      expect(result).toEqual(mockDiplomas);
    });
  });

  describe('getDiplomaQuizzes', () => {
    it('should return quizzes for a specific diploma ID', async () => {
      const diplomaId = '123';
      const mockQuizzes = [{ _id: 'q1', title: 'JS Quiz' }];
      
      (diplomaService as any).quizRepo = {
        getQuizzesByDiploma: jest.fn().mockResolvedValue(mockQuizzes)
      };

      const result = await diplomaService.getDiplomaQuizzes(diplomaId);

      expect(result).toEqual(mockQuizzes);
    });
  });
});
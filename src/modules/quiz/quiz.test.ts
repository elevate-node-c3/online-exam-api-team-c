// Each factory below creates its OWN mock instance internally (no reference
// to any variable declared outside the factory). This avoids the classic
// "Cannot access 'mockX' before initialization" hoisting bug: TypeScript
// emits all `import`-derived require() calls at the very top of the file,
// which run BEFORE any plain `const` declared in this file gets a chance
// to execute - so a factory that reaches out to an external "mock..." const
// can find it not yet initialized. Keeping everything inside the factory
// sidesteps that timing problem completely.

jest.mock('DB/repos/quiz.repo', () => {
  const instance = { findOne: jest.fn() }
  return { QuizRepo: jest.fn(() => instance) }
})

jest.mock('DB/repos/questions.repo', () => {
  const instance = { find: jest.fn() }
  return { QuestionRepo: jest.fn(() => instance) }
})

jest.mock('DB/repos/quizAttempts.repo', () => {
  const instance = { findOne: jest.fn(), create: jest.fn(), findOneAndUpdate: jest.fn() }
  return { QuizAttemptRepo: jest.fn(() => instance) }
})

jest.mock('DB/repos/user.repo', () => {
  const instance = { findOne: jest.fn(), findOneAndUpdate: jest.fn() }
  return { userRepository: jest.fn(() => instance) }
})

// quizHistory talks to the raw mongoose models directly, not the repos
jest.mock('DB/models/quiz.model', () => ({
  Quiz: { findById: jest.fn() }
}))
jest.mock('DB/models/questions.model', () => ({
  Question: { countDocuments: jest.fn() }
}))
jest.mock('DB/models/quizAttempts.model', () => ({
  QuizAttemptModel: { find: jest.fn() }
}))

import { QuizService } from './quiz.services'
import { QuizRepo } from 'DB/repos/quiz.repo'
import { QuestionRepo } from 'DB/repos/questions.repo'
import { QuizAttemptRepo } from 'DB/repos/quizAttempts.repo'
import { userRepository } from 'DB/repos/user.repo'
import { Quiz } from 'DB/models/quiz.model'
import { Question } from 'DB/models/questions.model'
import { QuizAttemptModel } from 'DB/models/quizAttempts.model'

// `new QuizRepo()` here returns the SAME shared instance that
// quiz.services.ts itself is holding internally (see comment above) -
// so configuring these lets us control what the service "sees".
const mockQuizRepo = new QuizRepo() as any
const mockQuestionRepo = new QuestionRepo() as any
const mockQuizAttemptRepo = new QuizAttemptRepo() as any
const mockUserRepo = new userRepository() as any
const mockQuizModel = Quiz as any
const mockQuestionModel = Question as any
const mockQuizAttemptModel = QuizAttemptModel as any

describe('QuizService', () => {
  const quizService = new QuizService()

  const userId = 'user-1'
  const quizId = 'quiz-1'

  const fakeQuiz = {
    _id: quizId,
    title: 'Backend basics',
    duration: 20,
    numOfQuestions: 2,
    instructions: ['Read carefully'],
    iconUrl: 'icon.png',
    type: 'midterm'
  }

  const fakeQuestions = [
    { _id: 'q1', question: '2 + 2 = ?', options: ['3', '4'], correctAnswers: ['4'] },
    { _id: 'q2', question: 'Capital of Egypt?', options: ['Cairo', 'Giza'], correctAnswers: ['Cairo'] }
  ]

  // ---------------- startQuiz ----------------
  describe('startQuiz', () => {
    it('rejects with "Quiz not found" when the quiz does not exist', async () => {
      mockQuizRepo.findOne.mockResolvedValue(null)

      await expect(quizService.startQuiz({ quizId, userId })).rejects.toMatchObject({
        statusCode: 404,
        message: 'Quiz not found'
      })
    })

    it('rejects with "Quiz already started" when an attempt already exists', async () => {
      mockQuizRepo.findOne.mockResolvedValue(fakeQuiz)
      mockQuizAttemptRepo.findOne.mockResolvedValue({ _id: 'attempt-1' })

      await expect(quizService.startQuiz({ quizId, userId })).rejects.toMatchObject({
        statusCode: 409,
        message: 'Quiz already started'
      })
    })

    it('rejects with "No questions found" when the quiz has no questions', async () => {
      mockQuizRepo.findOne.mockResolvedValue(fakeQuiz)
      mockQuizAttemptRepo.findOne.mockResolvedValue(null)
      mockQuestionRepo.find.mockResolvedValue([])

      await expect(quizService.startQuiz({ quizId, userId })).rejects.toMatchObject({
        statusCode: 404,
        message: 'No questions found for this quiz'
      })
    })

    it('creates an attempt and returns quiz + questions without correctAnswers', async () => {
      mockQuizRepo.findOne.mockResolvedValue(fakeQuiz)
      mockQuizAttemptRepo.findOne.mockResolvedValue(null)
      mockQuestionRepo.find.mockResolvedValue(fakeQuestions)
      mockQuizAttemptRepo.create.mockResolvedValue({ _id: 'attempt-1' })

      const result = await quizService.startQuiz({ quizId, userId })

      expect(mockQuizAttemptRepo.create).toHaveBeenCalledWith({
        doc: expect.objectContaining({
          userId,
          quizId,
          userAnswers: [],
          takenTime: 0,
          score: 0
        })
      })

      expect(result.duration).toBe(fakeQuiz.duration)
      expect(result.questions).toHaveLength(2)
      result.questions.forEach((q: any) => {
        expect(q).not.toHaveProperty('correctAnswers')
        expect(q).toHaveProperty('options')
      })
    })
  })

  // ---------------- submitQuiz ----------------
  describe('submitQuiz', () => {
    const startedAttempt = {
      _id: 'attempt-1',
      quizId,
      userId,
      userAnswers: [],
      startQuiz: new Date(Date.now() - 5 * 60000) // started 5 minutes ago
    }

    it('rejects with "Quiz not found" when the quiz does not exist', async () => {
      mockQuizRepo.findOne.mockResolvedValue(null)

      await expect(
        quizService.submitQuiz({ quizId, userId, answers: ['4', 'Cairo'] })
      ).rejects.toMatchObject({ statusCode: 404, message: 'Quiz not found' })
    })

    it('rejects when there is no attempt (quiz was not started)', async () => {
      mockQuizRepo.findOne.mockResolvedValue(fakeQuiz)
      mockQuizAttemptRepo.findOne.mockResolvedValue(null)

      await expect(
        quizService.submitQuiz({ quizId, userId, answers: ['4', 'Cairo'] })
      ).rejects.toMatchObject({ statusCode: 404, message: 'You have not started this quiz yet' })
    })

    it('rejects when the quiz was already submitted', async () => {
      mockQuizRepo.findOne.mockResolvedValue(fakeQuiz)
      mockQuizAttemptRepo.findOne.mockResolvedValue({
        ...startedAttempt,
        userAnswers: ['4', 'Cairo']
      })

      await expect(
        quizService.submitQuiz({ quizId, userId, answers: ['4', 'Cairo'] })
      ).rejects.toMatchObject({ statusCode: 409, message: 'Quiz has already been submitted' })
    })

    it('rejects when answers length does not match questions length', async () => {
      mockQuizRepo.findOne.mockResolvedValue(fakeQuiz)
      mockQuizAttemptRepo.findOne.mockResolvedValue(startedAttempt)
      mockQuestionRepo.find.mockResolvedValue(fakeQuestions)

      await expect(
        quizService.submitQuiz({ quizId, userId, answers: ['4'] }) // only 1, expected 2
      ).rejects.toMatchObject({ statusCode: 400, message: 'Expected 2 answers, got 1' })
    })

    it('grades answers correctly, stores the attempt, and updates fastestQuizTime when beaten', async () => {
      mockQuizRepo.findOne.mockResolvedValue(fakeQuiz)
      mockQuizAttemptRepo.findOne.mockResolvedValue(startedAttempt)
      mockQuestionRepo.find.mockResolvedValue(fakeQuestions)
      mockQuizAttemptRepo.findOneAndUpdate.mockResolvedValue({})
      mockUserRepo.findOne.mockResolvedValue({ _id: userId, fastestQuizTime: 10 }) // 10 min stored

      const result = await quizService.submitQuiz({
        quizId,
        userId,
        answers: ['4', 'Giza'] // 1st correct, 2nd wrong
      })

      expect(result.correctAnswers).toBe(1)
      expect(result.wrongAnswers).toBe(1)
      expect(result.score).toBe(50)
      expect(result.isPassed).toBe(true) // 50 >= 50

      expect(mockQuizAttemptRepo.findOneAndUpdate).toHaveBeenCalledWith(
        expect.objectContaining({
          filter: { _id: 'attempt-1' },
          update: expect.objectContaining({ userAnswers: ['4', 'Giza'], score: 50 })
        })
      )

      // attempt took ~5 minutes which beats the stored 10 minutes -> should update
      expect(mockUserRepo.findOneAndUpdate).toHaveBeenCalledWith({
        filter: { _id: userId },
        update: { fastestQuizTime: expect.any(Number) }
      })
    })

    it('does NOT update fastestQuizTime when the new time is slower', async () => {
      const slowAttempt = {
        ...startedAttempt,
        startQuiz: new Date(Date.now() - 60 * 60000) // 60 minutes ago -> slow run
      }
      mockQuizRepo.findOne.mockResolvedValue(fakeQuiz)
      mockQuizAttemptRepo.findOne.mockResolvedValue(slowAttempt)
      mockQuestionRepo.find.mockResolvedValue(fakeQuestions)
      mockQuizAttemptRepo.findOneAndUpdate.mockResolvedValue({})
      mockUserRepo.findOne.mockResolvedValue({ _id: userId, fastestQuizTime: 5 }) // already faster

      await quizService.submitQuiz({ quizId, userId, answers: ['4', 'Cairo'] })

      expect(mockUserRepo.findOneAndUpdate).not.toHaveBeenCalled()
    })
  })

  // ---------------- getQuizAnswers ----------------
  describe('getQuizAnswers', () => {
    it('rejects when there is no attempt', async () => {
      mockQuizAttemptRepo.findOne.mockResolvedValue(null)

      await expect(quizService.getQuizAnswers({ quizId, userId })).rejects.toMatchObject({
        statusCode: 404,
        message: 'You have not started this quiz yet'
      })
    })

    it('rejects when the quiz was started but not submitted yet', async () => {
      mockQuizAttemptRepo.findOne.mockResolvedValue({ userAnswers: [] })

      await expect(quizService.getQuizAnswers({ quizId, userId })).rejects.toMatchObject({
        statusCode: 400,
        message: 'Submit the quiz first to see the answers'
      })
    })

    it('returns question + correctAnswers + the user chosen answer, in order', async () => {
      mockQuizAttemptRepo.findOne.mockResolvedValue({ userAnswers: ['4', 'Giza'] })
      mockQuestionRepo.find.mockResolvedValue(fakeQuestions)

      const review = await quizService.getQuizAnswers({ quizId, userId })

      expect(review).toEqual([
        { question: '2 + 2 = ?', correctAnswers: ['4'], userAnswer: '4' },
        { question: 'Capital of Egypt?', correctAnswers: ['Cairo'], userAnswer: 'Giza' }
      ])
    })
  })

  // ---------------- quizHistory ----------------
  describe('quizHistory', () => {
    it('rejects with "No quiz history found" when the user has no attempts at all', async () => {
      mockQuizAttemptModel.find.mockResolvedValue([])

      await expect(quizService.quizHistory(userId, 'midterm')).rejects.toMatchObject({
        statusCode: 404,
        message: 'No quiz history found'
      })
    })

    it('skips an attempt whose quiz was deleted/not found', async () => {
      mockQuizAttemptModel.find.mockResolvedValue([
        { quizId: 'deleted-quiz', score: 100, takenTime: 5 }
      ])
      mockQuizModel.findById.mockResolvedValue(null)

      const history = await quizService.quizHistory(userId, 'midterm')

      expect(history).toEqual([])
    })

    it('builds the history entry from the attempt + its quiz + question count', async () => {
      mockQuizAttemptModel.find.mockResolvedValue([
        { quizId, score: 50, takenTime: 8 }
      ])
      mockQuizModel.findById.mockResolvedValue(fakeQuiz)
      mockQuestionModel.countDocuments.mockResolvedValue(2)

      const history = await quizService.quizHistory(userId, 'midterm')

      expect(history).toEqual([
        {
          quizId: fakeQuiz._id,
          title: fakeQuiz.title,
          iconUrl: fakeQuiz.iconUrl,
          duration: fakeQuiz.duration,
          type: fakeQuiz.type,
          numberOfQuestions: 2,
          correctAnswers: 1, // round(50/100 * 2)
          takenTime: 8,
          score: 50
        }
      ])
    })
  })
})
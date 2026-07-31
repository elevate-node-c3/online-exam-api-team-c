import { QuizRepo } from 'DB/repos/quiz.repo'
import { QuestionRepo } from 'DB/repos/questions.repo'
import { QuizAttemptRepo } from 'DB/repos/quizAttempts.repo'
import { ApiError } from 'utils/errors/ApiError'
import { Quiz } from 'DB/models/quiz.model'
import { Question } from 'DB/models/questions.model'
import { QuizAttemptModel } from 'DB/models/quizAttempts.model'
import { userRepository } from 'DB/repos/user.repo'

const quizRepo = new QuizRepo()
const questionRepo = new QuestionRepo()
const quizAttemptRepo = new QuizAttemptRepo()
const userRepo = new userRepository() 

export class QuizService {

  startQuiz = async ({ quizId, userId }: { quizId: string; userId: string }) => {

    const quiz = await quizRepo.findOne({ filter: { _id: quizId } })
    if (!quiz) {
      throw  ApiError.notFound('Quiz not found')
    }

    const alreadyStarted = await quizAttemptRepo.findOne({
      filter: { quizId, userId }
    })
    if (alreadyStarted) {
      throw  ApiError.conflict('Quiz already started')
    }

    const questions = await questionRepo.find({ filter: { quizId } })
    if (!questions.length) {
      throw  ApiError.notFound('No questions found for this quiz')
    }

    // never send correctAnswers to the client
    const questionsWithOptions = questions.map((q) => ({
      _id: q._id,
      question: q.question,
      options: q.options
    }))

    await quizAttemptRepo.create({
      doc: {
        userId,
        quizId,
        userAnswers: [],
        startQuiz: new Date(), //save the start time of the quiz [date when user requests to start the quiz]
        takenTime: 0,
        score: 0
      }
    })

    return {
      title: quiz.title,
      duration: quiz.duration,
      numOfQuestions: quiz.numOfQuestions,
      instructions: quiz.instructions,
      iconUrl: quiz.iconUrl,
      type: quiz.type,
      questions: questionsWithOptions
    }
}

  quizHistory = async (
  userId: string,
  type: string
) => {

  const attempts = await QuizAttemptModel.find({ userId });

  if (!attempts.length) {
    throw  ApiError.notFound("No quiz history found");
  }

  const history = [];

  for (const attempt of attempts) {

    const quiz = await Quiz.findById(attempt.quizId);

    if (!quiz) continue;
 


    const questionsCount = await Question.countDocuments({
      quizId: quiz._id
    });

    const correctAnswers = Math.round(
      (attempt.score / 100) * questionsCount
    );

    history.push({
      quizId: quiz._id,
      title: quiz.title,
      iconUrl: quiz.iconUrl,
      duration: quiz.duration,
      type: quiz.type,
      numberOfQuestions: questionsCount,
      correctAnswers,
      takenTime: attempt.takenTime,
      score: attempt.score
    });
  }

  return history;
}

  submitQuiz = async ({
    quizId,
    userId,
    answers
  }: {
    quizId: string
    userId: string
    answers: string[]
  }) => {
 
    const quiz = await quizRepo.findOne({ filter: { _id: quizId } })
    if (!quiz) {
      throw ApiError.notFound('Quiz not found')
    }
 
    const attempt = await quizAttemptRepo.findOne({ filter: { quizId, userId } })
    if (!attempt) {
      throw ApiError.notFound ('You have not started this quiz yet')
    }
 
    if (attempt.userAnswers.length > 0) {
      throw ApiError.conflict('Quiz has already been submitted')
    }
 
    const questions = await questionRepo.find({ filter: { quizId } })
 
    if (answers.length !== questions.length) {
      throw ApiError.badRequest(
        `Expected ${questions.length} answers, got ${answers.length}`
      )
    }
 
    let correctAnswersCount = 0
    let wrongAnswersCount = 0
 
    questions.forEach((question, index) => {
      const userAnswer = answers[index]
      const isCorrect = question.correctAnswers.includes(userAnswer)
      if (isCorrect) {
        correctAnswersCount++
      } else {
        wrongAnswersCount++
      }
    })
 
    const scorePercentage = Math.round((correctAnswersCount / questions.length) * 100)
    const isPassed = scorePercentage >= 50
 
    // takenTime in minutes, measured from startQuiz -> now
    const takenTime = Math.round(
      (Date.now() - new Date(attempt.startQuiz).getTime()) / 60000
    )
 
    // store the score + answers + time on the quiz attempt
    await quizAttemptRepo.findOneAndUpdate({
      filter: { _id: attempt._id },
      update: {
        userAnswers: answers,
        score: scorePercentage,
        takenTime
      }
    })
 
   
    const user = await userRepo.findOne({ filter: { _id: userId } })
    if (user && (user.fastestQuizTime === 0 || takenTime < user.fastestQuizTime)) {
      await userRepo.findOneAndUpdate({
        filter: { _id: userId },
        update: { fastestQuizTime: takenTime }
      })
    }
 
    return {
      score: scorePercentage,
      correctAnswers: correctAnswersCount,
      wrongAnswers: wrongAnswersCount,
      isPassed,
      finishedAt: new Date()
    }
}
 
  getQuizAnswers = async ({ quizId, userId }: { quizId: string; userId: string }) => {
 
    const attempt = await quizAttemptRepo.findOne({ filter: { quizId, userId } })
    if (!attempt) {
      throw ApiError.notFound('You have not started this quiz yet')
    }
 
    if (!attempt.userAnswers.length) {
      throw ApiError.badRequest('Submit the quiz first to see the answers')
    }
 
    const questions = await questionRepo.find({ filter: { quizId } })
 
    const review = questions.map((question, index) => ({
      question: question.question,
      correctAnswers: question.correctAnswers,
      userAnswer: attempt.userAnswers[index] ?? null
    }))
 
    return review
}

  async getQuizMetaData(quizId: string) {
    const metaData = await quizRepo.getQuizMetaData(quizId);
    return metaData;
}
}
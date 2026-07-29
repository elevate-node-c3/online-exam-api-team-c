import { z } from 'zod'
import { Types } from 'mongoose'

export const startQuizParamsSchema = z.object({
  quizId: z.string().refine((val) => Types.ObjectId.isValid(val), {
    message: 'quizId must be a valid Mongo ObjectId'
  })
})

export type StartQuizParamsDto = z.infer<typeof startQuizParamsSchema>
export const quizHistoryDto = {
  query: z.object({
    type: z.string().min(1, 'type is required')
    })
  }


export const submitQuizParamsSchema = z.object({
  quizId: z.string().refine((val) => Types.ObjectId.isValid(val), {
    message: 'quizId must be a valid Mongo ObjectId'
  })
})
 
export const submitQuizBodySchema = z.object({
  answers: z.array(z.string()).min(1, 'answers are required')
})

export const getQuizAnswersParamsSchema = z.object({
  quizId: z.string().refine((val) => Types.ObjectId.isValid(val), {
    message: 'quizId must be a valid Mongo ObjectId'
  })
})

 
export type QuizHistoryQueryDto = z.infer<typeof quizHistoryDto.query>
export type GetQuizAnswersParamsDto = z.infer<typeof getQuizAnswersParamsSchema>
export type SubmitQuizParamsDto = z.infer<typeof submitQuizParamsSchema>
export type SubmitQuizBodyDto = z.infer<typeof submitQuizBodySchema>
export type QuizHistoryDto = z.infer<typeof quizHistoryDto.query>;
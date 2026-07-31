import mongoose, { HydratedDocument } from "mongoose"

export interface IQuestion {
    question: string,
    options: string[],
    correctAnswers: string[],
    quizId: mongoose.Schema.Types.ObjectId
}

export type HQuestionDoc = HydratedDocument<IQuestion>
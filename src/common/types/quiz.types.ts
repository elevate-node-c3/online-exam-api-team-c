import mongoose, { HydratedDocument } from "mongoose"

export interface IQuiz {
    title: string,
    duration: number,
    numOfQuestions: number,
    instructions: string[],
    iconUrl: string,
    type: string,
    diplomaId: mongoose.Schema.Types.ObjectId
}

export type HQuizDoc = HydratedDocument<IQuiz>
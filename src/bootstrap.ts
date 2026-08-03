import express, { Request, Response, NextFunction } from 'express'
import 'dotenv/config'
import cors from 'cors'
import DBConnection from './DB/connection'
import authRoutes from './modules/auth/auth.routes'
import profileRoutes from './modules/profile/profile.routes'
import diplomaRoutes from './modules/diploma/diploma.routes'
import quizRoutes from './modules/quiz/quiz.routes';

interface IError extends Error {
  statusCode?: number
}


const bootstrap =  async()=>{
  const app=express()
    const port = process.env.PORT || 5000
    app.use(cors())
    app.use(express.json())
    await DBConnection()
    
    
    app.use('/api/auth', authRoutes)
    app.use('/api/users', profileRoutes)
    app.use('/api/diplomas',diplomaRoutes)
    app.use('/api/quizzes', quizRoutes);

app.use((err: IError, req: Request, res: Response, next: NextFunction) => {  
  res.status(err.statusCode || 500  ).json({
          msg: err.message,
          stack: err.stack,
          status: err.statusCode || 500
  })
})

app.use((req, res) => {
  res.status(404).send('Not found')
})

    app.listen(port,()=>{
    console.log(`server running on port` , port)
   })

}
export default bootstrap
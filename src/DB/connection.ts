import mongoose from 'mongoose'
import { env } from '../config/env'; 

 const DBConnection = async () => {
return await mongoose.connect(env.mongoUri) 
 .then(() => {
      console.log("Database connected successfully")
    })
    .catch((err) => {
      console.log("DB Error =>", err)
    })
}
export default DBConnection
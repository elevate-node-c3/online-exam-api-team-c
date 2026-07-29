import mongoose from 'mongoose'

 const DBConnection = async () => {
  return await mongoose.connect(process.env.DB_URL as string)
    .then(() => {
      console.log("Database connected successfully")
    })
    .catch((err) => {
      console.log("DB Error =>", err)
    })
}
export default DBConnection
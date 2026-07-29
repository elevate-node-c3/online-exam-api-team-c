import mongoose, { model, models } from "mongoose";
import { IDiploma } from "../../common/types/diploma.types";

const diplomaSchema = new mongoose.Schema({
  title: { 
    type: String,
     required: true
     },

  description:{
    type: String,
     required: true
    },

  iconUrl: {
     type: String,
      required: true
     },

},{timestamps:true}
)
export const Diploma = models.diplomas || model<IDiploma>('diplomas', diplomaSchema);
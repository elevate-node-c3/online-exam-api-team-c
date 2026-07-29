import { IDiploma } from "@common/types/diploma.types"
import { DBRepo } from "DB/DBRepo"
import { Diploma } from "DB/models/diploma.model"
import { Model } from "mongoose"

export class DiplomaRepo extends DBRepo<IDiploma> {
  constructor(protected model: Model<IDiploma> = Diploma) { 
    super(model)
  }
}
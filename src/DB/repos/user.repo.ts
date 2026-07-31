import { IUser } from "@common/types/user.types"
import { DBRepo } from "DB/DBRepo"
import { UserModel } from "DB/models/user.models"
import { Model, ProjectionType, QueryOptions } from "mongoose"

export class userRepository extends DBRepo<IUser> {
  constructor(protected model: Model<IUser> = UserModel) { 
    super(model)
  }

  findByEmail = async (
    {
      email,
      projection = {},
      options = {},
    }: {
      email: string,
      projection?: ProjectionType<IUser>,
      options?: QueryOptions,
    }
  ) => {    
    const doc = await this.model.findOne({ email }, projection, options)    
    return doc
  }

  findById = async ({
     id,
    projection = {},
    options = { }
   }: {
     id: string,
     projection?: ProjectionType<IUser>, options?: QueryOptions
  }) => {
    const doc = await this.model.findById(id, projection, options)
    return doc
  }
} 

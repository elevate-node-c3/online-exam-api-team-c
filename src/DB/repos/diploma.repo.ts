import { IDiploma } from "@common/types/diploma.types";
import { DBRepo } from "DB/DBRepo";
import { Diploma } from "DB/models/diploma.model";
import { Model, ProjectionType, QueryOptions } from "mongoose";

export class DiplomaRepo extends DBRepo<IDiploma> {
  constructor(protected model: Model<IDiploma> = Diploma) { 
    super(model);
  }

  getAllDiplomas = async ({
    filter = {},
    projection = {},
    options = {},
  }: {
    filter?: object;
    projection?: ProjectionType<IDiploma>;
    options?: QueryOptions;
  } = {}) => {    
    const docs = await this.model.find(filter, projection, options);
    return docs;
  };
}
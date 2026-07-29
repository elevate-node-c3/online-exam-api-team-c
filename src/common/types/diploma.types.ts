import { HydratedDocument } from "mongoose"

export interface IDiploma  {
  title: string,
  description: string,
  iconUrl: string
}

export type HDiplomaDoc = HydratedDocument<IDiploma>
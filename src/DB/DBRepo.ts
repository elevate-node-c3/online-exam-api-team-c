import {
  Model,
  ProjectionType,
  QueryOptions,
  RootFilterQuery,
  Types,
  UpdateQuery
} from 'mongoose';

export abstract class DBRepo<T> {
  constructor(protected model: Model<T>) {}

  find = async ({
    filter = {},
    projection = {},
    options = {}
  }: {
    filter?: RootFilterQuery<T>;
    projection?: ProjectionType<T>;
    options?: QueryOptions;
  }) => {
    const docs = await this.model.find(filter, projection, options);
    return docs;
  };

  findOne = async ({
    filter,
    projection = {},
    options = {}
  }: {
    filter: RootFilterQuery<T>;
    projection?: ProjectionType<T>;
    options?: QueryOptions;
  }) => {
    const doc = await this.model.findOne(filter, projection, options);
    return doc;
  };

  create = async ({ doc }: { doc: Partial<T> }) => {
    // Partial => make all properties optional
    const createdDoc = await this.model.create(doc);
    return createdDoc;
  };

  insertMany = async ({
    docs
  }: {
    docs: Array<Partial<T>>; // an array of documents where each document may contain only some fields of type T
  }) => {
    const createdDocs = await this.model.insertMany(docs);
    return createdDocs;
  };

  findOneAndDelete = async ({
    filter,
    options = {}
  }: {
    filter: RootFilterQuery<T>;
    options?: QueryOptions;
  }) => {
    const doc = await this.model.findOneAndDelete(filter, options);
    return doc;
  };

  findOneAndUpdate = async ({
    filter,
    update,
    options = {}
  }: {
    filter: RootFilterQuery<T>;
    update: UpdateQuery<T>;
    options?: QueryOptions<T>;
  }) => {
    const doc = await this.model.findOneAndUpdate(filter, update, options);
    return doc;
  };

  findByIdAndDelete = async ({
    id,
    options = {}
  }: {
    id: Types.ObjectId | string;
    options?: QueryOptions;
  }) => {
    const doc = await this.model.findByIdAndDelete(id, options);
    return doc;
  };

  findByIdAndUpdate = async ({
    id,
    update,
    options = {}
  }: {
    id: Types.ObjectId | string;
    update: UpdateQuery<T>;
    options?: QueryOptions<T>;
  }) => {
    const doc = await this.model.findByIdAndUpdate(id, update, options);
    return doc;
  };
}

import { Model } from "mongoose";
import { IRepository } from "../../../../application";


export abstract class BaseMongooseRepository<T extends Record<string, any>> implements IRepository<T> {
    protected model: Model<any>;

    constructor(model: Model<any>) {
        this.model = model;
    }

    async findById(id: string): Promise<T | null> {
        const document = await this.model.findById(id);
        return document ? document.toDomain() : null;
    }

    async findAll(): Promise<T[]> {
        const documents = await this.model.find();
        return documents.map((document: any) => document.toDomain());
    }

    async create(entity: T): Promise<T> {
        const primitives = entity.toPrimitives(); //Convert to plain object
        delete primitives.id; // delete id
        const document = await this.model.create(primitives);
        return document.toDomain();
    }

    async update(id: string, entity: Partial<T>): Promise<T | null> {
        const document = await this.model.findByIdAndUpdate(id, entity, { new: true });
        return document ? document.toDomain() : null;
    }

    async delete(id: string): Promise<boolean> {
        const result = await this.model.findByIdAndDelete(id);
        return result !== null;
    }
}
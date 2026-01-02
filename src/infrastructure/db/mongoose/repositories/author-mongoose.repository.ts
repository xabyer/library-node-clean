import { Author } from "../../../../domain";
import { AuthorModel } from "../models/author.schema";
import { BaseMongooseRepository } from "./base-mongoose.repository";
import { IAuthorRespository } from "../../../../application";



export class AuthorMongooseRepository extends BaseMongooseRepository<Author> implements IAuthorRespository {

    constructor() {
        super(AuthorModel);
    }

    async findByEmail(email: string): Promise<Author | null> {
        const author = await AuthorModel.findOne({ email });
        return author ? author.toDomain() : null;
    }
}
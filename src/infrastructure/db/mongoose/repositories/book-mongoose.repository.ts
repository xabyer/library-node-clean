import { IBookRepository } from "../../../../application";
import { Book } from "../../../../domain";
import { BookModel } from "../models/book.schema";
import { BaseMongooseRepository } from "./base-mongoose.repository";


export class BookMongooseRepository extends BaseMongooseRepository<Book> implements IBookRepository {
    constructor() {
        super(BookModel);
    }

    async findByAuthorId(authorId: string): Promise<Book[]> {
        const authorBooks = await BookModel.find({ authorId });
        return authorBooks.map((book: any) => book.toDomain());
    }
}
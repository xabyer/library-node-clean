import { IAuthorRespository, IBookRepository, IUnitOfWork } from "../../../../application";
import { AuthorMongooseRepository } from "../repositories/author-mongoose.repository";
import { BookMongooseRepository } from "../repositories/book-mongoose.repository";



export class MongooseUnitOfWork implements IUnitOfWork {
    public authors: IAuthorRespository;
    public books: IBookRepository;

    constructor() {
        this.authors = new AuthorMongooseRepository();
        this.books = new BookMongooseRepository();
    }

    //Para futuras implementacion de transacciones:
    async start(): Promise<void> {

    }

    async complete(): Promise<void> {

    }

    async rollback(): Promise<void> {

    }
}
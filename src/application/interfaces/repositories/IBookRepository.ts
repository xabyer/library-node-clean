import { Book } from "../../../domain";
import { IRepository } from "./IRepository";



export interface IBookRepository extends IRepository<Book> {
    findByAuthorId(authorId: string): Promise<Book[]>;
}
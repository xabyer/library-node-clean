import { IAuthorRespository } from "../repositories/IAuthorRepository";
import { IBookRepository } from "../repositories/IBookRepository";


export interface IUnitOfWork {
    authors: IAuthorRespository;
    books: IBookRepository;
    start(): Promise<void>;
    complete(): Promise<void>;
    rollback(): Promise<void>;
}
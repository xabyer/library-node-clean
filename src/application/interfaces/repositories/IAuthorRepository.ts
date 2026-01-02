import { Author } from "../../../domain";
import { IRepository } from "./IRepository";


export interface IAuthorRespository extends IRepository<Author> {
    findByEmail(email: string): Promise<Author | null>;
}
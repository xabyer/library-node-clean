import { Book } from "../../../domain";
import { IUnitOfWork } from "../../interfaces/unit-of-work/IUnitOfWork";


export class ListBooksByAuthorUseCase {
    constructor(
        private readonly unitOfWork: IUnitOfWork
    ) { }

    async execute(authorId: string): Promise<Book[]> {
        return await this.unitOfWork.books.findByAuthorId(authorId);
    }
}
import { Book } from "../../../domain";
import { IUnitOfWork } from "../../interfaces/unit-of-work/IUnitOfWork";


export class ListAllBooksUseCase {
    constructor(
        private readonly unitOfWork: IUnitOfWork
    ) { }

    async execute(): Promise<Book[]> {
        return await this.unitOfWork.books.findAll();
    }
}
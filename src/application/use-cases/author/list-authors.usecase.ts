import { Author } from "../../../domain";
import { IUnitOfWork } from "../../interfaces/unit-of-work/IUnitOfWork";



export class ListAuthorsUseCase {
    constructor(
        private readonly unitOfWork: IUnitOfWork
    ) { }

    async execute(): Promise<Author[]> {
        return await this.unitOfWork.authors.findAll();
    }
}
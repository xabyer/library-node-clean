import { IUnitOfWork } from "../../interfaces/unit-of-work/IUnitOfWork";



export class GetAuthorWithBookUseCase {
    constructor(
        private readonly unitOfWork: IUnitOfWork
    ) { }

    async execute(authorId: string) {
        const author = await this.unitOfWork.authors.findById(authorId);
        if (!author) throw new Error("Author not found");

        const books = await this.unitOfWork.books.findByAuthorId(authorId);

        return {
            author,
            books,
        };
    }
}
import { Book } from "../../../domain";
import { IUnitOfWork } from "../../interfaces/unit-of-work/IUnitOfWork";



interface CreateBookDTO {
    title: string;
    summary: string;
    publishedYear: number;
    authorId: string;
}

export class CreateBookUseCase {
    constructor(
        private readonly unitOfWork: IUnitOfWork
    ) { }

    async execute(data: CreateBookDTO): Promise<Book> {
        const author = await this.unitOfWork.authors.findById(data.authorId);
        if (!author) {
            throw new Error("Author does not exist.");
        }

        const book = new Book({
            id: "",
            title: data.title,
            summary: data.summary,
            publishedYear: Number(data.publishedYear),
            authorId: data.authorId,
            createdAt: new Date(),
            updatedAt: new Date(),
        });

        return await this.unitOfWork.books.create(book);
    }
}
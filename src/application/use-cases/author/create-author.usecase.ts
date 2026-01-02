import { Author } from "../../../domain";
import { IUnitOfWork } from "../../interfaces/unit-of-work/IUnitOfWork";


interface CreateAuthorDTO {
    name: string;
    email: string;
    biography: string;
    birthDate: Date;
}

export class CreateAuthorUseCase {
    constructor(
        private readonly unitOfWork: IUnitOfWork
    ) { }

    async execute(data: CreateAuthorDTO): Promise<Author> {
        const authorExists = await this.unitOfWork.authors.findByEmail(data.email);

        if (authorExists) {
            throw new Error("Author with this email already exists.");
        }
        console.log("TIPO:", typeof data.birthDate, data.birthDate);
        const author = new Author({
            id: "",
            name: data.name,
            email: data.email,
            biography: data.biography,
            birthDate: new Date(data.birthDate),
            createdAt: new Date(),
            updatedAt: new Date(),
        });

        return await this.unitOfWork.authors.create(author);
    }
}
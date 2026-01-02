import { Request, Response } from "express";
import { CreateAuthorUseCase, GetAuthorWithBookUseCase, ListAuthorsUseCase } from "../../../application";



export class AuthorController {
    constructor(
        private readonly createAuthor: CreateAuthorUseCase,
        private readonly listAuthors: ListAuthorsUseCase,
        private readonly getAuthorWithBooks: GetAuthorWithBookUseCase
    ) { }

    async create(req: Request, res: Response) {
        try {
            const author = await this.createAuthor.execute(req.body);
            return res.status(201).json(author.toPrimitives());
            console.log("BODY RECIBIDO:", req.body);
        } catch (err: any) {
            console.log("BODY RECIBIDO:", req.body);
            return res.status(400).json({ error: err.message });
        }
    }

    async list(req: Request, res: Response) {
        const authors = await this.listAuthors.execute();
        return res.json(authors.map(author => author.toPrimitives()));
    }

    async getById(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const result = await this.getAuthorWithBooks.execute(id);

        } catch (err: any) {
            return res.status(404).json({ error: err.message });
        }
    }
}
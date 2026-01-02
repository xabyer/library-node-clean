import { Request, Response } from "express";
import { CreateBookUseCase, ListAllBooksUseCase, ListBooksByAuthorUseCase } from "../../../application";


export class BookController {
    constructor(
        private readonly createBook: CreateBookUseCase,
        private readonly listBooksByAuthor: ListBooksByAuthorUseCase,
        private readonly listAllBooks: ListAllBooksUseCase,
    ) { }

    async create(req: Request, res: Response) {
        try {
            const book = await this.createBook.execute(req.body);
            return res.status(201).json(book.toPrimitives());

        } catch (err: any) {
            return res.status(400).json({ error: err.message });
        }
    }

    async listByAuthor(req: Request, res: Response) {
        try {
            const { authorId } = req.params;
            const books = await this.listBooksByAuthor.execute(authorId);

            return res.json(books.map(book => book.toPrimitives()));

        } catch (err: any) {
            return res.status(404).json({ error: err.message });
        }
    }

    async listBooks(req: Request, res: Response) {
        try {
            const books = await this.listAllBooks.execute();
            return res.json(books.map(book => book.toPrimitives()));

        } catch (err: any) {
            return res.status(404).json({ error: err.message });
        }
    }
}
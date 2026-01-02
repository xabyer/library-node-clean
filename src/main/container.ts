import { CreateAuthorUseCase, CreateBookUseCase, GetAuthorWithBookUseCase, ListAllBooksUseCase, ListAuthorsUseCase, ListBooksByAuthorUseCase } from "../application";
import { EnvAdapter } from "../config/env.adapter";
import { EnvConfig } from "../config/env.config";
import { MongooseUnitOfWork } from "../infrastructure";
import { AuthorController, BookController } from "../presentation";





class Container {
    public env: EnvConfig;
    public unitOfWork: MongooseUnitOfWork;

    public authorController: AuthorController;
    public bookController: BookController;

    constructor() {
        const adapter = new EnvAdapter();
        this.env = new EnvConfig(adapter.load());

        this.unitOfWork = new MongooseUnitOfWork();

        const createAuthor = new CreateAuthorUseCase(this.unitOfWork);
        const listAuthors = new ListAuthorsUseCase(this.unitOfWork);
        const getAuthorWithBooks = new GetAuthorWithBookUseCase(this.unitOfWork);

        const createBook = new CreateBookUseCase(this.unitOfWork);
        const listBooksByAuthor = new ListBooksByAuthorUseCase(this.unitOfWork);
        const listAllBooks = new ListAllBooksUseCase(this.unitOfWork);

        this.authorController = new AuthorController(
            createAuthor,
            listAuthors,
            getAuthorWithBooks,
        );

        this.bookController = new BookController(
            createBook,
            listBooksByAuthor,
            listAllBooks,
        );
    }
}

export const container = new Container();
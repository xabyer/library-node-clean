import mongoose from "mongoose";
import { AuthorModel } from "./infrastructure/db/mongoose/models/author.schema";
import { BookModel } from "./infrastructure/db/mongoose/models/book.schema";
import { EnvAdapter } from "./config/env.adapter";
import { EnvConfig } from "./config/env.config";

async function seed() {
    const env = new EnvConfig(new EnvAdapter().load());

    await mongoose.connect(env.MONGO_URL);
    console.log("Connected to MongoDB");

    await AuthorModel.deleteMany({});
    await BookModel.deleteMany({});

    const author = await AuthorModel.create({
        name: "Isaac Asimov",
        email: "asimov@example.com",
        biography: "Autor de ciencia ficción",
        birthDate: new Date("1920-01-02")
    });

    await BookModel.create([
        {
            title: "Fundación",
            summary: "Primer libro de la saga Fundación",
            publishedYear: 1951,
            authorId: author._id
        },
        {
            title: "Yo, Robot",
            summary: "Colección de relatos sobre robots",
            publishedYear: 1950,
            authorId: author._id
        }
    ]);

    console.log("Seed completed");
    process.exit(0);
}

seed();

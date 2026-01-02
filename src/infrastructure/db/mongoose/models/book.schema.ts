import mongoose, { Schema, Document, Model, Types } from 'mongoose';
import { Book } from "../../../../domain";


export interface BookDocument extends Document {
    title: string;
    summary: string;
    publishedYear: number;
    authorId: Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;

    updatedSummary(newSummary: string): void;
    yearsSincePublished(): number;

    toDomain(): Book;
}

const BookSchema = new Schema<BookDocument>(
    {
        title: { type: String, required: true },
        summary: { type: String, default: "" },
        publishedYear: { type: Number, required: true },
        authorId: { type: Schema.Types.ObjectId, ref: "Author", required: true },
    },
    { timestamps: true }
);

BookSchema.methods.updateSummary = function (newSummary: string) {
    this.summary = newSummary;
};

BookSchema.methods.yearsSincePublished = function () {
    return new Date().getFullYear() - this.publishedYear;
};

BookSchema.virtual("isClassic").get(function () {
    return new Date().getFullYear() - this.publishedYear > 30;
});

BookSchema.virtual("titleSlug").get(function () {
    return this.title.toLocaleLowerCase().replace(/\s+/g, "-");
});

//Conversion a entidad de dominio.
BookSchema.methods.toDomain = function (): Book {
    return new Book({
        id: this._id.toString(),
        title: this.title,
        summary: this.summary,
        publishedYear: this.publishedYear,
        authorId: this.authorId.toString(),
        createdAt: this.createdAt,
        updatedAt: this.updatedAt,
    });
};

export const BookModel: Model<BookDocument> =
    mongoose.models.Book || mongoose.model<BookDocument>("Book", BookSchema);
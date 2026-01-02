import mongoose, { Schema, Document, Model } from "mongoose";
import { Author } from "../../../../domain";


const MILISECONDS_IN_A_YEAR = 365.25 * 24 * 60 * 60 * 1000;

export interface AuthorDocument extends Document {
    name: string;
    email: string;
    biography: string;
    birthDate: Date;
    createdAt: Date;
    updatedAt: Date;

    updatedBiography(newBiography: string): void;
    getShortBiography(): string;

    toDomain(): Author;
}

const AuthorSchema = new Schema<AuthorDocument>(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        biography: { type: String, default: "" },
        birthDate: { type: Date, required: true },
    },
    { timestamps: true }
);

AuthorSchema.methods.updateBiography = function (newBiography: string) {
    this.biography = newBiography;
};

AuthorSchema.methods.getShortBiography = function () {
    return this.biography.length > 50 ? this.biography.substring(0, 50) + "..." : this.biography;
};

AuthorSchema.virtual("age").get(function () {
    const timeDifference = Date.now() - this.birthDate.getTime();
    return Math.floor(timeDifference / MILISECONDS_IN_A_YEAR);
});

AuthorSchema.virtual("bookCount", {
    ref: "Book",
    localField: "_id",
    foreignField: "authorId",
    count: true,
});

//Conversion a entidad de dominio.
AuthorSchema.methods.toDomain = function (): Author {
    return new Author({
        id: this._id.toString(),
        name: this.name,
        email: this.email,
        biography: this.biography,
        birthDate: this.birthDate,
        createdAt: this.createdAt,
        updatedAt: this.updatedAt,
    });
};

export const AuthorModel: Model<AuthorDocument> =
    mongoose.models.Author || mongoose.model<AuthorDocument>("Author", AuthorSchema);
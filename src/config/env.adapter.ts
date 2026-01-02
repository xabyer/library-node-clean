import dotenv from "dotenv";
dotenv.config();

export interface EnvVars {
    MONGO_URL: string;
    MONGO_DB_NAME: string;
    PORT: number;
}

export class EnvAdapter {
    load(): EnvVars {
        return {
            MONGO_URL: `${process.env.MONGO_URL}/${process.env.MONGO_DB_NAME}` || "mongodb://localhost:27017/library",
            MONGO_DB_NAME: process.env.MONGO_DB_NAME || "library",
            PORT: Number(process.env.PORT) || 3000,
        }
    }
}
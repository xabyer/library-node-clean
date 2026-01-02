import express from "express";
import mongoose from "mongoose";
import routes from "./routes";
import { container } from "./container";

export class Server {
    private app = express();
    private port = container.env.PORT;

    constructor() {
        this.configure();
        this.routes();
    }

    private configure() {
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));
    }

    private routes() {
        this.app.use("/api/v1", routes);
    }

    async start() {
        try {
            await mongoose.connect(container.env.MONGO_URL);
            console.log("Connected to MongoDB");

            this.app.listen(this.port, () => {
                console.log(`Server running on port ${this.port}`);
            });
        } catch (err) {
            console.error("Error starting server:", err);
        }
    }
}

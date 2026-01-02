import { EnvVars } from "./env.adapter";


export class EnvConfig {
    public readonly MONGO_URL: string;
    public readonly PORT: number;
    public readonly MONGO_DB_NAME: string;

    constructor(env: EnvVars) {
        this.MONGO_URL = env.MONGO_URL;
        this.PORT = env.PORT;
        this.MONGO_DB_NAME = env.MONGO_DB_NAME;
    }
}
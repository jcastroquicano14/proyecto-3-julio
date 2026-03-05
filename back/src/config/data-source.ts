import { DataSource } from "typeorm";
import { DB_DATABASE, DB_DROP, DB_HOST, DB_LOGGING, DB_PASSWORD, DB_PORT, DB_SYNC, DB_USERNAME } from "./envs";
import { User } from "../entities/User.entity";
import { Credential } from "../entities/Credential.entity";






export const AppDataSource = new DataSource({
    type: "postgres",
    host: DB_HOST,
    port: DB_PORT,
    username: DB_USERNAME,
    password: DB_PASSWORD,
    database: DB_DATABASE,
    synchronize: DB_SYNC,
    dropSchema: DB_DROP,
    logging: DB_LOGGING,
    entities: ["src/entities/*.ts"]

})

export const UserModel = AppDataSource.getRepository(User)
export const CredentialModel = AppDataSource.getRepository(Credential)





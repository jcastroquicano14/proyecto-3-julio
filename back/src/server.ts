import express, { Application } from "express";
import router from "./routes";
import cors from "cors";
import morgan from "morgan";

const server: Application = express();

// Servidor configurado para recibir peticiones con formato JSON y usar las rutas definidas en router
// Incluso para que reciba body
server.use(express.json());
server.use(cors());
server.use(morgan("dev"));
server.use(router);

export default server;
import { Request, Response, Router } from "express";
import { getUsersController, loginUserController, getUserByIdController, registerUserController } from "../controllers/Users.Controller";
import { LoginUserDTO, RegisterUserDTO } from "../DTO/User.DTO";

const usersRouter: Router = Router();

// Router moduladizados para usuarios, con sus respectivos controladores
usersRouter.get("/", (req: Request, res: Response) => getUsersController(req, res));

// Tipamos el objeto requuest para indicarle que esperamos un parametro id de tipo string
usersRouter.get("/:id", (req: Request<{id: string}>, res: Response) => getUserByIdController(req, res));

usersRouter.post("/register", (req: Request<unknown, unknown, RegisterUserDTO>, res: Response) => registerUserController(req, res))

usersRouter.post("/login", (req: Request<unknown, unknown, LoginUserDTO>, res: Response) => loginUserController(req, res))




export default usersRouter;

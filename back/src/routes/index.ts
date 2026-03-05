import { Router } from "express";
import usersRouter from "./Users.Router";
import appointmentsRouter from "./Appointment.Router";

const router: Router = Router();

// Rutas para usuarios y citas, cada una con su propio router
router.use("/users", usersRouter);

router.use("/appointments", appointmentsRouter)

export default router;

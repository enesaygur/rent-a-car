import { Router } from "express";
import { authLimiter } from "../middlewares/rateLimit.middleware";
import { authController } from "../controllers/auth.controller";

const authRoutes = Router();

authRoutes.use(authLimiter);

authRoutes.post("/register", authController.register);
authRoutes.post("/login", authController.login);

export default authRoutes;

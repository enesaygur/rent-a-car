import express from "express";
import helmet from "helmet";
import { env } from "./config/env";
import cors from "cors";
import { errorHandler, notFoundHandler } from "./middlewares/error.middleware";
import healthRoutes from "./routes/health.routes";
import authRoutes from "./routes/auth.routes";

export const app = express();

app.use(helmet());
app.use(cors({ origin: env.corsOrigin }));
app.use(express.json());

app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

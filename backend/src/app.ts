import express from "express";
import helmet from "helmet";
import { env } from "./config/env";
import cors from "cors";
import { healthRouter } from "./controllers/health.controller";
import { errorHandler, notFoundHandler } from "./middlewares/error.middleware";

export const app = express();

app.use(helmet());
app.use(cors({ origin: env.corsOrigin }));
app.use(express.json());

app.use("/api/health", healthRouter);

app.get("/api/boom", () => {
  throw new Error("Boom!");
});

app.use(notFoundHandler);
app.use(errorHandler);

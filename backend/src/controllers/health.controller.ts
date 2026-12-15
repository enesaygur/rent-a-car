import { Router } from "express";
import { ok } from "../dtos/apiResponse";

export const healthRouter = Router();

healthRouter.get("/", (_req, res) => {
  res.json(ok("Servis çalışıyor", { status: "ok" }));
});

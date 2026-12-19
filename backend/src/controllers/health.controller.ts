import { Request, Response } from "express";
import { ok } from "../dtos/apiResponse";

export const healthController = {
  check(_req: Request, res: Response) {
    res.json(ok("Servis çalışıyor", { status: "ok" }));
  },
};

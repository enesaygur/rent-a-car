import type { Request, Response } from "express";
import { fail } from "../dtos/apiResponse";
import { rateLimit } from "express-rate-limit";

const tooManyRequest = (_req: Request, res: Response) => {
  res
    .status(429)
    .json(
      fail("Çok fazla istek gönderdiniz. Lütfen biraz sonra tekrar deneyiniz."),
    );
};

export const globalLimiter = rateLimit({
  windowMs: 60_000,
  limit: 100,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  handler: tooManyRequest,
});

export const authLimiter = rateLimit({
  windowMs: 60_000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  handler: tooManyRequest,
});

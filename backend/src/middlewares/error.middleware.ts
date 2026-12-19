import { ErrorRequestHandler, RequestHandler } from "express";
import { fail } from "../dtos/apiResponse";
import { AppError } from "../utils/appError";
import { ZodError } from "zod";

export const notFoundHandler: RequestHandler = (_req, res) => {
  res.status(404).json(fail("Kaynak bulunamadı"));
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof AppError) {
    res.status(err.statusCode).json(fail(err.message));
    return;
  }

  if (err instanceof ZodError) {
    res.status(400).json(
      fail(
        "Girdiğiniz bilgiler geçersiz.",
        err.issues.map((i) => ({
          field: i.path.join("."),
          message: i.message,
        })),
      ),
    );
    return;
  }

  if (err?.type === "entity.parse.failed") {
    res.status(400).json(fail("İstek gövdesi geçerli bir JSON değil."));
    return;
  }

  console.error(err);
  res.status(500).json(fail("Sunucu tarafında beklenmeyen bir hata oluştu"));
};

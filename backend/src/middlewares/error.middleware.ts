import { ErrorRequestHandler, RequestHandler } from "express";
import { fail } from "../dtos/apiResponse";

export const notFoundHandler: RequestHandler = (_req, res) => {
  res.status(404).json(fail("Kaynak bulunamadı"));
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  console.error(err);
  res.status(500).json(fail("Sunucu tarafında beklenmeyen bir hata oluştu"));
};

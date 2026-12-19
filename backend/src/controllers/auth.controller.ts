import { Request, Response } from "express";
import { loginSchema, registerSchema } from "../dtos/auth.dto";
import { authService } from "../services/auth.service";
import { ok } from "../dtos/apiResponse";

export const authController = {
  async register(req: Request, res: Response) {
    const dto = registerSchema.parse(req.body);
    const user = await authService.register(dto);
    res.status(201).json(ok("Kayıt işlemi başarıyla tamamlandı", user));
  },
  async login(req: Request, res: Response) {
    const dto = loginSchema.parse(req.body);
    const result = await authService.login(dto);
    res.status(200).json(ok("Giriş başarılı", result));
  },
};

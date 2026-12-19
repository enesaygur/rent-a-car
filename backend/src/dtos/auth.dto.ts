import { z } from "zod";

const name = z
  .string()
  .trim()
  .min(1, "Bu alan zorunludur")
  .max(50, "En fazla 50 karakter girebilirsiniz");

const email = z
  .string()
  .trim()
  .toLowerCase()
  .email("Geçerli bir email adresi girin")
  .max(100, "E-posta en fazla 100 karakter olabilir.");

export const registerSchema = z.object({
  firstName: name,
  lastName: name,
  email,
  password: z
    .string()
    .min(8, "Şifre en az 8 karakter olmalıdır")
    .max(128, "Şifre en fazla 128 karakter olmalıdır")
    .regex(/[A-Z]/, "Şifre en az bir büyük harf içermelidir")
    .regex(/[a-z]/, "Şifre en az bir küçük harf içermelidir")
    .regex(/[0-9]/, "Şifre en az bir rakam içermelidir")
    .regex(/[^A-Za-z0-9]/, "Şifre en az bir özel karakter içermelidir"),
});

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Şifre zorunludur").max(128),
});

export type RegisterDto = z.infer<typeof registerSchema>;
export type LoginDto = z.infer<typeof loginSchema>;

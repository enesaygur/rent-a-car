import { argon2id, hash, verify } from "argon2";
import { LoginDto, RegisterDto } from "../dtos/auth.dto";
import { userReposity } from "../repositories/user.repository";
import { AppError } from "../utils/appError";
import jwt from "jsonwebtoken";
import { env } from "../config/env";

const REGISTER_FAILED =
  "Kayıt işlemi tamamlanamadı. Lütfen girdiğiniz bilgileri kontrol ediniz.";

const LOGIN_FAILED =
  "Giriş bilgileri doğrulanamadı. Lütfen e-posta ve şifrenizi kontrol ediniz.";

let dummyHash: Promise<string> | undefined;
const getDummyHash = () =>
  (dummyHash ??= hash("dummy-password-never-used", { type: argon2id }));

const normalizeEmail = (email: string) => email.trim().toLowerCase();

function isUniqueViolation(err: unknown): boolean {
  return (
    typeof err === "object" &&
    err !== null &&
    "code" in err &&
    err.code === "P2002"
  );
}

export const authService = {
  async register(dto: RegisterDto) {
    const email = normalizeEmail(dto.email);
    const passwordHash = await hash(dto.password, { type: argon2id });

    const existing = await userReposity.findByEmail(email);
    if (existing) throw new AppError(400, REGISTER_FAILED);

    try {
      return await userReposity.create({
        firstName: dto.firstName,
        lastName: dto.lastName,
        email,
        passwordHash,
      });
    } catch (err) {
      if (isUniqueViolation(err)) throw new AppError(400, REGISTER_FAILED);
      throw err;
    }
  },

  async login(dto: LoginDto) {
    const user = await userReposity.findByEmail(normalizeEmail(dto.email));

    const hashToCheck = user?.passwordHash ?? (await getDummyHash());
    const passwordOK = await verify(hashToCheck, dto.password);

    if (!user || !passwordOK) throw new AppError(401, LOGIN_FAILED);

    const token = jwt.sign({ role: user.role }, env.jwtSecret, {
      algorithm: "HS256",
      subject: user.uuid,
      expiresIn: env.jwtExpiresInSeconds,
    });

    return { token, expiresIn: env.jwtExpiresInSeconds };
  },
};

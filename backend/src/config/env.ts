import "dotenv/config";

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing env variable: ${name}`);
  return value;
}

function requiredSecret(name: string, minLength: number): string {
  const value = required(name);
  if (value.length < minLength) {
    throw new Error(`${name} en az ${minLength} karakter olmalı`);
  }
  return value;
}

export const env = {
  port: Number(process.env.PORT ?? 3000),
  corsOrigin: required("CORS_ORIGIN"),
  databaseUrl: required("DATABASE_URL"),
  jwtSecret: requiredSecret("JWT_SECRET", 32),
  jwtExpiresInSeconds: Number(process.env.JWT_EXPIRES_IN_SECONDS ?? 3600),
  isProduction: process.env.NODE_ENV === "production",
};

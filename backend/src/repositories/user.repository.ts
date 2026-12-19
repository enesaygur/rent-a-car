import { prisma } from "../config/prisma";

export const userReposity = {
  findByEmail: (email: string) => prisma.user.findUnique({ where: { email } }),

  create: (data: {
    firstName: string;
    lastName: string;
    email: string;
    passwordHash: string;
  }) =>
    prisma.user.create({
      data,
      select: { uuid: true, firstName: true, lastName: true, email: true },
    }),
};

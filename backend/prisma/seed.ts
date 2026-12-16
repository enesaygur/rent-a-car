import { argon2id, hash } from "argon2";
import { env } from "../src/config/env";
import { prisma } from "../src/config/prisma";

const ADMIN = { email: "admin@rentacar.local", password: "Admin123!Dev" };
const CUSTOMER = {
  email: "customer@rentacar.local",
  password: "Customer123!Dev",
};

const catalog = [
  { brand: "Toyota", models: ["Corolla", "Yaris"] },
  { brand: "Renault", models: ["Clio", "Megane"] },
  { brand: "BMW", models: ["320i", "X1"] },
] as const;

const cars = [
  {
    brand: "Toyota",
    model: "Corolla",
    plate: "34ABC123",
    modelYear: 2022,
    dailyPrice: "1500.00",
    fuelType: "Hybrid",
    transmissionType: "Automatic",
  },
  {
    brand: "Toyota",
    model: "Yaris",
    plate: "06DEF456",
    modelYear: 2021,
    dailyPrice: "1100.00",
    fuelType: "Gasoline",
    transmissionType: "Manual",
  },
  {
    brand: "Renault",
    model: "Clio",
    plate: "35GHJ789",
    modelYear: 2023,
    dailyPrice: "1000.00",
    fuelType: "Diesel",
    transmissionType: "Manual",
  },
  {
    brand: "Renault",
    model: "Megane",
    plate: "16KLM012",
    modelYear: 2022,
    dailyPrice: "1300.00",
    fuelType: "Diesel",
    transmissionType: "Automatic",
  },
  {
    brand: "BMW",
    model: "320i",
    plate: "34NPR345",
    modelYear: 2023,
    dailyPrice: "2800.00",
    fuelType: "Gasoline",
    transmissionType: "Automatic",
  },
  {
    brand: "BMW",
    model: "X1",
    plate: "07STV678",
    modelYear: 2024,
    dailyPrice: "3500.00",
    fuelType: "Electric",
    transmissionType: "Automatic",
  },
] as const;

async function main() {
  if (env.isProduction) {
    throw new Error("Seed production ortamında çalıştırılamaz.");
  }

  await prisma.user.upsert({
    where: { email: ADMIN.email },
    update: {},
    create: {
      firstName: "Admin",
      lastName: "User",
      email: ADMIN.email,
      passwordHash: await hash(ADMIN.password, { type: argon2id }),
      role: "Admin",
    },
  });

  await prisma.user.upsert({
    where: { email: CUSTOMER.email },
    update: {},
    create: {
      firstName: "Demo",
      lastName: "Customer",
      email: CUSTOMER.email,
      passwordHash: await hash(CUSTOMER.password, { type: argon2id }),
      drivingLicenseNumber: "A123456",
      licenseIssueDate: new Date("2020-01-15"),
    },
  });

  const modelIds = new Map<string, number>();
  for (const { brand, models } of catalog) {
    const b = await prisma.brand.upsert({
      where: { name: brand },
      update: {},
      create: { name: brand },
    });
    for (const name of models) {
      const existing = await prisma.carModel.findFirst({
        where: { brandId: b.id, name },
      });
      const m =
        existing ??
        (await prisma.carModel.create({ data: { brandId: b.id, name } }));
      modelIds.set(`${brand}/${name}`, m.id);
    }
  }

  for (const { brand, model, ...car } of cars) {
    const modelId = modelIds.get(`${brand}/${model}`);
    if (!modelId) throw new Error(`Model bulunamadı: ${brand} ${model}`);
    await prisma.car.upsert({
      where: { plate: car.plate },
      update: {},
      create: { ...car, modelId },
    });
  }

  console.log("Seed tamamlandı.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());

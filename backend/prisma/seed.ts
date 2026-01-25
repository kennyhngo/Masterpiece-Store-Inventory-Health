import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { env } from "prisma/config";

const adapter = new PrismaPg({
  connectionString: env("DATABASE_URL")
});
const prisma = new PrismaClient({ adapter });

async function main() {
  // Clear existing data
  await prisma.inventoryCount.deleteMany();
  await prisma.product.deleteMany();
  await prisma.store.deleteMany();

  // Create stores
  const mainStore = await prisma.store.create({
    data: { name: "Grand Rapids - HQ Store" }
  });
  const smallStore = await prisma.store.create({
    data: { name: "Detroit - Downtown" }
  });

  // Create products
  const products = await prisma.product.createMany({
    data: [
      { name: "Red Rose", parLevel: 35 },
      { name: "Seasonal Arrangement", parLevel: 15 },
      { name: "Tulip", parLevel: 60 },
      { name: "Succulent Pot", parLevel: 10 },
    ]
  });

  const allProducts = await prisma.product.findMany();
  const stores = [mainStore, smallStore];
  const today = new Date();

  for (let day = 0; day < 7; ++day) {
    const date = new Date(today);
    date.setDate(today.getDate() - day);

    for (const store of stores) {
      for (const product of allProducts) {
        // Randomize quantity
        const deviation = Math.floor(product.parLevel * 0.5);
        const base = product.parLevel;
        const quantity = Math.max(
          0,
          base - deviation + Math.floor(Math.random() * deviation * 2)
        );

        await prisma.inventoryCount.create({
          data: {
            storeId: store.id,
            productId: product.id,
            date,
            quantity: quantity
          }
        });
      }
    }
  }

}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect);

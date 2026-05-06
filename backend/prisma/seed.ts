import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const categories = [
  { name: 'Electronics', slug: 'electronics' },
  { name: 'Vehicles', slug: 'vehicles' },
  { name: 'Real Estate', slug: 'real-estate' },
  { name: 'Party Supplies', slug: 'party-supplies' },
  { name: 'Furniture', slug: 'furniture' },
  { name: 'Tools & Equipment', slug: 'tools-equipment' },
  { name: 'Clothing & Accessories', slug: 'clothing-accessories' },
  { name: 'Sports & Outdoors', slug: 'sports-outdoors' },
];

async function main() {
  console.log('Seeding categories...');

  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: {},
      create: category,
    });
  }

  console.log(`Seeded ${categories.length} categories.`);
}

main()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

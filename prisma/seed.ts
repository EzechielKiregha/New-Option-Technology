import { prisma } from "@/lib/prisma";
import { hash } from "bcryptjs";

const categories = [
  { name: "Brand-New Smartphones", slug: "brand-new-smartphones" },
  { name: "Pre-Owned Smartphones", slug: "pre-owned-smartphones" },
  { name: "Mobile Accessories", slug: "mobile-accessories" },
];

async function main() {
  const adminPassword = await hash("admin123", 12);
  await prisma.user.upsert({
    where: { phone: "+250 788 790 756" },
    update: { password: adminPassword, name: "New Option Technology Admin", email: "admin@newoptiontech.rw" },
    create: { name: "New Option Technology Admin", phone: "+250 788 790 756", email: "admin@newoptiontech.rw", password: adminPassword, role: "ADMIN" },
  });
  for (const category of categories) await prisma.category.upsert({ where: { slug: category.slug }, update: category, create: category });
}

main().finally(async () => { await prisma.$disconnect(); });

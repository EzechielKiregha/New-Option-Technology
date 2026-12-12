import { prisma } from "@/lib/prisma";
import { hash } from "bcryptjs";

const categories = [
  { name: "Brand-New Smartphones", slug: "brand-new-smartphones" },
  { name: "Pre-Owned Smartphones", slug: "pre-owned-smartphones" },
  { name: "Tablets", slug: "tablets" },
  { name: "Laptops & Computers", slug: "laptops-computers" },
  { name: "Mobile Accessories", slug: "mobile-accessories" },
  { name: "Audio & Headphones", slug: "audio-headphones" },
  { name: "Smartwatches & Wearables", slug: "smartwatches-wearables" },
  { name: "Chargers & Power Banks", slug: "chargers-power-banks" },
];

// Demo inventory for development. Prices are sample RWF values and should be
// replaced with confirmed store prices before using this catalog in production.
const products = [
  {
    name: "Apple iPhone 17 Pro Max",
    slug: "apple-iphone-17-pro-max-demo",
    description: "Demo listing for a brand-new iPhone 17 Pro Max. Confirm color, storage, and live availability with the store.",
    price: 2700000,
    costPrice: 2400000,
    stock: 4,
    sku: "DEMO-PHN-001",
    images: ["https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=1000&q=85"],
    videoUrl: null,
    categorySlug: "brand-new-smartphones",
  },
  {
    name: "Google Pixel 7 (Pre-Owned)",
    slug: "google-pixel-7-preowned-demo",
    description: "Demo listing for a pre-owned Google Pixel 7. Device condition and availability must be confirmed in store.",
    price: 320000,
    costPrice: 250000,
    stock: 3,
    sku: "DEMO-USED-001",
    images: ["https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1000&q=85"],
    videoUrl: null,
    categorySlug: "pre-owned-smartphones",
  },
  {
    name: "Samsung Galaxy Tab A9+ (Demo)",
    slug: "samsung-galaxy-tab-a9-plus-demo",
    description: "Sample tablet listing for testing the New Option Tech catalog and checkout flow.",
    price: 420000,
    costPrice: 340000,
    stock: 5,
    sku: "DEMO-TAB-001",
    images: ["https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1000&q=85"],
    videoUrl: null,
    categorySlug: "tablets",
  },
  {
    name: "Lenovo ThinkPad T480 (Demo)",
    slug: "lenovo-thinkpad-t480-demo",
    description: "Sample laptop listing for development. Confirm specifications and condition before purchase.",
    price: 450000,
    costPrice: 360000,
    stock: 2,
    sku: "DEMO-LAP-001",
    images: ["https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=85"],
    videoUrl: null,
    categorySlug: "laptops-computers",
  },
  {
    name: "20W USB-C Fast Charger (Demo)",
    slug: "20w-usb-c-fast-charger-demo",
    description: "Sample USB-C wall charger listing for testing accessories and in-store sales.",
    price: 18000,
    costPrice: 10000,
    stock: 15,
    sku: "DEMO-ACC-001",
    images: ["https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=1000&q=85"],
    videoUrl: null,
    categorySlug: "mobile-accessories",
  },
  {
    name: "Wireless Bluetooth Headphones (Demo)",
    slug: "wireless-bluetooth-headphones-demo",
    description: "Sample wireless headphones listing. Check color and availability with the shop before ordering.",
    price: 45000,
    costPrice: 28000,
    stock: 8,
    sku: "DEMO-AUD-001",
    images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=85"],
    videoUrl: null,
    categorySlug: "audio-headphones",
  },
  {
    name: "Bluetooth Smartwatch (Demo)",
    slug: "bluetooth-smartwatch-demo",
    description: "Sample smartwatch listing for development and POS testing.",
    price: 65000,
    costPrice: 40000,
    stock: 6,
    sku: "DEMO-WAT-001",
    images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85"],
    videoUrl: null,
    categorySlug: "smartwatches-wearables",
  },
  {
    name: "20,000 mAh Power Bank (Demo)",
    slug: "20000mah-power-bank-demo",
    description: "Sample high-capacity power bank listing for testing product cards, cart, and checkout.",
    price: 35000,
    costPrice: 22000,
    stock: 10,
    sku: "DEMO-PWR-001",
    images: ["https://images.unsplash.com/photo-1609592806596-b43bada52e6d?auto=format&fit=crop&w=1000&q=85"],
    videoUrl: null,
    categorySlug: "chargers-power-banks",
  },
];

async function main() {
  const adminPassword = await hash("admin123", 12);
  await prisma.user.upsert({
    where: { phone: "+250 788 790 756" },
    update: {
      password: adminPassword,
      name: "New Option Technology Admin",
      email: "admin@newoptiontech.rw",
    },
    create: {
      name: "New Option Technology Admin",
      phone: "+250 788 790 756",
      email: "admin@newoptiontech.rw",
      password: adminPassword,
      role: "ADMIN",
    },
  });

  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: category,
      create: category,
    });
  }

  for (const product of products) {
    const { categorySlug, ...productData } = product;
    const category = await prisma.category.findUniqueOrThrow({
      where: { slug: categorySlug },
    });

    await prisma.product.upsert({
      where: { slug: product.slug },
      update: { ...productData, categoryId: category.id },
      create: { ...productData, categoryId: category.id },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });

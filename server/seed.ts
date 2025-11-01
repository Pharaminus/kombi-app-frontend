import { db } from "./db";
import { 
  categories, sellers, products, users,
  addresses, paymentMethods
} from "../shared/dbSchema";
import bcrypt from "bcrypt";

async function seed() {
  console.log("🌱 Seeding database...");

  // Create categories
  const categoriesData = await db.insert(categories).values([
    {
      id: "cat-1",
      name: "Fruits & Légumes",
      slug: "fruits-legumes",
      description: "Produits frais de nos plantations",
      image: "🥬"
    },
    {
      id: "cat-2",
      name: "Viandes & Poissons",
      slug: "viandes-poissons",
      description: "Qualité supérieure",
      image: "🐟"
    },
    {
      id: "cat-3",
      name: "Produits Laitiers",
      slug: "produits-laitiers",
      description: "Fromages et dérivés",
      image: "🥛"
    },
    {
      id: "cat-4",
      name: "Épicerie",
      slug: "epicerie",
      description: "Produits secs et conserves",
      image: "🛒"
    }
  ]).returning();

  console.log("✅ Categories created");

  // Create seller
  const [seller] = await db.insert(sellers).values({
    id: "seller-1",
    name: "KOM-B Fermes",
    logo: "https://via.placeholder.com/150",
    rating: 4.8,
    totalSales: 15420,
    verified: true
  }).returning();

  console.log("✅ Seller created");

  // Create products
  const productsData = await db.insert(products).values([
    // Fruits & Légumes
    {
      name: "Tomates Bio",
      slug: "tomates-bio",
      description: "Tomates fraîches de nos fermes biologiques. Idéales pour salades et sauces.",
      price: 2500,
      comparePrice: 3000,
      stock: 150,
      sku: "KMB-TOM-001",
      images: [{id: "1", url: "/products/tomate.jpg", alt: "Tomates Bio", is_primary: true}],
      categoryId: "cat-1",
      sellerId: "seller-1",
      rating: 4.5,
      reviewCount: 45,
      specifications: { "Origine": "Locale", "Type": "Bio", "Poids": "1 kg" }
    },
    {
      name: "Avocats Premium",
      slug: "avocats-premium",
      description: "Avocats mûrs à point, riches en nutriments. Parfaits pour vos salades.",
      price: 3500,
      stock: 80,
      sku: "KMB-AVO-001",
      images: [{id: "2", url: "/products/avocat.jpg", alt: "Avocats", is_primary: true}],
      categoryId: "cat-1",
      sellerId: "seller-1",
      rating: 4.8,
      reviewCount: 67
    },
    {
      name: "Carottes Fraîches",
      slug: "carottes-fraiches",
      description: "Carottes croquantes et sucrées, cultivées sans pesticides.",
      price: 1500,
      stock: 200,
      sku: "KMB-CAR-001",
      images: [{id: "3", url: "/products/carotte.jpg", alt: "Carottes", is_primary: true}],
      categoryId: "cat-1",
      sellerId: "seller-1",
      rating: 4.3,
      reviewCount: 28
    },
    {
      name: "Mangues Juteuses",
      slug: "mangues-juteuses",
      description: "Mangues sucrées et parfumées, importées directement des vergers.",
      price: 4000,
      comparePrice: 4500,
      stock: 60,
      sku: "KMB-MAN-001",
      images: [{id: "4", url: "/products/mangue.jpg", alt: "Mangues", is_primary: true}],
      categoryId: "cat-1",
      sellerId: "seller-1",
      rating: 4.9,
      reviewCount: 89
    },
    // Viandes & Poissons
    {
      name: "Poulet Fermier",
      slug: "poulet-fermier",
      description: "Poulet élevé en plein air, alimentation naturelle. Viande tendre et savoureuse.",
      price: 12000,
      stock: 35,
      sku: "KMB-POU-001",
      images: [{id: "5", url: "/products/poulet.jpg", alt: "Poulet Fermier", is_primary: true}],
      categoryId: "cat-2",
      sellerId: "seller-1",
      rating: 4.7,
      reviewCount: 52,
      specifications: { "Élevage": "Plein air", "Poids": "1.5 kg", "Origine": "Locale" }
    },
    {
      name: "Poisson Tilapia Frais",
      slug: "tilapia-frais",
      description: "Tilapia fraîchement pêché, riche en protéines et faible en gras.",
      price: 8000,
      stock: 25,
      sku: "KMB-TIL-001",
      images: [{id: "6", url: "/products/tilapia.jpg", alt: "Tilapia", is_primary: true}],
      categoryId: "cat-2",
      sellerId: "seller-1",
      rating: 4.6,
      reviewCount: 34
    },
    {
      name: "Bœuf Haché",
      slug: "boeuf-hache",
      description: "Bœuf haché de qualité supérieure, 100% viande fraîche.",
      price: 15000,
      stock: 40,
      sku: "KMB-BOE-001",
      images: [{id: "7", url: "/products/boeuf.jpg", alt: "Bœuf Haché", is_primary: true}],
      categoryId: "cat-2",
      sellerId: "seller-1",
      rating: 4.8,
      reviewCount: 78
    },
    // Produits Laitiers
    {
      name: "Lait Frais Bio",
      slug: "lait-frais-bio",
      description: "Lait de vache bio, pasteurisé. Riche en calcium et vitamines.",
      price: 2000,
      stock: 120,
      sku: "KMB-LAI-001",
      images: [{id: "8", url: "/products/lait.jpg", alt: "Lait", is_primary: true}],
      categoryId: "cat-3",
      sellerId: "seller-1",
      rating: 4.5,
      reviewCount: 41,
      specifications: { "Volume": "1L", "Type": "Bio", "Origine": "Locale" }
    },
    {
      name: "Fromage Local",
      slug: "fromage-local",
      description: "Fromage artisanal à pâte molle, affiné 3 mois.",
      price: 5000,
      stock: 45,
      sku: "KMB-FRO-001",
      images: [{id: "9", url: "/products/fromage.jpg", alt: "Fromage", is_primary: true}],
      categoryId: "cat-3",
      sellerId: "seller-1",
      rating: 4.9,
      reviewCount: 62
    },
    {
      name: "Yaourt Nature",
      slug: "yaourt-nature",
      description: "Yaourt nature artisanal, sans sucres ajoutés. Pack de 4.",
      price: 3000,
      stock: 90,
      sku: "KMB-YAO-001",
      images: [{id: "10", url: "/products/yaourt.jpg", alt: "Yaourt", is_primary: true}],
      categoryId: "cat-3",
      sellerId: "seller-1",
      rating: 4.4,
      reviewCount: 35
    },
    // Épicerie
    {
      name: "Riz Basmati",
      slug: "riz-basmati",
      description: "Riz basmati de qualité supérieure, grains longs. Sac de 5kg.",
      price: 8500,
      stock: 100,
      sku: "KMB-RIZ-001",
      images: [{id: "11", url: "/products/riz.jpg", alt: "Riz Basmati", is_primary: true}],
      categoryId: "cat-4",
      sellerId: "seller-1",
      rating: 4.6,
      reviewCount: 58,
      specifications: { "Poids": "5 kg", "Origine": "Importé", "Type": "Basmati" }
    },
    {
      name: "Huile d'Olive Extra Vierge",
      slug: "huile-olive",
      description: "Huile d'olive extra vierge pressée à froid. Bouteille de 1L.",
      price: 12000,
      stock: 55,
      sku: "KMB-HUI-001",
      images: [{id: "12", url: "/products/huile.jpg", alt: "Huile d'Olive", is_primary: true}],
      categoryId: "cat-4",
      sellerId: "seller-1",
      rating: 4.9,
      reviewCount: 73
    },
    {
      name: "Pâtes Italiennes",
      slug: "pates-italiennes",
      description: "Pâtes artisanales italiennes, semoule de blé dur. Pack de 500g.",
      price: 2500,
      stock: 150,
      sku: "KMB-PAT-001",
      images: [{id: "13", url: "/products/pates.jpg", alt: "Pâtes", is_primary: true}],
      categoryId: "cat-4",
      sellerId: "seller-1",
      rating: 4.7,
      reviewCount: 46
    },
    {
      name: "Café Arabica Moulu",
      slug: "cafe-arabica",
      description: "Café 100% arabica, torréfaction artisanale. Paquet de 250g.",
      price: 6000,
      stock: 70,
      sku: "KMB-CAF-001",
      images: [{id: "14", url: "/products/cafe.jpg", alt: "Café", is_primary: true}],
      categoryId: "cat-4",
      sellerId: "seller-1",
      rating: 4.8,
      reviewCount: 91
    }
  ]).returning();

  console.log(`✅ ${productsData.length} products created`);

  // Create demo user
  const hashedPassword = await bcrypt.hash("demo123", 10);
  const [user] = await db.insert(users).values({
    email: "demo@komb.com",
    password: hashedPassword,
    firstName: "Jean",
    lastName: "Dupont",
    phone: "+237 690 000 000"
  }).returning();

  console.log("✅ Demo user created (email: demo@komb.com, password: demo123)");

  // Create address for demo user
  await db.insert(addresses).values({
    userId: user.id,
    street: "123 Avenue de la Liberté",
    city: "Douala",
    state: "Littoral",
    postalCode: "99999",
    country: "Cameroun",
    isDefault: true
  });

  console.log("✅ Address created");

  // Create payment method for demo user
  await db.insert(paymentMethods).values({
    userId: user.id,
    type: "card",
    lastFour: "4242",
    brand: "Visa",
    isDefault: true
  });

  console.log("✅ Payment method created");

  console.log("\n🎉 Database seeded successfully!");
  console.log("📧 Demo user: demo@komb.com");
  console.log("🔑 Password: demo123");
  
  process.exit(0);
}

seed().catch((error) => {
  console.error("❌ Error seeding database:", error);
  process.exit(1);
});

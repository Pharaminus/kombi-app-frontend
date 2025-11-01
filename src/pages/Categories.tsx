import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const categories = [
  {
    id: "fruits-legumes",
    name: "Fruits & Légumes",
    description: "Produits frais de nos plantations",
    icon: "🥬",
    count: 150,
  },
  {
    id: "viandes-poissons",
    name: "Viandes & Poissons",
    description: "Produits de qualité supérieure",
    icon: "🐟",
    count: 85,
  },
  {
    id: "produits-laitiers",
    name: "Produits Laitiers",
    description: "Lait, fromages et dérivés",
    icon: "🥛",
    count: 45,
  },
  {
    id: "epicerie",
    name: "Épicerie",
    description: "Produits secs et conserves",
    icon: "🛒",
    count: 200,
  },
  {
    id: "boissons",
    name: "Boissons",
    description: "Jus, sodas et boissons chaudes",
    icon: "🧃",
    count: 95,
  },
  {
    id: "hygiene-beaute",
    name: "Hygiène & Beauté",
    description: "Soins personnels",
    icon: "🧴",
    count: 120,
  },
];

export default function Categories() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Catégories</h1>
        <p className="text-muted-foreground">
          Explorez nos différentes catégories de produits
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/products?category=${category.id}`}
            data-testid={`category-${category.id}`}
          >
            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
              <CardHeader>
                <div className="text-5xl mb-3">{category.icon}</div>
                <CardTitle>{category.name}</CardTitle>
                <CardDescription>{category.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {category.count} produits disponibles
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

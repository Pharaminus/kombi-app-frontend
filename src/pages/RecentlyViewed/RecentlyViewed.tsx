import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard, Product } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Clock, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const mockRecentlyViewed: Product[] = [
  {
    id: "1",
    name: "Cageot de tomates",
    image: "https://images.unsplash.com/photo-1546470427-227c6933e884?w=400&h=400&fit=crop",
    price: 2500,
    seller: "La Ferme Du Soleil Levant",
  },
  {
    id: "2",
    name: "Arachide",
    image: "https://images.unsplash.com/photo-1585353225822-e80e94ce3b20?w=400&h=400&fit=crop",
    price: 2700,
    seller: "La Ferme Du Soleil Levant",
  },
  {
    id: "3",
    name: "Pomme de terre",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=400&fit=crop",
    price: 3000,
    seller: "La Ferme Du Soleil Levant",
  },
  {
    id: "4",
    name: "Manioc",
    image: "https://images.unsplash.com/photo-1601039641847-7857b994d704?w=400&h=400&fit=crop",
    priceRange: "2500 - 3000",
    seller: "La Ferme Du Soleil Levant",
  },
];

export default function RecentlyViewed() {
  const navigate = useNavigate();
  const [items, setItems] = useState(mockRecentlyViewed);

  const clearHistory = () => {
    setItems([]);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 bg-secondary/30">
          <div className="container px-4 py-12">
            <Card className="max-w-2xl mx-auto p-12 text-center">
              <div className="flex flex-col items-center gap-6">
                <div className="h-32 w-32 rounded-full bg-orange-100 flex items-center justify-center">
                  <Clock className="h-16 w-16 text-orange-500" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-2">Aucun historique</h2>
                  <p className="text-muted-foreground">
                    Vous n'avez pas encore consulté de produits
                  </p>
                </div>
                <Button size="lg" asChild className="mt-4">
                  <a href="/products">Découvrir les produits</a>
                </Button>
              </div>
            </Card>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-secondary/30">
        <div className="container px-4 py-6">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-3xl font-bold flex items-center gap-2">
                  <Clock className="h-8 w-8 text-orange-500" />
                  Consultés récemment
                </h1>
                <p className="text-muted-foreground mt-1">
                  {items.length} {items.length > 1 ? "produits" : "produit"}
                </p>
              </div>
            </div>
            <Button variant="outline" onClick={clearHistory} className="gap-2">
              <Trash2 className="h-4 w-4" />
              Effacer l'historique
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

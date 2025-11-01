import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard, Product } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, ArrowLeft, ShoppingCart } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const mockWishlistItems: Product[] = [
  {
    id: "1",
    name: "Cageot de tomates",
    image: "https://images.unsplash.com/photo-1546470427-227c6933e884?w=400&h=400&fit=crop",
    price: 2500,
    seller: "La Ferme Du Soleil Levant",
    isNew: true,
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
    isNew: true,
  },
  {
    id: "4",
    name: "Manioc",
    image: "https://images.unsplash.com/photo-1601039641847-7857b994d704?w=400&h=400&fit=crop",
    priceRange: "2500 - 3000",
    seller: "La Ferme Du Soleil Levant",
  },
  {
    id: "5",
    name: "Piment",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=400&fit=crop",
    price: 2700,
    seller: "La Ferme Du Soleil Levant",
  },
  {
    id: "6",
    name: "Carottes",
    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=400&fit=crop",
    price: 3000,
    seller: "La Ferme Du Soleil Levant",
  },
];

export default function Wishlist() {
  const [wishlistItems, setWishlistItems] = useState<Product[]>(mockWishlistItems);
  const navigate = useNavigate();

  const removeFromWishlist = (id: string) => {
    setWishlistItems((items) => items.filter((item) => item.id !== id));
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 bg-secondary/30">
          <div className="container px-4 py-12">
            <Card className="max-w-2xl mx-auto p-12 text-center">
              <div className="flex flex-col items-center gap-6">
                <div className="h-32 w-32 rounded-full bg-orange-100 flex items-center justify-center">
                  <Heart className="h-16 w-16 text-orange-500" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-2">Votre liste de souhaits est vide</h2>
                  <p className="text-muted-foreground">
                    Explorez nos produits et ajoutez vos favoris
                  </p>
                </div>
                <Button size="lg" asChild className="mt-4">
                  <Link to="/products">
                    Découvrir les produits
                  </Link>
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
                  <Heart className="h-8 w-8 text-orange-500" />
                  Liste de souhaits
                </h1>
                <p className="text-muted-foreground mt-1">
                  {wishlistItems.length} {wishlistItems.length > 1 ? "articles" : "article"}
                </p>
              </div>
            </div>
            <Button variant="outline" asChild>
              <Link to="/cart">
                <ShoppingCart className="h-5 w-5 mr-2" />
                Voir le panier
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {wishlistItems.map((product) => (
              <div key={product.id} className="relative">
                <ProductCard product={product} />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 bg-white/90 hover:bg-white shadow-lg z-10"
                  onClick={() => removeFromWishlist(product.id)}
                >
                  <Heart className="h-5 w-5 fill-orange-500 text-orange-500" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

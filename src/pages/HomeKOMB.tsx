import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, ChevronLeft, Heart, ShoppingCart, Menu } from "lucide-react";
import { Link } from "react-router-dom";

const categories = [
  { name: "Recommander", hasSubmenu: false },
  { name: "Produits agricoles", hasSubmenu: true },
  { name: "Produits d'élevage", hasSubmenu: false },
  { name: "Produits halieutiques", hasSubmenu: false },
  { name: "Condiments et épices", hasSubmenu: true },
  { name: "Produits transformés", hasSubmenu: true },
];

const offresJour = [
  {
    id: 1,
    name: "Cageot de tomates",
    seller: "La Ferme Du Soleil Levant",
    price: "2500 FCFA",
    image: "/api/placeholder/200/200",
    isNew: true,
  },
  {
    id: 2,
    name: "Cageot de tomates",
    seller: "La Ferme Du Soleil Levant",
    price: "2500 FCFA",
    image: "/api/placeholder/200/200",
    isNew: false,
  },
  {
    id: 3,
    name: "Carottes",
    seller: "La Ferme Du Soleil Levant",
    price: "2500 - 3000 FCFA",
    image: "/api/placeholder/200/200",
    isNew: false,
  },
  {
    id: 4,
    name: "Cageot de tomates",
    seller: "La Ferme Du Soleil Levant",
    price: "2500 FCFA",
    image: "/api/placeholder/200/200",
    isNew: false,
  },
];

const recommandes = [
  {
    id: 1,
    name: "Arachide",
    seller: "La Ferme Du Soleil Levant",
    price: "2700 - 3500 FCFA",
    image: "/api/placeholder/200/200",
    isNew: true,
  },
  {
    id: 2,
    name: "Pomme de terre",
    seller: "La Ferme Du Soleil Levant",
    price: "2700 FCFA",
    image: "/api/placeholder/200/200",
    isNew: true,
  },
  {
    id: 3,
    name: "Manioc",
    seller: "La Ferme Du Soleil Levant",
    price: "3000 FCFA",
    image: "/api/placeholder/200/200",
    isNew: false,
  },
  {
    id: 4,
    name: "Piment",
    seller: "La Ferme Du Soleil Levant",
    price: "2700 - 3500 FCFA",
    image: "/api/placeholder/200/200",
    isNew: true,
  },
];

export default function HomeKOMB() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % 3);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + 3) % 3);
  };

  return (
    <div className="min-h-screen bg-gray-50" data-testid="home-komb">
      <div className="flex">
        {/* Sidebar Catégories */}
        <aside
          className={`${
            sidebarOpen ? "w-64" : "w-0"
          } bg-white border-r transition-all duration-300 overflow-hidden`}
          data-testid="sidebar-categories"
        >
          <div className="p-4 bg-orange-500 text-white font-semibold flex items-center gap-2">
            <Menu className="h-5 w-5" />
            Catégories
          </div>
          <nav className="p-4 space-y-1">
            {categories.map((category, index) => (
              <button
                key={index}
                className="w-full text-left px-4 py-3 hover:bg-gray-100 rounded flex items-center justify-between group"
                data-testid={`category-${category.name.toLowerCase().replace(/\s/g, "-")}`}
              >
                <span className="text-gray-700">{category.name}</span>
                {category.hasSubmenu && (
                  <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-gray-600" />
                )}
              </button>
            ))}
          </nav>
        </aside>

        {/* Contenu principal */}
        <main className="flex-1">
          {/* Hero Banner */}
          <section className="relative bg-gradient-to-r from-yellow-400 to-yellow-500 overflow-hidden" data-testid="hero-banner">
            <div className="container mx-auto px-6 py-12 flex items-center justify-between">
              <div className="max-w-xl text-white">
                <h1 className="text-5xl font-bold mb-4" data-testid="text-hero-title">
                  De la plantation à<br />votre table
                </h1>
                <p className="text-xl mb-6 opacity-90">en toute simplicité</p>
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-white text-orange-500 hover:bg-gray-100"
                  data-testid="button-discover-products"
                >
                  Découvrir nos produits
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </div>

              {/* Image carousel */}
              <div className="relative w-96 h-64 hidden md:block">
                <img
                  src="/api/placeholder/400/300"
                  alt="Fresh produce"
                  className="rounded-lg shadow-2xl object-cover w-full h-full"
                />
                <button
                  onClick={prevSlide}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full hover:bg-white"
                  data-testid="button-slide-prev"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full hover:bg-white"
                  data-testid="button-slide-next"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Slide indicators */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {[0, 1, 2].map((index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full transition-all ${
                    currentSlide === index ? "w-8 bg-white" : "w-2 bg-white/50"
                  }`}
                  data-testid={`slide-indicator-${index}`}
                />
              ))}
            </div>
          </section>

          {/* Offre du jour */}
          <section className="container mx-auto px-6 py-12" data-testid="section-offre-jour">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900" data-testid="text-section-title-offre">
                  Offre du jour
                </h2>
                <p className="text-gray-600">Profitez de nos meilleures offres</p>
              </div>
              <Link to="/products" className="text-orange-500 hover:text-orange-600 flex items-center gap-1" data-testid="link-voir-tout-offre">
                Voir tout <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {offresJour.map((product) => (
                <Card
                  key={product.id}
                  className="group hover:shadow-xl transition-shadow cursor-pointer"
                  data-testid={`product-card-offre-${product.id}`}
                >
                  <CardContent className="p-0">
                    <div className="relative">
                      {product.isNew && (
                        <Badge className="absolute top-3 left-3 bg-green-500 hover:bg-green-600" data-testid={`badge-new-${product.id}`}>
                          Nouveau
                        </Badge>
                      )}
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-1" data-testid={`text-product-name-${product.id}`}>
                        {product.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">{product.seller}</p>
                      <p className="text-lg font-bold text-gray-900 mb-3" data-testid={`text-product-price-${product.id}`}>
                        {product.price}
                      </p>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="flex-shrink-0"
                          data-testid={`button-wishlist-${product.id}`}
                        >
                          <Heart className="h-4 w-4" />
                        </Button>
                        <Button
                          className="flex-1 bg-orange-500 hover:bg-orange-600"
                          data-testid={`button-add-cart-${product.id}`}
                        >
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Ajouter
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Recommandé pour vous */}
          <section className="container mx-auto px-6 py-12 bg-white" data-testid="section-recommande">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900" data-testid="text-section-title-recommande">
                  Recommandé pour vous
                </h2>
                <p className="text-gray-600">Sélection personnalisée</p>
              </div>
              <Link to="/products" className="text-orange-500 hover:text-orange-600 flex items-center gap-1" data-testid="link-voir-tout-recommande">
                Voir tout <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommandes.map((product) => (
                <Card
                  key={product.id}
                  className="group hover:shadow-xl transition-shadow cursor-pointer"
                  data-testid={`product-card-recommande-${product.id}`}
                >
                  <CardContent className="p-0">
                    <div className="relative">
                      {product.isNew && (
                        <Badge className="absolute top-3 left-3 bg-green-500 hover:bg-green-600" data-testid={`badge-new-recommande-${product.id}`}>
                          Nouveau
                        </Badge>
                      )}
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-1" data-testid={`text-product-name-recommande-${product.id}`}>
                        {product.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">{product.seller}</p>
                      <p className="text-lg font-bold text-gray-900 mb-3" data-testid={`text-product-price-recommande-${product.id}`}>
                        {product.price}
                      </p>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="flex-shrink-0"
                          data-testid={`button-wishlist-recommande-${product.id}`}
                        >
                          <Heart className="h-4 w-4" />
                        </Button>
                        <Button
                          className="flex-1 bg-orange-500 hover:bg-orange-600"
                          data-testid={`button-add-cart-recommande-${product.id}`}
                        >
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Ajouter
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

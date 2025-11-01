import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard, Product } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, ShoppingBag, TrendingUp, Zap, Award, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

// Types
interface Category {
  id: string;
  name: string;
  icon: string;
  subcategories?: { name: string; image: string | null }[];
}

interface HeroSlide {
  title: string;
  subtitle: string;
  image: string | null;
  cta: string;
  bgColor?: string;
}

// Mock data
const mockCategories: Category[] = [
  { id: "recommande", name: "Recommander", icon: "" },
  { id: "agricoles", name: "Produits agricoles", icon: "", subcategories: [
    { name: "Tomates", image: "https://images.unsplash.com/photo-1546470427-227c6933e884?w=200&h=200&fit=crop" },
    { name: "Carottes", image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=200&h=200&fit=crop" }
  ]},
  { id: "elevage", name: "Produits d'élevage", icon: "" },
  { id: "halieutiques", name: "Produits halieutiques", icon: "" },
  { id: "condiments", name: "Condiments et épices", icon: "", subcategories: [
    { name: "Carottes", image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=200&h=200&fit=crop" },
    { name: "Fruits", image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=200&h=200&fit=crop" }
  ]},
  { id: "transformes", name: "Produits transformés", icon: "", subcategories: [
    { name: "Tubercules et racines", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=200&h=200&fit=crop" }
  ]},
];

const mockHeroSlides: HeroSlide[] = [
  {
    title: "De la plantation à votre table",
    subtitle: "en toute simplicité",
    image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&h=600&fit=crop",
    cta: "Découvrir nos produits",
    bgColor: "#FDB714"
  },
  {
    title: "Produits frais et locaux",
    subtitle: "directement des producteurs",
    image: "https://images.unsplash.com/photo-1464454709131-ffd692591ee5?w=800&h=600&fit=crop",
    cta: "Voir les offres",
    bgColor: "#FF8C42"
  },
  {
    title: "Qualité garantie",
    subtitle: "pour votre bien-être",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=600&fit=crop",
    cta: "Commander maintenant",
    bgColor: "#4CAF50"
  }
];

const mockDailyOffers: Product[] = [
  { id: "1", name: "Cageot de tomates", image: "https://images.unsplash.com/photo-1546470427-227c6933e884?w=400&h=400&fit=crop", price: 2500, seller: "La Ferme Du Soleil Levant", isNew: true },
  { id: "2", name: "Cageot de tomates", image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&h=400&fit=crop", price: 2500, seller: "La Ferme Du Soleil Levant" },
  { id: "3", name: "Carottes", image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=400&fit=crop", priceRange: "2500 - 3000", seller: "La Ferme Du Soleil Levant" },
  { id: "4", name: "Cageot de tomates", image: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=400&h=400&fit=crop", price: 2500, seller: "La Ferme Du Soleil Levant" },
];

const mockRecommended: Product[] = [
  { id: "5", name: "Arachide", image: "https://images.unsplash.com/photo-1585353225822-e80e94ce3b20?w=400&h=400&fit=crop", priceRange: "2700 - 3500", seller: "La Ferme Du Soleil Levant", isNew: true },
  { id: "6", name: "Pomme de terre", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=400&fit=crop", price: 2700, seller: "La Ferme Du Soleil Levant", isNew: true },
  { id: "7", name: "Manioc", image: "https://images.unsplash.com/photo-1601039641847-7857b994d704?w=400&h=400&fit=crop", price: 3000, seller: "La Ferme Du Soleil Levant" },
  { id: "8", name: "Piment", image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=400&fit=crop", priceRange: "2700 - 3500", seller: "La Ferme Du Soleil Levant", isNew: true },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [dailyOffers, setDailyOffers] = useState<Product[]>([]);
  const [recommended, setRecommended] = useState<Product[]>([]);
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API loading
    setTimeout(() => {
      setCategories(mockCategories);
      setHeroSlides(mockHeroSlides);
      setDailyOffers(mockDailyOffers);
      setRecommended(mockRecommended);
      setLoading(false);
    }, 500);
  }, []);

  useEffect(() => {
    if (heroSlides.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-background to-secondary/20">
      <Header />
      <main className="flex-1">
        <div className="container px-4 py-6">
          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-lg shadow p-4 text-center hover:shadow-lg transition-shadow">
              <ShoppingBag className="h-8 w-8 mx-auto mb-2 text-orange-500" />
              <p className="text-2xl font-bold text-orange-500">500+</p>
              <p className="text-xs text-gray-600">Produits frais</p>
            </div>
            <div className="bg-white rounded-lg shadow p-4 text-center hover:shadow-lg transition-shadow">
              <TrendingUp className="h-8 w-8 mx-auto mb-2 text-orange-500" />
              <p className="text-2xl font-bold text-orange-500">1000+</p>
              <p className="text-xs text-gray-600">Commandes</p>
            </div>
            <div className="bg-white rounded-lg shadow p-4 text-center hover:shadow-lg transition-shadow">
              <Zap className="h-8 w-8 mx-auto mb-2 text-orange-500" />
              <p className="text-2xl font-bold text-orange-500">24h</p>
              <p className="text-xs text-gray-600">Livraison</p>
            </div>
            <div className="bg-white rounded-lg shadow p-4 text-center hover:shadow-lg transition-shadow">
              <Award className="h-8 w-8 mx-auto mb-2 text-orange-500" />
              <p className="text-2xl font-bold text-orange-500">100%</p>
              <p className="text-xs text-gray-600">Satisfait</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Categories Sidebar */}
            <aside className="lg:col-span-3">
              <Card className="p-0 overflow-hidden shadow-lg">
                <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-4 font-bold flex items-center gap-2">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                  Catégories
                </div>
                <div className="divide-y">
                  {categories.map((cat) => (
                    <div key={cat.id}>
                      <button
                        onClick={() => setExpandedCategory(expandedCategory === cat.id ? null : cat.id)}
                        className="w-full text-left p-4 hover:bg-orange-50 transition-colors group"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{cat.icon}</span>
                            <span className="text-sm font-medium group-hover:text-orange-500 transition-colors">
                              {cat.name}
                            </span>
                          </div>
                          {cat.subcategories && (
                            <ChevronRight className={`h-4 w-4 transition-transform ${expandedCategory === cat.id ? 'rotate-90' : ''}`} />
                          )}
                        </div>
                      </button>
                      {cat.subcategories && expandedCategory === cat.id && (
                        <div className="grid grid-cols-2 gap-3 px-4 pb-4 bg-orange-50/50">
                          {cat.subcategories.map((sub, idx) => (
                            <Link 
                              key={idx} 
                              to={`/products?subcategory=${sub.name}`}
                              className="group text-center"
                            >
                              <div className="relative overflow-hidden rounded-xl mb-2 bg-gray-100">
                                {sub.image ? (
                                  <img 
                                    src={sub.image} 
                                    alt={sub.name} 
                                    className="w-full aspect-square object-cover transition-transform group-hover:scale-110" 
                                  />
                                ) : (
                                  <div className="w-full aspect-square flex items-center justify-center">
                                    <ShoppingCart className="h-8 w-8 text-gray-300" />
                                  </div>
                                )}
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                              </div>
                              <p className="text-xs font-medium group-hover:text-orange-500 transition-colors">{sub.name}</p>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            </aside>

            {/* Main Content */}
            <div className="lg:col-span-9 space-y-8">
              {/* Hero Banner - Carousel */}
              {heroSlides.length > 0 && (
                <Card className="overflow-hidden shadow-2xl rounded-2xl">
                  <div className="relative">
                    <div 
                      className="text-white transition-colors duration-500"
                      style={{ backgroundColor: heroSlides[currentSlide].bgColor || '#FF8C00' }}
                    >
                      <div className="p-8 md:p-12">
                        <div className="grid md:grid-cols-2 gap-8 items-center">
                          <div className="space-y-6">
                            <div>
                              <h1 className="text-4xl md:text-5xl font-bold mb-2">
                                {heroSlides[currentSlide].title}
                              </h1>
                              <p className="text-xl md:text-2xl text-white/90">
                                {heroSlides[currentSlide].subtitle}
                              </p>
                            </div>
                            <Button 
                              size="lg" 
                              className="bg-white text-orange-600 hover:bg-gray-50 shadow-lg hover:shadow-xl transition-all"
                              asChild
                            >
                              <Link to="/products">
                                {heroSlides[currentSlide].cta}
                                <ChevronRight className="ml-2 h-5 w-5" />
                              </Link>
                            </Button>
                          </div>
                          <div className="hidden md:block">
                            {heroSlides[currentSlide].image ? (
                              <img 
                                src={heroSlides[currentSlide].image}
                                alt="Fresh products" 
                                className="rounded-2xl shadow-2xl border-4 border-white/20"
                              />
                            ) : (
                              <div className="rounded-2xl bg-white/10 aspect-video flex items-center justify-center">
                                <ShoppingCart className="h-24 w-24 text-white/30" />
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex gap-3 mt-8 justify-center md:justify-start">
                          {heroSlides.map((_, index) => (
                            <button
                              key={index}
                              onClick={() => setCurrentSlide(index)}
                              className={`h-2 rounded-full transition-all ${
                                currentSlide === index ? 'w-12 bg-white' : 'w-8 bg-white/40 hover:bg-white/60'
                              }`}
                              aria-label={`Slide ${index + 1}`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={prevSlide}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 rounded-full p-2 transition-colors"
                    >
                      <ChevronLeft className="h-6 w-6 text-white" />
                    </button>
                    <button
                      onClick={nextSlide}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 rounded-full p-2 transition-colors"
                    >
                      <ChevronRight className="h-6 w-6 text-white" />
                    </button>
                  </div>
                </Card>
              )}

              {/* Daily Offers */}
              <section>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-3xl font-bold flex items-center gap-2">
                      Offre du jour
                    </h2>
                    <p className="text-muted-foreground text-sm mt-1">Profitez de nos meilleures offres</p>
                  </div>
                  <Button variant="ghost" className="group" asChild>
                    <Link to="/products" className="flex items-center gap-1">
                      Voir tout
                      <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                  {dailyOffers.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </section>

              {/* Recommended */}
              <section>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-3xl font-bold flex items-center gap-2">
                      Recommandé pour vous
                    </h2>
                    <p className="text-muted-foreground text-sm mt-1">Sélection personnalisée</p>
                  </div>
                  <Button variant="ghost" className="group" asChild>
                    <Link to="/products" className="flex items-center gap-1">
                      Voir tout
                      <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                  {recommended.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
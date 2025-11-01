import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Leaf, 
  Fish, 
  ShoppingBag, 
  Truck, 
  Shield, 
  Star,
  ArrowRight,
  Sparkles,
  Heart,
  TrendingUp,
  Package
} from "lucide-react";

import shopping1 from "@/assets/stock_images/happy_people_shoppin_53a92671.jpg";
import shopping2 from "@/assets/stock_images/happy_people_shoppin_026f1f89.jpg";
import shopping3 from "@/assets/stock_images/happy_people_shoppin_d083ad1e.jpg";
import fruits from "@/assets/stock_images/fresh_fruits_and_veg_49621c6e.jpg";
import vegetables from "@/assets/stock_images/fresh_fruits_and_veg_075677b2.jpg";
import fish from "@/assets/stock_images/fresh_fish_and_seafo_2ef69656.jpg";
import dairy from "@/assets/stock_images/dairy_products_milk__94d15ac1.jpg";

export default function AccueilModerne() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    { image: shopping1, text: "Des clients satisfaits chaque jour", category: "" },
    { image: shopping2, text: "Une expérience d'achat unique", category: "" },
    { image: shopping3, text: "Votre satisfaction, notre priorité", category: "" },
    { image: fruits, text: "Fruits & Légumes Frais", category: "🥬 De nos plantations" },
    { image: vegetables, text: "Produits Bio et Locaux", category: "🌱 Qualité garantie" },
    { image: fish, text: "Viandes & Poissons", category: "🐟 Fraîcheur supérieure" },
    { image: dairy, text: "Produits Laitiers", category: "🥛 Fromages et dérivés" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const categories = [
    {
      icon: Leaf,
      name: "Fruits & Légumes",
      description: "Frais de nos plantations",
      count: "150+ produits",
      color: "from-green-500 to-emerald-600",
      image: "🥬"
    },
    {
      icon: Fish,
      name: "Viandes & Poissons",
      description: "Qualité supérieure",
      count: "85+ produits",
      color: "from-blue-500 to-cyan-600",
      image: "🐟"
    },
    {
      icon: Package,
      name: "Produits Laitiers",
      description: "Fromages et dérivés",
      count: "45+ produits",
      color: "from-yellow-500 to-orange-500",
      image: "🥛"
    },
    {
      icon: ShoppingBag,
      name: "Épicerie",
      description: "Produits secs",
      count: "200+ produits",
      color: "from-purple-500 to-pink-600",
      image: "🛒"
    }
  ];

  const features = [
    {
      icon: Truck,
      title: "Livraison Express",
      description: "À votre porte en moins de 24h"
    },
    {
      icon: Shield,
      title: "Paiement Sécurisé",
      description: "100% sécurisé et crypté"
    },
    {
      icon: Star,
      title: "Qualité Garantie",
      description: "Produits frais et contrôlés"
    },
    {
      icon: Heart,
      title: "Service Client 24/7",
      description: "Toujours là pour vous"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50/50 to-white">
      {/* Hero Section */}
      <section className="relative text-white overflow-hidden h-[600px] md:h-[700px]">
        {/* Background Image Carousel */}
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.text}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-orange-600/60"></div>
            {/* Text overlay for category slides */}
            {slide.category && (
              <div className="absolute bottom-8 left-8 bg-black/50 backdrop-blur-sm px-6 py-3 rounded-lg">
                <p className="text-2xl font-bold">{slide.text}</p>
                <p className="text-orange-300 text-sm">{slide.category}</p>
              </div>
            )}
          </div>
        ))}
        
        {/* Slide Indicators */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide
                  ? "bg-orange-500 w-8"
                  : "bg-white/50 hover:bg-white/80"
              }`}
              data-testid={`slide-indicator-${index}`}
            />
          ))}
        </div>
        
        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 drop-shadow-2xl">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-4 animate-bounce">
              <Sparkles className="h-4 w-4" />
              <span>De la plantation à votre table</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Vos Produits Frais
              <br />
              <span className="text-orange-100">Livrés Chez Vous</span>
            </h1>
            
            <p className="text-lg md:text-xl text-orange-100 max-w-2xl mx-auto leading-relaxed">
              Découvrez une sélection exceptionnelle de produits frais, directement de nos plantations à votre table. Qualité garantie, livraison express.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
              <Link to="/products">
                <Button 
                  size="lg" 
                  className="bg-white text-orange-600 hover:bg-orange-50 shadow-xl hover:shadow-2xl transition-all h-14 px-8 text-lg font-semibold group"
                  data-testid="button-shop-now"
                >
                  Commencer vos Achats
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/categories">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-white text-white hover:bg-white/10 h-14 px-8 text-lg backdrop-blur-sm"
                  data-testid="button-explore"
                >
                  Explorer les Catégories
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto pt-12">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold">500+</div>
                <div className="text-sm md:text-base text-orange-100 mt-1">Produits</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold">10K+</div>
                <div className="text-sm md:text-base text-orange-100 mt-1">Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold">24h</div>
                <div className="text-sm md:text-base text-orange-100 mt-1">Livraison</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gradient-to-b from-white to-orange-50/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <TrendingUp className="h-4 w-4" />
              <span>Nos Catégories</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Explorez notre Sélection
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Des produits frais et de qualité, triés sur le volet pour votre satisfaction
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Link to="/categories" key={index}>
                  <Card className="group hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden h-full cursor-pointer">
                    <CardContent className="p-6">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                        <span className="text-4xl">{category.image}</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3">{category.description}</p>
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary" className="text-xs">
                          {category.count}
                        </Badge>
                        <ArrowRight className="h-4 w-4 text-orange-500 group-hover:translate-x-2 transition-transform" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="font-bold text-lg mb-2 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-orange-600 via-orange-500 to-orange-400 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxIDEuNzktNCA0LTRzNCAxLjc5IDQgNC0xLjc5IDQtNCA0LTQtMS43OS00LTR6bTAtMTBjMC0yLjIxIDEuNzktNCA0LTRzNCAxLjc5IDQgNC0xLjc5IDQtNCA0LTQtMS43OS00LTR6TTI2IDM0YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wLTEwYzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-20"></div>
        
        <div className="container mx-auto px-4 text-center relative">
          <Sparkles className="h-12 w-12 mx-auto mb-6 animate-pulse" />
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Prêt à Commencer ?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Rejoignez des milliers de clients satisfaits et profitez de produits frais livrés directement chez vous
          </p>
          <Link to="/products">
            <Button 
              size="lg" 
              className="bg-white text-orange-600 hover:bg-orange-50 shadow-2xl h-16 px-10 text-xl font-bold group"
              data-testid="button-start-shopping"
            >
              Commencer vos Achats
              <ShoppingBag className="ml-3 h-6 w-6 group-hover:scale-110 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

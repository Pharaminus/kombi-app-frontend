import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard, Product } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Heart,
  Share2,
  Star,
  ShoppingCart,
  MapPin,
  Truck,
  Shield,
  RefreshCw,
  ChevronRight,
  Plus,
  Minus,
  Check,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

interface Review {
  id: string;
  author: string;
  avatar: string | null;
  rating: number;
  date: string;
  comment: string;
  images?: string[];
}

const mockProduct = {
  id: "1",
  name: "Cageot de tomates fraîches",
  images: [
    "https://images.unsplash.com/photo-1546470427-227c6933e884?w=800&h=800&fit=crop",
    "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=800&h=800&fit=crop",
    "https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=800&h=800&fit=crop",
  ],
  price: 2500,
  originalPrice: 3000,
  discount: 17,
  rating: 4.5,
  reviewsCount: 128,
  seller: {
    name: "La Ferme Du Soleil Levant",
    verified: true,
    rating: 4.8,
    location: "Yaoundé, Cameroun",
    avatar: null,
  },
  inStock: true,
  stockQuantity: 45,
  description:
    "Tomates fraîches cultivées localement sans pesticides. Parfaites pour vos salades, sauces et plats cuisinés. Produit de qualité A, récoltées le jour même.",
  category: "Produits agricoles",
  subcategory: "Légumes",
  weight: "10 kg",
  origin: "Yaoundé",
  isNew: true,
};

const mockReviews: Review[] = [
  {
    id: "1",
    author: "Marie D.",
    avatar: null,
    rating: 5,
    date: "Il y a 2 jours",
    comment: "Excellentes tomates ! Très fraîches et savoureuses. Le vendeur est très professionnel.",
    images: ["https://images.unsplash.com/photo-1546470427-227c6933e884?w=200&h=200&fit=crop"],
  },
  {
    id: "2",
    author: "Jean K.",
    avatar: null,
    rating: 4,
    date: "Il y a 1 semaine",
    comment: "Bon produit, livraison rapide. Quelques tomates un peu molles mais dans l'ensemble satisfait.",
  },
  {
    id: "3",
    author: "Sophie M.",
    avatar: null,
    rating: 5,
    date: "Il y a 2 semaines",
    comment: "Je recommande ! Qualité au rendez-vous.",
  },
];

const relatedProducts: Product[] = [
  {
    id: "2",
    name: "Carottes bio",
    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=400&fit=crop",
    price: 2000,
    seller: "La Ferme Du Soleil Levant",
  },
  {
    id: "3",
    name: "Pomme de terre",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=400&fit=crop",
    price: 2700,
    seller: "La Ferme Du Soleil Levant",
    isNew: true,
  },
  {
    id: "4",
    name: "Aubergines",
    image: "https://images.unsplash.com/photo-1621514158808-3814b6fa0887?w=400&h=400&fit=crop",
    price: 1800,
    seller: "La Ferme Du Soleil Levant",
  },
  {
    id: "5",
    name: "Poivrons",
    image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&h=400&fit=crop",
    price: 2200,
    seller: "La Ferme Du Soleil Levant",
  },
];

export default function ProductDetail() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleAddToCart = () => {
    setIsAddingToCart(true);
    
    // Simuler l'ajout au panier (à remplacer par un vrai appel API)
    setTimeout(() => {
      setIsAddingToCart(false);
      toast({
        title: "Ajouté au panier !",
        description: `${quantity} x ${mockProduct.name} ajouté(s) au panier`,
        duration: 3000,
      });
    }, 500);
  };

  const handleBuyNow = () => {
    // Ajouter au panier et rediriger vers le paiement
    handleAddToCart();
    setTimeout(() => {
      navigate("/cart");
    }, 600);
  };

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite);
    toast({
      title: isFavorite ? "Retiré des favoris" : "Ajouté aux favoris",
      description: isFavorite 
        ? "Le produit a été retiré de votre liste de souhaits" 
        : "Le produit a été ajouté à votre liste de souhaits",
      duration: 2000,
    });
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-secondary/30">
        <div className="container px-4 py-6">
          <div className="mb-4">
            <Button variant="ghost" onClick={() => navigate(-1)} className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Retour
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Product Images */}
            <div className="lg:col-span-5">
              <Card className="p-6">
                {mockProduct.isNew && (
                  <Badge className="absolute top-4 left-4 z-10 bg-orange-500">
                    Nouveau
                  </Badge>
                )}
                {mockProduct.discount > 0 && (
                  <Badge className="absolute top-4 right-4 z-10 bg-red-500">
                    -{mockProduct.discount}%
                  </Badge>
                )}
                <div className="relative aspect-square mb-4 bg-gray-100 rounded-lg overflow-hidden">
                  <img
                    src={mockProduct.images[selectedImage]}
                    alt={mockProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {mockProduct.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                        selectedImage === index
                          ? "border-primary"
                          : "border-transparent hover:border-gray-300"
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${mockProduct.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </Card>
            </div>

            {/* Product Info */}
            <div className="lg:col-span-7 space-y-6">
              <Card className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h1 className="text-3xl font-bold mb-2">{mockProduct.name}</h1>
                    <div className="flex items-center gap-4 mb-3">
                      <div className="flex items-center gap-1">
                        {renderStars(Math.floor(mockProduct.rating))}
                        <span className="ml-2 text-sm font-medium">
                          {mockProduct.rating}
                        </span>
                      </div>
                      <Separator orientation="vertical" className="h-4" />
                      <span className="text-sm text-muted-foreground">
                        {mockProduct.reviewsCount} avis
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{mockProduct.origin}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={handleToggleFavorite}
                      title={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
                    >
                      <Heart
                        className={`h-5 w-5 ${
                          isFavorite ? "fill-orange-500 text-orange-500" : ""
                        }`}
                      />
                    </Button>
                    <Button variant="outline" size="icon" title="Partager">
                      <Share2 className="h-5 w-5" />
                    </Button>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-4xl font-bold text-primary">
                      {mockProduct.price.toLocaleString()} XFA
                    </span>
                    {mockProduct.originalPrice && (
                      <span className="text-xl text-muted-foreground line-through">
                        {mockProduct.originalPrice.toLocaleString()} XFA
                      </span>
                    )}
                  </div>
                  {mockProduct.inStock ? (
                    <Badge variant="outline" className="text-green-600 border-green-600">
                      En stock ({mockProduct.stockQuantity} disponibles)
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="text-red-600 border-red-600">
                      Rupture de stock
                    </Badge>
                  )}
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium w-24">Quantité:</span>
                    <div className="flex items-center gap-2 border rounded-lg">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-16 text-center font-medium">{quantity}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() =>
                          setQuantity(Math.min(mockProduct.stockQuantity, quantity + 1))
                        }
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mb-6">
                  <Button 
                    size="lg" 
                    className="flex-1" 
                    onClick={handleAddToCart}
                    disabled={!mockProduct.inStock || isAddingToCart}
                  >
                    {isAddingToCart ? (
                      <>
                        <Check className="h-5 w-5 mr-2 animate-pulse" />
                        Ajout en cours...
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="h-5 w-5 mr-2" />
                        Ajouter au panier
                      </>
                    )}
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="flex-1"
                    onClick={handleBuyNow}
                    disabled={!mockProduct.inStock}
                  >
                    Acheter maintenant
                  </Button>
                </div>

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-3 rounded-lg bg-secondary/50">
                    <Truck className="h-6 w-6 mx-auto mb-2 text-primary" />
                    <p className="text-xs font-medium">Livraison rapide</p>
                  </div>
                  <div className="p-3 rounded-lg bg-secondary/50">
                    <Shield className="h-6 w-6 mx-auto mb-2 text-primary" />
                    <p className="text-xs font-medium">Paiement sécurisé</p>
                  </div>
                  <div className="p-3 rounded-lg bg-secondary/50">
                    <RefreshCw className="h-6 w-6 mx-auto mb-2 text-primary" />
                    <p className="text-xs font-medium">Retour gratuit</p>
                  </div>
                </div>
              </Card>

              {/* Seller Info */}
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Vendeur</h3>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12 bg-primary text-primary-foreground">
                      <div className="flex items-center justify-center h-full w-full text-xl font-bold">
                        {mockProduct.seller.name.charAt(0)}
                      </div>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium">{mockProduct.seller.name}</h4>
                        {mockProduct.seller.verified && (
                          <Badge variant="outline" className="text-xs">
                            ✓ Vérifié
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        {renderStars(Math.floor(mockProduct.seller.rating))}
                        <span className="ml-1 text-muted-foreground">
                          ({mockProduct.seller.rating})
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {mockProduct.seller.location}
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" asChild>
                    <Link to={`/seller/${mockProduct.seller.name}`}>
                      Voir la boutique
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Link>
                  </Button>
                </div>
              </Card>
            </div>
          </div>

          {/* Product Details Tabs */}
          <Card className="mt-6 p-6">
            <Tabs defaultValue="description">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="description">Description</TabsTrigger>
                <TabsTrigger value="specifications">Spécifications</TabsTrigger>
                <TabsTrigger value="reviews">
                  Avis ({mockReviews.length})
                </TabsTrigger>
              </TabsList>
              <TabsContent value="description" className="mt-6">
                <p className="text-muted-foreground leading-relaxed">
                  {mockProduct.description}
                </p>
              </TabsContent>
              <TabsContent value="specifications" className="mt-6">
                <div className="space-y-3">
                  <div className="flex py-2 border-b">
                    <span className="w-48 font-medium">Catégorie:</span>
                    <span className="text-muted-foreground">{mockProduct.category}</span>
                  </div>
                  <div className="flex py-2 border-b">
                    <span className="w-48 font-medium">Sous-catégorie:</span>
                    <span className="text-muted-foreground">{mockProduct.subcategory}</span>
                  </div>
                  <div className="flex py-2 border-b">
                    <span className="w-48 font-medium">Poids:</span>
                    <span className="text-muted-foreground">{mockProduct.weight}</span>
                  </div>
                  <div className="flex py-2 border-b">
                    <span className="w-48 font-medium">Origine:</span>
                    <span className="text-muted-foreground">{mockProduct.origin}</span>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="reviews" className="mt-6">
                <div className="space-y-6">
                  {mockReviews.map((review) => (
                    <div key={review.id} className="border-b pb-6 last:border-0">
                      <div className="flex items-start gap-4">
                        <Avatar className="h-10 w-10 bg-primary text-primary-foreground">
                          <div className="flex items-center justify-center h-full w-full font-bold">
                            {review.author.charAt(0)}
                          </div>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h4 className="font-medium">{review.author}</h4>
                              <div className="flex items-center gap-2">
                                <div className="flex">{renderStars(review.rating)}</div>
                                <span className="text-xs text-muted-foreground">
                                  {review.date}
                                </span>
                              </div>
                            </div>
                          </div>
                          <p className="text-muted-foreground text-sm mb-3">
                            {review.comment}
                          </p>
                          {review.images && review.images.length > 0 && (
                            <div className="flex gap-2">
                              {review.images.map((img, idx) => (
                                <img
                                  key={idx}
                                  src={img}
                                  alt="Review"
                                  className="h-20 w-20 object-cover rounded-lg"
                                />
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full">
                    Voir tous les avis
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </Card>

          {/* Related Products */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-6">Produits similaires</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

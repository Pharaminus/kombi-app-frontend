import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard, Product } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  MapPin,
  Star,
  Phone,
  Mail,
  MessageCircle,
  Share2,
  Flag,
  Award,
  Package,
  TrendingUp,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

const mockSeller = {
  name: "La Ferme Du Soleil Levant",
  verified: true,
  rating: 4.8,
  reviewsCount: 342,
  location: "Yaoundé, Cameroun",
  memberSince: "Janvier 2023",
  description:
    "Producteur local de fruits et légumes frais. Nous cultivons nos produits de manière biologique et durable. Livraison rapide et qualité garantie.",
  avatar: null,
  stats: {
    products: 45,
    orders: 1234,
    responseTime: "< 2h",
    rating: 4.8,
  },
  contact: {
    phone: "+237 677 777 777",
    email: "contact@fermedulsoleil.com",
  },
};

const mockProducts: Product[] = [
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

interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
}

const mockReviews: Review[] = [
  {
    id: "1",
    author: "Marie D.",
    rating: 5,
    date: "Il y a 2 jours",
    comment: "Excellent vendeur ! Produits frais et livraison rapide.",
  },
  {
    id: "2",
    author: "Jean K.",
    rating: 4,
    date: "Il y a 1 semaine",
    comment: "Bon service, je recommande.",
  },
  {
    id: "3",
    author: "Sophie M.",
    rating: 5,
    date: "Il y a 2 semaines",
    comment: "Très professionnel, produits de qualité.",
  },
];

export default function SellerProfile() {
  const navigate = useNavigate();
  const { sellerName } = useParams();
  const [isFollowing, setIsFollowing] = useState(false);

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
          <div className="mb-6">
            <Button variant="ghost" onClick={() => navigate(-1)} className="gap-2 mb-4">
              <ArrowLeft className="h-4 w-4" />
              Retour
            </Button>
          </div>

          {/* Seller Info Card */}
          <Card className="p-6 mb-6">
            <div className="flex flex-col md:flex-row gap-6">
              <Avatar className="h-24 w-24 bg-primary text-primary-foreground text-3xl font-bold self-center md:self-start">
                {mockSeller.name.charAt(0)}
              </Avatar>

              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h1 className="text-2xl font-bold">{mockSeller.name}</h1>
                      {mockSeller.verified && (
                        <Badge variant="outline" className="gap-1">
                          <Award className="h-3 w-3" />
                          Vérifié
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                      <div className="flex items-center gap-1">
                        {renderStars(Math.floor(mockSeller.rating))}
                        <span className="ml-1 font-medium">
                          {mockSeller.rating} ({mockSeller.reviewsCount} avis)
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {mockSeller.location}
                      </span>
                      <span>Membre depuis {mockSeller.memberSince}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant={isFollowing ? "outline" : "default"}
                      onClick={() => setIsFollowing(!isFollowing)}
                    >
                      {isFollowing ? "Abonné" : "Suivre"}
                    </Button>
                    <Button variant="outline" size="icon">
                      <Share2 className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon">
                      <Flag className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <p className="text-muted-foreground mb-4">{mockSeller.description}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-secondary/50 rounded-lg">
                    <Package className="h-5 w-5 mx-auto mb-1 text-primary" />
                    <p className="text-2xl font-bold">{mockSeller.stats.products}</p>
                    <p className="text-xs text-muted-foreground">Produits</p>
                  </div>
                  <div className="text-center p-3 bg-secondary/50 rounded-lg">
                    <TrendingUp className="h-5 w-5 mx-auto mb-1 text-primary" />
                    <p className="text-2xl font-bold">{mockSeller.stats.orders}</p>
                    <p className="text-xs text-muted-foreground">Ventes</p>
                  </div>
                  <div className="text-center p-3 bg-secondary/50 rounded-lg">
                    <MessageCircle className="h-5 w-5 mx-auto mb-1 text-primary" />
                    <p className="text-2xl font-bold">{mockSeller.stats.responseTime}</p>
                    <p className="text-xs text-muted-foreground">Réponse</p>
                  </div>
                  <div className="text-center p-3 bg-secondary/50 rounded-lg">
                    <Star className="h-5 w-5 mx-auto mb-1 text-primary" />
                    <p className="text-2xl font-bold">{mockSeller.stats.rating}</p>
                    <p className="text-xs text-muted-foreground">Note</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t">
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" className="gap-2">
                  <Phone className="h-4 w-4" />
                  {mockSeller.contact.phone}
                </Button>
                <Button variant="outline" className="gap-2">
                  <Mail className="h-4 w-4" />
                  {mockSeller.contact.email}
                </Button>
                <Button variant="outline" className="gap-2">
                  <MessageCircle className="h-4 w-4" />
                  Envoyer un message
                </Button>
              </div>
            </div>
          </Card>

          {/* Tabs */}
          <Tabs defaultValue="products" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="products">
                Produits ({mockProducts.length})
              </TabsTrigger>
              <TabsTrigger value="reviews">
                Avis ({mockReviews.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="products" className="mt-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {mockProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="mt-6">
              <Card className="p-6">
                <div className="space-y-6">
                  {mockReviews.map((review) => (
                    <div key={review.id} className="border-b pb-6 last:border-0 last:pb-0">
                      <div className="flex items-start gap-4">
                        <Avatar className="h-10 w-10 bg-primary text-primary-foreground">
                          {review.author.charAt(0)}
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
                          <p className="text-muted-foreground text-sm">{review.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
}

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Star, Upload, X } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

interface OrderItem {
  id: string;
  name: string;
  image: string;
  seller: string;
}

const mockOrderItems: OrderItem[] = [
  {
    id: "1",
    name: "Cageot de tomates",
    image: "https://images.unsplash.com/photo-1546470427-227c6933e884?w=200&h=200&fit=crop",
    seller: "La Ferme Du Soleil Levant",
  },
  {
    id: "2",
    name: "Arachide",
    image: "https://images.unsplash.com/photo-1585353225822-e80e94ce3b20?w=200&h=200&fit=crop",
    seller: "La Ferme Du Soleil Levant",
  },
];

interface Review {
  productId: string;
  rating: number;
  comment: string;
  images: string[];
}

export default function OrderReview() {
  const navigate = useNavigate();
  const { orderId } = useParams();
  const { toast } = useToast();
  const [reviews, setReviews] = useState<Review[]>(
    mockOrderItems.map((item) => ({
      productId: item.id,
      rating: 0,
      comment: "",
      images: [],
    }))
  );

  const updateReview = (productId: string, field: keyof Review, value: any) => {
    setReviews((prev) =>
      prev.map((review) =>
        review.productId === productId ? { ...review, [field]: value } : review
      )
    );
  };

  const setRating = (productId: string, rating: number) => {
    updateReview(productId, "rating", rating);
  };

  const handleImageUpload = (productId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const imageUrls = files.map((file) => URL.createObjectURL(file));
    const review = reviews.find((r) => r.productId === productId);
    if (review) {
      updateReview(productId, "images", [...review.images, ...imageUrls]);
    }
  };

  const removeImage = (productId: string, imageIndex: number) => {
    const review = reviews.find((r) => r.productId === productId);
    if (review) {
      const newImages = review.images.filter((_, index) => index !== imageIndex);
      updateReview(productId, "images", newImages);
    }
  };

  const handleSubmit = () => {
    const allRated = reviews.every((review) => review.rating > 0);
    if (!allRated) {
      toast({
        title: "Erreur",
        description: "Veuillez noter tous les produits",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Merci pour votre avis !",
      description: "Votre avis a été enregistré avec succès",
    });
    navigate("/orders");
  };

  const renderStars = (productId: string, currentRating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <button
        key={i}
        type="button"
        onClick={() => setRating(productId, i + 1)}
        className="transition-all hover:scale-110"
      >
        <Star
          className={`h-8 w-8 ${
            i < currentRating
              ? "fill-yellow-400 text-yellow-400"
              : "text-gray-300 hover:text-yellow-400"
          }`}
        />
      </button>
    ));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-secondary/30">
        <div className="container px-4 py-6 max-w-3xl">
          <div className="mb-6 flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Évaluer les produits</h1>
              <p className="text-muted-foreground">
                Commande #{orderId}
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {mockOrderItems.map((item) => {
              const review = reviews.find((r) => r.productId === item.id);
              return (
                <Card key={item.id} className="p-6">
                  <div className="flex gap-4 mb-6">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-24 w-24 object-cover rounded-lg"
                    />
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">{item.seller}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Note du produit *
                      </label>
                      <div className="flex gap-2">
                        {renderStars(item.id, review?.rating || 0)}
                      </div>
                      {review && review.rating > 0 && (
                        <p className="text-sm text-muted-foreground mt-2">
                          {review.rating === 1 && "Très mauvais"}
                          {review.rating === 2 && "Mauvais"}
                          {review.rating === 3 && "Moyen"}
                          {review.rating === 4 && "Bon"}
                          {review.rating === 5 && "Excellent"}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Votre avis (optionnel)
                      </label>
                      <Textarea
                        placeholder="Partagez votre expérience avec ce produit..."
                        value={review?.comment || ""}
                        onChange={(e) =>
                          updateReview(item.id, "comment", e.target.value)
                        }
                        rows={4}
                        className="resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Photos (optionnel)
                      </label>
                      <div className="flex flex-wrap gap-3">
                        {review?.images.map((image, index) => (
                          <div key={index} className="relative group">
                            <img
                              src={image}
                              alt={`Review ${index + 1}`}
                              className="h-24 w-24 object-cover rounded-lg"
                            />
                            <button
                              onClick={() => removeImage(item.id, index)}
                              className="absolute -top-2 -right-2 h-6 w-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                        {(!review?.images || review.images.length < 5) && (
                          <label className="h-24 w-24 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-orange-500 hover:bg-orange-50 transition-colors">
                            <Upload className="h-6 w-6 text-gray-400" />
                            <span className="text-xs text-gray-500 mt-1">Ajouter</span>
                            <input
                              type="file"
                              accept="image/*"
                              multiple
                              className="hidden"
                              onChange={(e) => handleImageUpload(item.id, e)}
                            />
                          </label>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        Ajoutez jusqu'à 5 photos
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="mt-6 flex gap-3">
            <Button variant="outline" className="flex-1" onClick={() => navigate(-1)}>
              Annuler
            </Button>
            <Button className="flex-1" onClick={handleSubmit}>
              Publier les avis
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

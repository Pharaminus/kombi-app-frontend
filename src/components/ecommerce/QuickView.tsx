import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProductRating } from "./ProductRating";
import { ShoppingCart, Heart, ExternalLink } from "lucide-react";
import { Product } from "@/types/ecommerce";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/hooks/useCart";
import { useToast } from "@/hooks/use-toast";

interface QuickViewProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function QuickView({ product, open, onOpenChange }: QuickViewProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { toast } = useToast();

  if (!product) return null;

  const handleAddToCart = async () => {
    try {
      await addItem(product.id, quantity);
      toast({
        title: "Produit ajouté au panier",
        description: `${product.name} a été ajouté à votre panier`,
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible d'ajouter le produit au panier",
      });
    }
  };

  const discount = product.compare_price
    ? Math.round(((product.compare_price - product.price) / product.compare_price) * 100)
    : 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" data-testid="quick-view-dialog">
        <DialogHeader>
          <DialogTitle className="sr-only">Aperçu rapide du produit</DialogTitle>
        </DialogHeader>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="relative aspect-square rounded-lg overflow-hidden bg-muted">
              <img
                src={product.images[selectedImage]?.url || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {discount > 0 && (
                <Badge className="absolute top-2 right-2 bg-red-500">
                  -{discount}%
                </Badge>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.slice(0, 4).map((image, index) => (
                  <button
                    key={image.id}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square rounded overflow-hidden border-2 transition ${
                      selectedImage === index
                        ? "border-primary"
                        : "border-transparent hover:border-muted-foreground"
                    }`}
                  >
                    <img
                      src={image.url}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
              <ProductRating rating={product.rating} reviewCount={product.review_count} />
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">{product.price.toFixed(2)} €</span>
              {product.compare_price && (
                <span className="text-lg text-muted-foreground line-through">
                  {product.compare_price.toFixed(2)} €
                </span>
              )}
            </div>

            <p className="text-muted-foreground line-clamp-3">{product.description}</p>

            <div className="flex items-center gap-2">
              {product.stock > 0 ? (
                <Badge variant="outline" className="text-green-600 border-green-600">
                  En stock ({product.stock} disponibles)
                </Badge>
              ) : (
                <Badge variant="destructive">Rupture de stock</Badge>
              )}
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center border rounded-md">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  data-testid="button-decrease-quantity"
                >
                  -
                </Button>
                <span className="px-4 py-2 min-w-[3rem] text-center" data-testid="text-quantity">
                  {quantity}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                  data-testid="button-increase-quantity"
                >
                  +
                </Button>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                className="flex-1"
                size="lg"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                data-testid="button-add-to-cart"
              >
                <ShoppingCart className="mr-2 h-4 w-4" />
                Ajouter au panier
              </Button>
              <Button variant="outline" size="lg" data-testid="button-add-to-wishlist">
                <Heart className="h-4 w-4" />
              </Button>
            </div>

            <Button
              variant="ghost"
              className="w-full"
              onClick={() => {
                navigate(`/products/${product.id}`);
                onOpenChange(false);
              }}
              data-testid="button-view-full-details"
            >
              Voir les détails complets
              <ExternalLink className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

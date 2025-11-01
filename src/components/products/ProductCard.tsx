import { Link } from "react-router-dom";
import { Heart, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export interface Product {
  id: string;
  name: string;
  image: string;
  price?: number;
  priceRange?: string;
  seller: string;
  isNew?: boolean;
  isFavorite?: boolean;
}

interface ProductCardProps {
  product: Product;
  onToggleFavorite?: (id: string) => void;
  onAddToCart?: (id: string) => void;
}

export const ProductCard = ({ product, onToggleFavorite, onAddToCart }: ProductCardProps) => {
  return (
    <Card className="group relative overflow-hidden transition-shadow hover:shadow-lg">
      <CardContent className="p-0">
        <Link to={`/products/${product.id}`}>
          <div className="relative aspect-square overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {product.isNew && (
              <Badge className="absolute right-2 top-2 bg-green-500 hover:bg-green-600">
                Nouveau
              </Badge>
            )}
          </div>
        </Link>
        
        <div className="p-3">
          <Link to={`/products/${product.id}`}>
            <h3 className="font-medium text-sm mb-1 line-clamp-2 hover:text-primary transition-colors">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-muted-foreground mb-2">{product.seller}</p>
          <div className="flex items-center justify-between">
            <div>
              {product.priceRange ? (
                <p className="text-sm font-bold">{product.priceRange} FCFA</p>
              ) : (
                <p className="text-sm font-bold">{product.price} FCFA</p>
              )}
            </div>
            <div className="flex gap-1">
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8"
                onClick={(e) => {
                  e.preventDefault();
                  onToggleFavorite?.(product.id);
                }}
              >
                <Heart
                  className={`h-4 w-4 ${product.isFavorite ? "fill-red-500 text-red-500" : ""}`}
                />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 bg-primary/10 hover:bg-primary hover:text-primary-foreground"
                onClick={(e) => {
                  e.preventDefault();
                  onAddToCart?.(product.id);
                }}
              >
                <ShoppingCart className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

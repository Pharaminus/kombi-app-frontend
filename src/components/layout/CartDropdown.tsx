import { ShoppingCart, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Link } from "react-router-dom";
import { useCart } from "@/hooks/useCart";
import { Separator } from "@/components/ui/separator";

interface CartDropdownProps {
  itemsCount: number;
}

export function CartDropdown({ itemsCount }: CartDropdownProps) {
  const { cart, removeItem } = useCart();

  const total = cart?.items?.reduce((sum, item) => sum + item.product.price * item.quantity, 0) || 0;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" data-testid="button-cart">
          <ShoppingCart className="h-5 w-5" />
          {itemsCount > 0 && (
            <Badge
              variant="default"
              className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-orange-500"
            >
              {itemsCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-96">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="font-semibold">Mon Panier</h3>
          <span className="text-sm text-muted-foreground">
            {itemsCount} article{itemsCount !== 1 ? "s" : ""}
          </span>
        </div>
        <ScrollArea className="h-[400px]">
          <div className="p-4">
            {!cart?.items || cart.items.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">
                <ShoppingCart className="mx-auto h-12 w-12 mb-2 opacity-20" />
                <p>Votre panier est vide</p>
              </div>
            ) : (
              <>
                {cart.items.map((item) => (
                  <div key={item.id} className="flex gap-3 mb-4" data-testid={`cart-item-${item.product.id}`}>
                    <div className="w-16 h-16 rounded bg-muted flex-shrink-0 overflow-hidden">
                      {item.product.images && item.product.images[0] ? (
                        <img 
                          src={item.product.images[0].url} 
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-2xl">
                          🛒
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm truncate">
                        {item.product.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {item.quantity} × {item.product.price.toFixed(2)} €
                      </p>
                      <p className="text-sm font-semibold text-orange-500">
                        {(item.quantity * item.product.price).toFixed(2)} €
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 flex-shrink-0"
                      onClick={() => removeItem(item.id)}
                      data-testid={`button-remove-${item.id}`}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                ))}
              </>
            )}
          </div>
        </ScrollArea>
        {cart?.items && cart.items.length > 0 && (
          <>
            <Separator />
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between font-semibold">
                <span>Total</span>
                <span className="text-orange-500">{total.toFixed(2)} €</span>
              </div>
              <Link to="/cart" className="block">
                <Button className="w-full" size="lg">
                  Voir le panier
                </Button>
              </Link>
              <Link to="/checkout" className="block">
                <Button variant="outline" className="w-full" size="lg">
                  Passer commande
                </Button>
              </Link>
            </div>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

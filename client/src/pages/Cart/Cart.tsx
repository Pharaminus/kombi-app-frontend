import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Minus, Plus, Trash2, ShoppingCart, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

interface CartItem {
  id: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  seller: string;
  inStock: boolean;
  selected: boolean;
}

const mockCartItems: CartItem[] = [
  {
    id: "1",
    name: "Cageot de tomates",
    image: "https://images.unsplash.com/photo-1546470427-227c6933e884?w=400&h=400&fit=crop",
    price: 2500,
    quantity: 2,
    seller: "La Ferme Du Soleil Levant",
    inStock: true,
    selected: true,
  },
  {
    id: "2",
    name: "Arachide",
    image: "https://images.unsplash.com/photo-1585353225822-e80e94ce3b20?w=400&h=400&fit=crop",
    price: 2700,
    quantity: 1,
    seller: "La Ferme Du Soleil Levant",
    inStock: true,
    selected: true,
  },
  {
    id: "3",
    name: "Pomme de terre",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=400&fit=crop",
    price: 3000,
    quantity: 3,
    seller: "La Ferme Du Soleil Levant",
    inStock: true,
    selected: true,
  },
];

export default function Cart() {
  const [cartItems, setCartItems] = useState<CartItem[]>(mockCartItems);
  const navigate = useNavigate();
  const { toast } = useToast();

  const updateQuantity = (id: string, delta: number) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (id: string) => {
    const item = cartItems.find((i) => i.id === id);
    setCartItems((items) => items.filter((item) => item.id !== id));
    
    if (item) {
      toast({
        title: "Article retiré",
        description: `${item.name} a été retiré du panier`,
        duration: 2000,
      });
    }
  };

  const toggleSelect = (id: string) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, selected: !item.selected } : item
      )
    );
  };

  const toggleSelectAll = () => {
    const allSelected = cartItems.every((item) => item.selected);
    setCartItems((items) =>
      items.map((item) => ({ ...item, selected: !allSelected }))
    );
  };

  const selectedItems = cartItems.filter((item) => item.selected);
  const subtotal = selectedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = selectedItems.length > 0 ? 500 : 0;
  const total = subtotal + shipping;

  const allSelected = cartItems.length > 0 && cartItems.every((item) => item.selected);

  const handleProceedToPayment = () => {
    if (selectedItems.length === 0) {
      toast({
        title: "Panier vide",
        description: "Veuillez sélectionner au moins un article",
        variant: "destructive",
        duration: 3000,
      });
      return;
    }

    // Sauvegarder les articles sélectionnés pour la page de paiement
    // Dans une vraie app, vous utiliseriez un state management (Context, Redux, etc.)
    sessionStorage.setItem('cartItems', JSON.stringify(selectedItems));
    sessionStorage.setItem('cartSummary', JSON.stringify({ subtotal, shipping, total }));
    
    navigate("/payment");
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 bg-secondary/30">
          <div className="container px-4 py-12">
            <Card className="max-w-2xl mx-auto p-12 text-center">
              <div className="flex flex-col items-center gap-6">
                <div className="h-32 w-32 rounded-full bg-orange-100 flex items-center justify-center">
                  <ShoppingCart className="h-16 w-16 text-orange-500" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-2">Votre panier est vide</h2>
                  <p className="text-muted-foreground">
                    Découvrez nos produits et commencez vos achats
                  </p>
                </div>
                <Button size="lg" asChild className="mt-4">
                  <Link to="/products">
                    Continuer mes achats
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
          <div className="mb-6 flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-3xl font-bold">Panier ({cartItems.length})</h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Cart Items */}
            <div className="lg:col-span-8">
              <Card className="p-6">
                <div className="flex items-center gap-3 pb-4 border-b mb-4">
                  <Checkbox
                    checked={allSelected}
                    onCheckedChange={toggleSelectAll}
                  />
                  <span className="font-medium">
                    Tout sélectionner ({cartItems.length} articles)
                  </span>
                </div>

                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 p-4 border rounded-lg hover:shadow-md transition-shadow"
                    >
                      <Checkbox
                        checked={item.selected}
                        onCheckedChange={() => toggleSelect(item.id)}
                      />
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-24 w-24 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          {item.seller}
                        </p>
                        <p className="text-lg font-bold text-primary">
                          {item.price.toLocaleString()} XFA
                        </p>
                        {item.inStock ? (
                          <p className="text-sm text-green-600 font-medium">En stock</p>
                        ) : (
                          <p className="text-sm text-red-600 font-medium">Rupture de stock</p>
                        )}
                      </div>
                      <div className="flex flex-col items-end justify-between">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeItem(item.id)}
                          className="text-red-500 hover:text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-5 w-5" />
                        </Button>
                        <div className="flex items-center gap-2 border rounded-lg">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => updateQuantity(item.id, -1)}
                            className="h-8 w-8"
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-12 text-center font-medium">
                            {item.quantity}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => updateQuantity(item.id, 1)}
                            className="h-8 w-8"
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-4">
              <Card className="p-6 sticky top-24">
                <h2 className="text-xl font-bold mb-6">Résumé de la commande</h2>
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Sous-total ({selectedItems.length} articles)
                    </span>
                    <span className="font-medium">
                      {subtotal.toLocaleString()} XFA
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Frais de livraison</span>
                    <span className="font-medium">
                      {shipping.toLocaleString()} XFA
                    </span>
                  </div>
                  <div className="border-t pt-4 flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary">{total.toLocaleString()} XFA</span>
                  </div>
                </div>
                <Button
                  size="lg"
                  className="w-full"
                  disabled={selectedItems.length === 0}
                  onClick={handleProceedToPayment}
                >
                  Procéder au paiement ({selectedItems.length})
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full mt-3"
                  asChild
                >
                    {/* nn */}
                  <Link to="/products">Continuer mes achats </Link>
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

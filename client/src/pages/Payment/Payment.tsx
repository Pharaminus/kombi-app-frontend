import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, CreditCard, Smartphone, Wallet, MapPin, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const paymentMethods = [
  {
    id: "momo",
    name: "Mobile Money",
    icon: Smartphone,
    description: "Orange Money, MTN MoMo",
    popular: true,
  },
  {
    id: "card",
    name: "Carte bancaire",
    icon: CreditCard,
    description: "Visa, Mastercard",
  },
  {
    id: "cash",
    name: "Paiement à la livraison",
    icon: Wallet,
    description: "Payez en espèces",
  },
];

const mockCart = {
  items: [
    {
      id: "1",
      name: "Cageot de tomates",
      image: "https://images.unsplash.com/photo-1546470427-227c6933e884?w=100&h=100&fit=crop",
      quantity: 2,
      price: 2500,
    },
    {
      id: "2",
      name: "Arachide",
      image: "https://images.unsplash.com/photo-1585353225822-e80e94ce3b20?w=100&h=100&fit=crop",
      quantity: 1,
      price: 2700,
    },
  ],
  subtotal: 7700,
  shipping: 500,
  total: 8200,
};

export default function Payment() {
  const [selectedMethod, setSelectedMethod] = useState("momo");
  const [cartData, setCartData] = useState<any>(null);
  const [deliveryAddress, setDeliveryAddress] = useState({
    fullName: "Pierre Saha",
    phone: "+237 657 065 606",
    address: "Yaoundé, Bastos, Rue 1234",
  });
  const [paymentDetails, setPaymentDetails] = useState({
    momoNumber: "",
    cardNumber: "",
    cardName: "",
    cardExpiry: "",
    cardCVV: "",
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    // Récupérer les données du panier depuis sessionStorage
    const savedCartItems = sessionStorage.getItem('cartItems');
    const savedCartSummary = sessionStorage.getItem('cartSummary');
    
    if (savedCartItems && savedCartSummary) {
      setCartData({
        items: JSON.parse(savedCartItems),
        ...JSON.parse(savedCartSummary),
      });
    } else {
      // Si pas de données, utiliser les données mock
      setCartData(mockCart);
    }
  }, []);

  const handlePayment = () => {
    if (selectedMethod === "momo" && !paymentDetails.momoNumber) {
      toast({
        title: "Erreur",
        description: "Veuillez entrer votre numéro Mobile Money",
        variant: "destructive",
      });
      return;
    }
    if (
      selectedMethod === "card" &&
      (!paymentDetails.cardNumber ||
        !paymentDetails.cardName ||
        !paymentDetails.cardExpiry ||
        !paymentDetails.cardCVV)
    ) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs de la carte",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);

    // Simuler le traitement du paiement
    setTimeout(() => {
      setIsProcessing(false);
      
      // Nettoyer le sessionStorage
      sessionStorage.removeItem('cartItems');
      sessionStorage.removeItem('cartSummary');

      toast({
        title: "Commande confirmée !",
        description: "Votre commande a été passée avec succès. Vous allez recevoir un email de confirmation.",
        duration: 5000,
      });
      
      // Rediriger vers la page des commandes
      setTimeout(() => {
        navigate("/orders");
      }, 1500);
    }, 2000);
  };

  if (!cartData) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center bg-secondary/30">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-orange-500 mx-auto mb-4"></div>
            <p className="text-gray-600 font-medium">Chargement...</p>
          </div>
        </div>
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
            <div>
              <h1 className="text-3xl font-bold">Paiement</h1>
              <p className="text-muted-foreground">Finalisez votre commande</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Payment Form */}
            <div className="lg:col-span-8 space-y-6">
              {/* Delivery Address */}
              <Card className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="h-5 w-5 text-primary" />
                  <h2 className="text-xl font-semibold">Adresse de livraison</h2>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-secondary/50 rounded-lg">
                    <p className="font-medium">{deliveryAddress.fullName}</p>
                    <p className="text-sm text-muted-foreground">
                      {deliveryAddress.phone}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {deliveryAddress.address}
                    </p>
                  </div>
                  <Button variant="outline" size="sm">
                    Modifier l'adresse
                  </Button>
                </div>
              </Card>

              {/* Payment Method */}
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">Méthode de paiement</h2>
                <RadioGroup value={selectedMethod} onValueChange={setSelectedMethod}>
                  <div className="space-y-3">
                    {paymentMethods.map((method) => {
                      const Icon = method.icon;
                      return (
                        <div
                          key={method.id}
                          className={`relative flex items-center space-x-3 rounded-lg border p-4 cursor-pointer transition-all ${
                            selectedMethod === method.id
                              ? "border-primary bg-primary/5"
                              : "border-gray-200 hover:border-primary/50"
                          }`}
                          onClick={() => setSelectedMethod(method.id)}
                        >
                          <RadioGroupItem value={method.id} id={method.id} />
                          <div className="flex items-center gap-3 flex-1">
                            <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center">
                              <Icon className="h-5 w-5 text-primary" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <Label
                                  htmlFor={method.id}
                                  className="font-medium cursor-pointer"
                                >
                                  {method.name}
                                </Label>
                                {method.popular && (
                                  <span className="text-xs bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full font-medium">
                                    Populaire
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground">
                                {method.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </RadioGroup>

                {/* Payment Details Forms */}
                <div className="mt-6">
                  {selectedMethod === "momo" && (
                    <div className="space-y-4">
                      <Separator />
                      <div>
                        <Label htmlFor="momoNumber">Numéro Mobile Money</Label>
                        <Input
                          id="momoNumber"
                          type="tel"
                          placeholder="+237 6XX XXX XXX"
                          value={paymentDetails.momoNumber}
                          onChange={(e) =>
                            setPaymentDetails({
                              ...paymentDetails,
                              momoNumber: e.target.value,
                            })
                          }
                          className="mt-2"
                        />
                      </div>
                      <div className="flex gap-3">
                        <img
                          src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Orange_logo_%282012%29.svg/320px-Orange_logo_%282012%29.svg.png"
                          alt="Orange Money"
                          className="h-8"
                        />
                        <img
                          src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/MTN_Logo.svg/320px-MTN_Logo.svg.png"
                          alt="MTN MoMo"
                          className="h-8"
                        />
                      </div>
                    </div>
                  )}

                  {selectedMethod === "card" && (
                    <div className="space-y-4">
                      <Separator />
                      <div>
                        <Label htmlFor="cardNumber">Numéro de carte</Label>
                        <Input
                          id="cardNumber"
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          value={paymentDetails.cardNumber}
                          onChange={(e) =>
                            setPaymentDetails({
                              ...paymentDetails,
                              cardNumber: e.target.value,
                            })
                          }
                          className="mt-2"
                        />
                      </div>
                      <div>
                        <Label htmlFor="cardName">Nom sur la carte</Label>
                        <Input
                          id="cardName"
                          type="text"
                          placeholder="PIERRE SAHA"
                          value={paymentDetails.cardName}
                          onChange={(e) =>
                            setPaymentDetails({
                              ...paymentDetails,
                              cardName: e.target.value,
                            })
                          }
                          className="mt-2"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="cardExpiry">Date d'expiration</Label>
                          <Input
                            id="cardExpiry"
                            type="text"
                            placeholder="MM/YY"
                            value={paymentDetails.cardExpiry}
                            onChange={(e) =>
                              setPaymentDetails({
                                ...paymentDetails,
                                cardExpiry: e.target.value,
                              })
                            }
                            className="mt-2"
                          />
                        </div>
                        <div>
                          <Label htmlFor="cardCVV">CVV</Label>
                          <Input
                            id="cardCVV"
                            type="text"
                            placeholder="123"
                            value={paymentDetails.cardCVV}
                            onChange={(e) =>
                              setPaymentDetails({
                                ...paymentDetails,
                                cardCVV: e.target.value,
                              })
                            }
                            className="mt-2"
                          />
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <img
                          src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/320px-Visa_Inc._logo.svg.png"
                          alt="Visa"
                          className="h-8"
                        />
                        <img
                          src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/320px-Mastercard-logo.svg.png"
                          alt="Mastercard"
                          className="h-8"
                        />
                      </div>
                    </div>
                  )}

                  {selectedMethod === "cash" && (
                    <div className="space-y-4">
                      <Separator />
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <p className="text-sm text-blue-800">
                          <strong>Note:</strong> Vous paierez en espèces lors de la
                          livraison de votre commande. Assurez-vous d'avoir le montant
                          exact.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-4">
              <Card className="p-6 sticky top-24">
                <h2 className="text-xl font-semibold mb-4">Résumé de la commande</h2>

                <div className="space-y-3 mb-4">
                  {cartData.items.map((item: any) => (
                    <div key={item.id} className="flex gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-16 w-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-muted-foreground">
                          Qty: {item.quantity}
                        </p>
                        <p className="text-sm font-medium text-primary">
                          {(item.price * item.quantity).toLocaleString()} XFA
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <Separator className="my-4" />

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Sous-total</span>
                    <span className="font-medium">
                      {cartData.subtotal.toLocaleString()} XFA
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Livraison</span>
                    <span className="font-medium">
                      {cartData.shipping.toLocaleString()} XFA
                    </span>
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="flex justify-between text-lg font-bold mb-6">
                  <span>Total</span>
                  <span className="text-primary">
                    {cartData.total.toLocaleString()} XFA
                  </span>
                </div>

                <Button 
                  size="lg" 
                  className="w-full" 
                  onClick={handlePayment}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Traitement en cours...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-5 w-5 mr-2" />
                      Confirmer le paiement
                    </>
                  )}
                </Button>

                <div className="mt-4 p-3 bg-secondary/50 rounded-lg">
                  <p className="text-xs text-center text-muted-foreground">
                    Vos informations de paiement sont sécurisées et cryptées
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

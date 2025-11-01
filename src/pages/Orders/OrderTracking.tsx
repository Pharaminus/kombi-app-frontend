import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Package, Truck, MapPin, CheckCircle, Phone, Clock } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

const mockTracking = {
  orderNumber: "KOM2025-002",
  trackingNumber: "TRK123456789",
  status: "shipped",
  estimatedDelivery: "26 Oct 2025",
  carrier: "KOM-B Express",
  carrierPhone: "+237 677 777 777",
  timeline: [
    {
      status: "Commande passée",
      date: "22 Oct 2025, 10:30",
      description: "Votre commande a été enregistrée",
      completed: true,
      icon: Package,
    },
    {
      status: "Commande confirmée",
      date: "22 Oct 2025, 11:00",
      description: "Le vendeur a confirmé votre commande",
      completed: true,
      icon: CheckCircle,
    },
    {
      status: "En préparation",
      date: "22 Oct 2025, 14:00",
      description: "Votre commande est en cours de préparation",
      completed: true,
      icon: Package,
    },
    {
      status: "Expédiée",
      date: "23 Oct 2025, 09:00",
      description: "Votre colis a été remis au transporteur",
      completed: true,
      icon: Truck,
    },
    {
      status: "En transit",
      date: "24 Oct 2025, 15:30",
      description: "Le colis est en cours de livraison",
      completed: true,
      current: true,
      icon: Truck,
    },
    {
      status: "En livraison",
      date: "À venir",
      description: "Le livreur est en route vers votre adresse",
      completed: false,
      icon: MapPin,
    },
    {
      status: "Livré",
      date: "À venir",
      description: "Colis livré avec succès",
      completed: false,
      icon: CheckCircle,
    },
  ],
  deliveryAddress: {
    name: "Pierre Saha",
    phone: "+237 657 065 606",
    address: "Yaoundé, Bastos, Rue 1234",
  },
  items: [
    {
      id: "1",
      name: "Pomme de terre",
      image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=200&h=200&fit=crop",
      quantity: 2,
      price: 3000,
    },
  ],
};

export default function OrderTracking() {
  const navigate = useNavigate();
  const { orderId } = useParams();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-secondary/30">
        <div className="container px-4 py-6 max-w-4xl">
          <div className="mb-6 flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Suivi de commande</h1>
              <p className="text-muted-foreground">
                Commande #{mockTracking.orderNumber}
              </p>
            </div>
          </div>

          {/* Status Summary */}
          <Card className="p-6 mb-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-full bg-orange-100 flex items-center justify-center">
                  <Truck className="h-8 w-8 text-orange-500" />
                </div>
                <div>
                  <Badge className="mb-2">En transit</Badge>
                  <p className="text-sm text-muted-foreground">
                    Numéro de suivi: {mockTracking.trackingNumber}
                  </p>
                </div>
              </div>
              <div className="text-center md:text-right">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                  <Clock className="h-4 w-4" />
                  <span>Livraison estimée</span>
                </div>
                <p className="text-xl font-bold text-primary">
                  {mockTracking.estimatedDelivery}
                </p>
              </div>
            </div>
          </Card>

          {/* Carrier Info */}
          <Card className="p-6 mb-6">
            <h2 className="font-semibold mb-4">Informations du transporteur</h2>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{mockTracking.carrier}</p>
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  {mockTracking.carrierPhone}
                </p>
              </div>
              <Button variant="outline">
                <Phone className="h-4 w-4 mr-2" />
                Contacter
              </Button>
            </div>
          </Card>

          {/* Timeline */}
          <Card className="p-6 mb-6">
            <h2 className="font-semibold mb-6">Historique de livraison</h2>
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200" />
              <div className="space-y-6">
                {mockTracking.timeline.map((event, index) => {
                  const Icon = event.icon;
                  return (
                    <div key={index} className="relative flex gap-4">
                      <div
                        className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 ${
                          event.completed
                            ? "bg-orange-500 border-orange-500"
                            : "bg-white border-gray-300"
                        } ${event.current ? "ring-4 ring-orange-200" : ""}`}
                      >
                        <Icon
                          className={`h-4 w-4 ${
                            event.completed ? "text-white" : "text-gray-400"
                          }`}
                        />
                      </div>
                      <div className="flex-1 pb-6">
                        <div className="flex items-center justify-between mb-1">
                          <h3
                            className={`font-medium ${
                              event.current ? "text-orange-500" : ""
                            }`}
                          >
                            {event.status}
                          </h3>
                          <span className="text-sm text-muted-foreground">
                            {event.date}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {event.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>

          {/* Delivery Address */}
          <Card className="p-6 mb-6">
            <h2 className="font-semibold mb-4">Adresse de livraison</h2>
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-orange-500 mt-1" />
              <div>
                <p className="font-medium">{mockTracking.deliveryAddress.name}</p>
                <p className="text-sm text-muted-foreground">
                  {mockTracking.deliveryAddress.phone}
                </p>
                <p className="text-sm text-muted-foreground">
                  {mockTracking.deliveryAddress.address}
                </p>
              </div>
            </div>
          </Card>

          {/* Order Items */}
          <Card className="p-6">
            <h2 className="font-semibold mb-4">Articles commandés</h2>
            <div className="space-y-4">
              {mockTracking.items.map((item) => (
                <div key={item.id} className="flex gap-4 items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-medium">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      Quantité: {item.quantity}
                    </p>
                  </div>
                  <div className="text-right font-medium">
                    {(item.price * item.quantity).toLocaleString()} XFA
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}

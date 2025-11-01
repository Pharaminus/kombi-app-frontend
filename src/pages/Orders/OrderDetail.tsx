import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  ArrowLeft, 
  Package, 
  Truck, 
  CheckCircle, 
  XCircle, 
  MapPin, 
  Phone, 
  Mail,
  Calendar,
  CreditCard,
  Star,
  MessageSquare,
  Download,
  Copy,
  Check
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";

interface OrderItem {
  id: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  seller: string;
  sellerId: string;
}

interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  trackingNumber?: string;
  canReview?: boolean;
  estimatedDelivery?: string;
  paymentMethod: string;
  deliveryAddress: {
    name: string;
    phone: string;
    email: string;
    address: string;
    city: string;
  };
  statusHistory: {
    status: string;
    date: string;
    description: string;
  }[];
}

// Mock data - à remplacer par un appel API réel
const mockOrdersData: Record<string, Order> = {
  "1": {
    id: "1",
    orderNumber: "KOM2025-001",
    date: "20 Oct 2025, 14:30",
    status: "delivered",
    subtotal: 7500,
    deliveryFee: 500,
    discount: 0,
    total: 8000,
    canReview: true,
    paymentMethod: "Mobile Money",
    estimatedDelivery: "22 Oct 2025",
    deliveryAddress: {
      name: "Pierre Saha",
      phone: "657 065 606",
      email: "pierre.saha@example.com",
      address: "Rue 1.234, Quartier Bastos",
      city: "Yaoundé, Cameroun",
    },
    items: [
      {
        id: "1",
        name: "Cageot de tomates",
        image: "https://images.unsplash.com/photo-1546470427-227c6933e884?w=200&h=200&fit=crop",
        price: 2500,
        quantity: 2,
        seller: "La Ferme Du Soleil Levant",
        sellerId: "seller-1",
      },
      {
        id: "2",
        name: "Arachide",
        image: "https://images.unsplash.com/photo-1585353225822-e80e94ce3b20?w=200&h=200&fit=crop",
        price: 2500,
        quantity: 1,
        seller: "La Ferme Du Soleil Levant",
        sellerId: "seller-1",
      },
    ],
    statusHistory: [
      {
        status: "Commande passée",
        date: "20 Oct 2025, 14:30",
        description: "Votre commande a été enregistrée avec succès",
      },
      {
        status: "En préparation",
        date: "20 Oct 2025, 16:00",
        description: "Le vendeur prépare votre commande",
      },
      {
        status: "Expédiée",
        date: "21 Oct 2025, 09:00",
        description: "Votre colis a été remis au transporteur",
      },
      {
        status: "Livré",
        date: "22 Oct 2025, 11:30",
        description: "Votre commande a été livrée avec succès",
      },
    ],
  },
  "2": {
    id: "2",
    orderNumber: "KOM2025-002",
    date: "22 Oct 2025, 10:15",
    status: "shipped",
    subtotal: 6000,
    deliveryFee: 500,
    discount: 200,
    total: 6300,
    trackingNumber: "TRK123456789",
    estimatedDelivery: "25 Oct 2025",
    paymentMethod: "Carte Bancaire",
    deliveryAddress: {
      name: "Pierre Saha",
      phone: "657 065 606",
      email: "pierre.saha@example.com",
      address: "Rue 1.234, Quartier Bastos",
      city: "Yaoundé, Cameroun",
    },
    items: [
      {
        id: "3",
        name: "Pomme de terre",
        image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=200&h=200&fit=crop",
        price: 3000,
        quantity: 2,
        seller: "Agro Market",
        sellerId: "seller-2",
      },
    ],
    statusHistory: [
      {
        status: "Commande passée",
        date: "22 Oct 2025, 10:15",
        description: "Votre commande a été enregistrée avec succès",
      },
      {
        status: "En préparation",
        date: "22 Oct 2025, 14:00",
        description: "Le vendeur prépare votre commande",
      },
      {
        status: "Expédiée",
        date: "23 Oct 2025, 08:00",
        description: "Votre colis a été remis au transporteur",
      },
    ],
  },
  "3": {
    id: "3",
    orderNumber: "KOM2025-003",
    date: "24 Oct 2025, 09:45",
    status: "processing",
    subtotal: 5400,
    deliveryFee: 500,
    discount: 0,
    total: 5900,
    estimatedDelivery: "27 Oct 2025",
    paymentMethod: "Paiement à la livraison",
    deliveryAddress: {
      name: "Pierre Saha",
      phone: "657 065 606",
      email: "pierre.saha@example.com",
      address: "Rue 1.234, Quartier Bastos",
      city: "Yaoundé, Cameroun",
    },
    items: [
      {
        id: "4",
        name: "Manioc",
        image: "https://images.unsplash.com/photo-1601039641847-7857b994d704?w=200&h=200&fit=crop",
        price: 2700,
        quantity: 2,
        seller: "Bio Ferme",
        sellerId: "seller-3",
      },
    ],
    statusHistory: [
      {
        status: "Commande passée",
        date: "24 Oct 2025, 09:45",
        description: "Votre commande a été enregistrée avec succès",
      },
      {
        status: "En préparation",
        date: "24 Oct 2025, 11:00",
        description: "Le vendeur prépare votre commande",
      },
    ],
  },
};

export default function OrderDetail() {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Simuler un appel API
    setTimeout(() => {
      if (orderId && mockOrdersData[orderId]) {
        setOrder(mockOrdersData[orderId]);
      }
      setLoading(false);
    }, 300);
  }, [orderId]);

  const getStatusBadge = (status: Order["status"]) => {
    const statusConfig = {
      pending: { label: "En attente", variant: "secondary" as const, icon: Package, color: "bg-gray-100 text-gray-800" },
      processing: { label: "En préparation", variant: "default" as const, icon: Package, color: "bg-blue-100 text-blue-800" },
      shipped: { label: "Expédié", variant: "default" as const, icon: Truck, color: "bg-yellow-100 text-yellow-800" },
      delivered: { label: "Livré", variant: "default" as const, icon: CheckCircle, color: "bg-green-100 text-green-800" },
      cancelled: { label: "Annulé", variant: "destructive" as const, icon: XCircle, color: "bg-red-100 text-red-800" },
    };

    const config = statusConfig[status];
    const Icon = config.icon;

    return (
      <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${config.color} w-fit`}>
        <Icon className="h-4 w-4" />
        <span className="font-semibold">{config.label}</span>
      </div>
    );
  };

  const copyOrderNumber = () => {
    if (order) {
      navigator.clipboard.writeText(order.orderNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (loading) {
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

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center bg-secondary/30">
          <Card className="p-12 text-center max-w-md">
            <Package className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-2xl font-bold mb-2">Commande introuvable</h2>
            <p className="text-muted-foreground mb-6">
              Cette commande n'existe pas ou a été supprimée
            </p>
            <Button asChild>
              <Link to="/orders">Retour aux commandes</Link>
            </Button>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-secondary/30">
        <div className="container px-4 py-6 max-w-6xl">
          {/* Header */}
          <div className="mb-6">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="mb-4">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold mb-2">Détails de la commande</h1>
                <div className="flex items-center gap-3">
                  <span className="text-muted-foreground">#{order.orderNumber}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={copyOrderNumber}
                    className="h-6 px-2"
                  >
                    {copied ? (
                      <Check className="h-3 w-3 text-green-600" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                  </Button>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                {getStatusBadge(order.status)}
                <p className="text-sm text-muted-foreground">
                  <Calendar className="h-3 w-3 inline mr-1" />
                  Passée le {order.date}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Suivi de commande */}
              <Card className="p-6">
                <h2 className="text-xl font-bold mb-6">Suivi de la commande</h2>
                <div className="space-y-6">
                  {order.statusHistory.map((history, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className={`h-10 w-10 rounded-full flex items-center justify-center ${
                            index === order.statusHistory.length - 1
                              ? "bg-orange-500 text-white"
                              : "bg-gray-200 text-gray-600"
                          }`}
                        >
                          {index === order.statusHistory.length - 1 ? (
                            <CheckCircle className="h-5 w-5" />
                          ) : (
                            <div className="h-2 w-2 rounded-full bg-current" />
                          )}
                        </div>
                        {index !== order.statusHistory.length - 1 && (
                          <div className="w-0.5 h-16 bg-gray-200 my-2" />
                        )}
                      </div>
                      <div className="flex-1 pb-6">
                        <h3 className="font-semibold mb-1">{history.status}</h3>
                        <p className="text-sm text-muted-foreground mb-1">
                          {history.date}
                        </p>
                        <p className="text-sm">{history.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {order.estimatedDelivery && order.status !== "delivered" && (
                  <div className="mt-6 p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <p className="text-sm font-medium text-orange-900">
                      <Truck className="h-4 w-4 inline mr-2" />
                      Livraison estimée : {order.estimatedDelivery}
                    </p>
                  </div>
                )}
              </Card>

              {/* Articles commandés */}
              <Card className="p-6">
                <h2 className="text-xl font-bold mb-6">Articles commandés</h2>
                <div className="space-y-4">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex gap-4 pb-4 border-b last:border-0">
                      <Link to={`/products/${item.id}`}>
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-24 w-24 object-cover rounded-lg hover:opacity-80 transition-opacity"
                        />
                      </Link>
                      <div className="flex-1">
                        <Link to={`/products/${item.id}`}>
                          <h3 className="font-semibold hover:text-orange-500 transition-colors">
                            {item.name}
                          </h3>
                        </Link>
                        <Link to={`/seller/${item.sellerId}`}>
                          <p className="text-sm text-muted-foreground hover:text-orange-500 transition-colors">
                            Vendeur: {item.seller}
                          </p>
                        </Link>
                        <p className="text-sm text-muted-foreground mt-2">
                          Quantité: {item.quantity}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-lg">
                          {(item.price * item.quantity).toLocaleString()} XFA
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {item.price.toLocaleString()} XFA / unité
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Récapitulatif */}
              <Card className="p-6">
                <h2 className="text-lg font-bold mb-4">Récapitulatif</h2>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Sous-total</span>
                    <span className="font-medium">
                      {order.subtotal.toLocaleString()} XFA
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Frais de livraison</span>
                    <span className="font-medium">
                      {order.deliveryFee.toLocaleString()} XFA
                    </span>
                  </div>
                  {order.discount > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Réduction</span>
                      <span className="font-medium">
                        -{order.discount.toLocaleString()} XFA
                      </span>
                    </div>
                  )}
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-orange-500">
                      {order.total.toLocaleString()} XFA
                    </span>
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <CreditCard className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Paiement:</span>
                    <span className="font-medium">{order.paymentMethod}</span>
                  </div>
                  {order.trackingNumber && (
                    <div className="flex items-center gap-2 text-sm">
                      <Package className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Suivi:</span>
                      <span className="font-medium font-mono text-xs">
                        {order.trackingNumber}
                      </span>
                    </div>
                  )}
                </div>
              </Card>

              {/* Adresse de livraison */}
              <Card className="p-6">
                <h2 className="text-lg font-bold mb-4">Adresse de livraison</h2>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-1" />
                    <div>
                      <p className="font-semibold">{order.deliveryAddress.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {order.deliveryAddress.address}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {order.deliveryAddress.city}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{order.deliveryAddress.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-xs">{order.deliveryAddress.email}</span>
                  </div>
                </div>
              </Card>

              {/* Actions */}
              <Card className="p-6">
                <h2 className="text-lg font-bold mb-4">Actions</h2>
                <div className="space-y-2">
                  {order.trackingNumber && (
                    <Button variant="outline" className="w-full" asChild>
                      <Link to={`/orders/${order.id}/tracking`}>
                        <Truck className="h-4 w-4 mr-2" />
                        Suivre la livraison
                      </Link>
                    </Button>
                  )}
                  {order.canReview && (
                    <Button variant="outline" className="w-full" asChild>
                      <Link to={`/orders/${order.id}/review`}>
                        <Star className="h-4 w-4 mr-2" />
                        Laisser un avis
                      </Link>
                    </Button>
                  )}
                  <Button variant="outline" className="w-full">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Contacter le vendeur
                  </Button>
                  {order.status === "delivered" && (
                    <Button variant="outline" className="w-full" asChild>
                      <Link to="/returns">
                        <Package className="h-4 w-4 mr-2" />
                        Retour & Remboursement
                      </Link>
                    </Button>
                  )}
                  <Button variant="outline" className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Télécharger la facture
                  </Button>
                  {order.status === "pending" && (
                    <Button variant="destructive" className="w-full">
                      <XCircle className="h-4 w-4 mr-2" />
                      Annuler la commande
                    </Button>
                  )}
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

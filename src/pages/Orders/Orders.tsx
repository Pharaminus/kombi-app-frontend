import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Package, Truck, CheckCircle, XCircle, ArrowLeft, Star } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

interface OrderItem {
  id: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  total: number;
  items: OrderItem[];
  trackingNumber?: string;
  canReview?: boolean;
}

const mockOrders: Order[] = [
  {
    id: "1",
    orderNumber: "KOM2025-001",
    date: "20 Oct 2025",
    status: "delivered",
    total: 7500,
    canReview: true,
    items: [
      {
        id: "1",
        name: "Cageot de tomates",
        image: "https://images.unsplash.com/photo-1546470427-227c6933e884?w=200&h=200&fit=crop",
        price: 2500,
        quantity: 2,
      },
      {
        id: "2",
        name: "Arachide",
        image: "https://images.unsplash.com/photo-1585353225822-e80e94ce3b20?w=200&h=200&fit=crop",
        price: 2500,
        quantity: 1,
      },
    ],
  },
  {
    id: "2",
    orderNumber: "KOM2025-002",
    date: "22 Oct 2025",
    status: "shipped",
    total: 6000,
    trackingNumber: "TRK123456789",
    items: [
      {
        id: "3",
        name: "Pomme de terre",
        image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=200&h=200&fit=crop",
        price: 3000,
        quantity: 2,
      },
    ],
  },
  {
    id: "3",
    orderNumber: "KOM2025-003",
    date: "24 Oct 2025",
    status: "processing",
    total: 5400,
    items: [
      {
        id: "4",
        name: "Manioc",
        image: "https://images.unsplash.com/photo-1601039641847-7857b994d704?w=200&h=200&fit=crop",
        price: 2700,
        quantity: 2,
      },
    ],
  },
];

export default function Orders() {
  const [activeTab, setActiveTab] = useState("all");
  const navigate = useNavigate();

  const getStatusBadge = (status: Order["status"]) => {
    const statusConfig = {
      pending: { label: "En attente", variant: "secondary" as const, icon: Package },
      processing: { label: "En préparation", variant: "default" as const, icon: Package },
      shipped: { label: "Expédié", variant: "default" as const, icon: Truck },
      delivered: { label: "Livré", variant: "default" as const, icon: CheckCircle },
      cancelled: { label: "Annulé", variant: "destructive" as const, icon: XCircle },
    };

    const config = statusConfig[status];
    const Icon = config.icon;

    return (
      <Badge variant={config.variant} className="flex items-center gap-1 w-fit">
        <Icon className="h-3 w-3" />
        {config.label}
      </Badge>
    );
  };

  const filterOrders = (status?: Order["status"]) => {
    if (!status) return mockOrders;
    return mockOrders.filter((order) => order.status === status);
  };

  const renderOrders = (orders: Order[]) => {
    if (orders.length === 0) {
      return (
        <Card className="p-12 text-center">
          <Package className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-semibold mb-2">Aucune commande</h3>
          <p className="text-muted-foreground mb-4">
            Vous n'avez pas encore de commande dans cette catégorie
          </p>
          <Button asChild>
            <Link to="/products">Commencer mes achats</Link>
          </Button>
        </Card>
      );
    }

    return (
      <div className="space-y-4">
        {orders.map((order) => (
          <Card key={order.id} className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-lg">
                    Commande #{order.orderNumber}
                  </h3>
                  {getStatusBadge(order.status)}
                </div>
                <p className="text-sm text-muted-foreground">
                  Passée le {order.date}
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-primary">
                  {order.total.toLocaleString()} XFA
                </p>
                <p className="text-sm text-muted-foreground">
                  {order.items.length} {order.items.length > 1 ? "articles" : "article"}
                </p>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              {order.items.map((item) => (
                <div key={item.id} className="flex gap-4 items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium">{item.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {item.price.toLocaleString()} XFA x {item.quantity}
                    </p>
                  </div>
                  <div className="text-right font-medium">
                    {(item.price * item.quantity).toLocaleString()} XFA
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t">
              {order.trackingNumber && (
                <Button variant="outline" asChild>
                  <Link to={`/orders/${order.id}/tracking`}>
                    <Truck className="h-4 w-4 mr-2" />
                    Suivre la livraison
                  </Link>
                </Button>
              )}
              {order.canReview && (
                <Button variant="outline" asChild>
                  <Link to={`/orders/${order.id}/review`}>
                    <Star className="h-4 w-4 mr-2" />
                    Laisser un avis
                  </Link>
                </Button>
              )}
              <Button variant="outline" asChild>
                <Link to={`/orders/${order.id}`}>Voir les détails</Link>
              </Button>
              {order.status === "delivered" && (
                <Button variant="outline" asChild>
                  <Link to="/returns">Retour & Remboursement</Link>
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>
    );
  };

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
              <h1 className="text-3xl font-bold">Mes commandes</h1>
              <p className="text-muted-foreground">
                Suivez et gérez vos commandes
              </p>
            </div>
          </div>

          <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-5 mb-6">
              <TabsTrigger value="all">
                Toutes
                <Badge variant="secondary" className="ml-2">
                  {mockOrders.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="processing">
                En cours
                <Badge variant="secondary" className="ml-2">
                  {filterOrders("processing").length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="shipped">
                Expédiées
                <Badge variant="secondary" className="ml-2">
                  {filterOrders("shipped").length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="delivered">
                Livrées
                <Badge variant="secondary" className="ml-2">
                  {filterOrders("delivered").length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="cancelled">
                Annulées
                <Badge variant="secondary" className="ml-2">
                  {filterOrders("cancelled").length}
                </Badge>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all">{renderOrders(mockOrders)}</TabsContent>
            <TabsContent value="processing">
              {renderOrders(filterOrders("processing"))}
            </TabsContent>
            <TabsContent value="shipped">
              {renderOrders(filterOrders("shipped"))}
            </TabsContent>
            <TabsContent value="delivered">
              {renderOrders(filterOrders("delivered"))}
            </TabsContent>
            <TabsContent value="cancelled">
              {renderOrders(filterOrders("cancelled"))}
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
}

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Truck, MapPin, CheckCircle, Clock } from "lucide-react";

export default function DeliveryDashboard() {
  const [activeTab, setActiveTab] = useState("pending");

  const stats = [
    { title: "Livraisons du jour", value: "8", icon: Truck, change: "2 en cours" },
    { title: "Terminées", value: "145", icon: CheckCircle, change: "Ce mois" },
    { title: "Temps moyen", value: "32 min", icon: Clock, change: "-5 min vs dernier mois" },
  ];

  const deliveries = [
    {
      id: "DEL-001",
      order: "ORD-001",
      customer: "Jean Dupont",
      address: "15 Rue de la Paix, 75001 Paris",
      status: "assigned",
      distance: "2.3 km",
      estimatedTime: "15 min",
    },
    {
      id: "DEL-002",
      order: "ORD-002",
      customer: "Marie Martin",
      address: "8 Avenue des Champs, 75008 Paris",
      status: "in_transit",
      distance: "1.8 km",
      estimatedTime: "10 min",
    },
    {
      id: "DEL-003",
      order: "ORD-003",
      customer: "Pierre Durant",
      address: "22 Boulevard Haussmann, 75009 Paris",
      status: "delivered",
      distance: "3.1 km",
      deliveredAt: "14:32",
    },
  ];

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: "default" | "secondary" | "destructive"; label: string }> = {
      assigned: { variant: "secondary", label: "Assignée" },
      in_transit: { variant: "default", label: "En cours" },
      delivered: { variant: "default", label: "Livrée" },
    };
    const config = variants[status] || { variant: "default", label: status };
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const filteredDeliveries = deliveries.filter((delivery) => {
    if (activeTab === "pending") return delivery.status === "assigned";
    if (activeTab === "in_progress") return delivery.status === "in_transit";
    if (activeTab === "completed") return delivery.status === "delivered";
    return true;
  });

  return (
    <div className="container mx-auto p-6 space-y-6" data-testid="delivery-dashboard">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-dashboard-title">Tableau de bord Livreur</h1>
          <p className="text-muted-foreground">Mes livraisons KOM-B</p>
        </div>
        <Button variant="outline" data-testid="button-my-location">
          <MapPin className="mr-2 h-4 w-4" />
          Ma position
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.title} data-testid={`card-stat-${stat.title.toLowerCase().replace(/\s/g, '-')}`}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid={`text-stat-${stat.title.toLowerCase().replace(/\s/g, '-')}`}>{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="pending" data-testid="tab-pending">
            En attente ({deliveries.filter((d) => d.status === "assigned").length})
          </TabsTrigger>
          <TabsTrigger value="in_progress" data-testid="tab-in-progress">
            En cours ({deliveries.filter((d) => d.status === "in_transit").length})
          </TabsTrigger>
          <TabsTrigger value="completed" data-testid="tab-completed">
            Terminées ({deliveries.filter((d) => d.status === "delivered").length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Livraisons</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredDeliveries.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">Aucune livraison dans cette catégorie</p>
                ) : (
                  filteredDeliveries.map((delivery) => (
                    <div
                      key={delivery.id}
                      className="flex items-start justify-between p-4 border rounded-lg"
                      data-testid={`delivery-item-${delivery.id}`}
                    >
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium" data-testid={`text-delivery-id-${delivery.id}`}>{delivery.id}</h3>
                          {getStatusBadge(delivery.status)}
                        </div>
                        <p className="text-sm font-medium" data-testid={`text-customer-${delivery.id}`}>{delivery.customer}</p>
                        <p className="text-sm text-muted-foreground flex items-start gap-2">
                          <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                          <span data-testid={`text-address-${delivery.id}`}>{delivery.address}</span>
                        </p>
                        <div className="flex gap-4 text-sm">
                          <span className="text-muted-foreground">Distance: {delivery.distance}</span>
                          {delivery.estimatedTime && (
                            <span className="text-muted-foreground" data-testid={`text-eta-${delivery.id}`}>
                              ETA: {delivery.estimatedTime}
                            </span>
                          )}
                          {delivery.deliveredAt && (
                            <span className="text-green-600 font-medium" data-testid={`text-delivered-at-${delivery.id}`}>
                              Livrée à {delivery.deliveredAt}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        {delivery.status === "assigned" && (
                          <Button size="sm" data-testid={`button-start-${delivery.id}`}>
                            Commencer
                          </Button>
                        )}
                        {delivery.status === "in_transit" && (
                          <Button size="sm" data-testid={`button-complete-${delivery.id}`}>
                            Marquer livrée
                          </Button>
                        )}
                        <Button variant="outline" size="sm" data-testid={`button-details-${delivery.id}`}>
                          Détails
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

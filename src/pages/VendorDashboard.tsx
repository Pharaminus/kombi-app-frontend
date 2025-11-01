import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Package, ShoppingCart, TrendingUp, Plus } from "lucide-react";

export default function VendorDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const stats = [
    { title: "Total Products", value: "24", icon: Package, change: "+3 this month" },
    { title: "Active Orders", value: "12", icon: ShoppingCart, change: "5 pending" },
    { title: "Revenue", value: "$3,245", icon: TrendingUp, change: "+12% vs last month" },
  ];

  const products = [
    { id: 1, name: "Tomates Bio", price: "2.50€/kg", stock: 45, status: "active" },
    { id: 2, name: "Carottes", price: "1.80€/kg", stock: 12, status: "low" },
    { id: 3, name: "Salades", price: "1.50€/pcs", stock: 0, status: "out" },
  ];

  const orders = [
    { id: "ORD-001", customer: "Jean Dupont", items: 3, total: "24.50€", status: "pending" },
    { id: "ORD-002", customer: "Marie Martin", items: 5, total: "42.00€", status: "confirmed" },
    { id: "ORD-003", customer: "Pierre Durant", items: 2, total: "15.30€", status: "shipped" },
  ];

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: "default" | "secondary" | "destructive"; label: string }> = {
      active: { variant: "default", label: "Actif" },
      low: { variant: "secondary", label: "Stock faible" },
      out: { variant: "destructive", label: "Rupture" },
      pending: { variant: "secondary", label: "En attente" },
      confirmed: { variant: "default", label: "Confirmée" },
      shipped: { variant: "default", label: "Expédiée" },
    };
    const config = variants[status] || { variant: "default", label: status };
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  return (
    <div className="container mx-auto p-6 space-y-6" data-testid="vendor-dashboard">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-dashboard-title">Tableau de bord Vendeur</h1>
          <p className="text-muted-foreground">La Ferme Du Soleil Levant</p>
        </div>
        <Button data-testid="button-add-product">
          <Plus className="mr-2 h-4 w-4" />
          Ajouter un produit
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
          <TabsTrigger value="overview" data-testid="tab-overview">Aperçu</TabsTrigger>
          <TabsTrigger value="products" data-testid="tab-products">Mes Produits</TabsTrigger>
          <TabsTrigger value="orders" data-testid="tab-orders">Commandes</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Activité récente</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Nouvelle commande reçue</p>
                    <p className="text-sm text-muted-foreground">Il y a 2 heures</p>
                  </div>
                  <Badge>Nouveau</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Stock faible: Carottes</p>
                    <p className="text-sm text-muted-foreground">Il y a 5 heures</p>
                  </div>
                  <Badge variant="secondary">Alerte</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="products" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Mes Produits</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {products.map((product) => (
                  <div key={product.id} className="flex items-center justify-between p-4 border rounded-lg" data-testid={`product-item-${product.id}`}>
                    <div className="flex-1">
                      <h3 className="font-medium" data-testid={`text-product-name-${product.id}`}>{product.name}</h3>
                      <p className="text-sm text-muted-foreground">{product.price}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm font-medium" data-testid={`text-stock-${product.id}`}>Stock: {product.stock}</p>
                        {getStatusBadge(product.status)}
                      </div>
                      <Button variant="outline" size="sm" data-testid={`button-edit-${product.id}`}>Modifier</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="orders" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Commandes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg" data-testid={`order-item-${order.id}`}>
                    <div className="flex-1">
                      <h3 className="font-medium" data-testid={`text-order-id-${order.id}`}>{order.id}</h3>
                      <p className="text-sm text-muted-foreground">{order.customer}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm font-medium" data-testid={`text-order-total-${order.id}`}>{order.total}</p>
                        <p className="text-xs text-muted-foreground">{order.items} articles</p>
                      </div>
                      {getStatusBadge(order.status)}
                      <Button variant="outline" size="sm" data-testid={`button-view-order-${order.id}`}>Voir</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

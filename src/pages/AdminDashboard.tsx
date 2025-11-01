import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Users, Store, TrendingUp, ShoppingBag } from "lucide-react";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const stats = [
    { title: "Total Utilisateurs", value: "1,234", icon: Users, change: "+54 ce mois" },
    { title: "Vendeurs Actifs", value: "45", icon: Store, change: "+3 nouveaux" },
    { title: "Chiffre d'affaires", value: "45,231€", icon: TrendingUp, change: "+18% vs dernier mois" },
    { title: "Commandes", value: "892", icon: ShoppingBag, change: "+126 cette semaine" },
  ];

  const users = [
    { id: 1, name: "Jean Dupont", email: "jean@email.com", role: "customer", status: "active", orders: 12 },
    { id: 2, name: "Marie Martin", email: "marie@email.com", role: "vendor", status: "active", products: 24 },
    { id: 3, name: "Pierre Durant", email: "pierre@email.com", role: "delivery", status: "active", deliveries: 145 },
    { id: 4, name: "Sophie Leroy", email: "sophie@email.com", role: "customer", status: "inactive", orders: 3 },
  ];

  const vendors = [
    { id: 1, name: "La Ferme Du Soleil Levant", products: 24, revenue: "12,450€", rating: 4.8, status: "active" },
    { id: 2, name: "Bio Market", products: 18, revenue: "8,230€", rating: 4.5, status: "active" },
    { id: 3, name: "Fruits de Saison", products: 12, revenue: "5,120€", rating: 4.7, status: "pending" },
  ];

  const getRoleBadge = (role: string) => {
    const variants: Record<string, { variant: "default" | "secondary" | "destructive"; label: string }> = {
      customer: { variant: "default", label: "Client" },
      vendor: { variant: "secondary", label: "Vendeur" },
      delivery: { variant: "default", label: "Livreur" },
      admin: { variant: "destructive", label: "Admin" },
    };
    const config = variants[role] || { variant: "default", label: role };
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: "default" | "secondary" | "destructive"; label: string }> = {
      active: { variant: "default", label: "Actif" },
      inactive: { variant: "secondary", label: "Inactif" },
      pending: { variant: "secondary", label: "En attente" },
    };
    const config = variants[status] || { variant: "default", label: status };
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  return (
    <div className="container mx-auto p-6 space-y-6" data-testid="admin-dashboard">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-dashboard-title">Tableau de bord Administrateur</h1>
          <p className="text-muted-foreground">Gestion de la plateforme KOM-B</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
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
          <TabsTrigger value="users" data-testid="tab-users">Utilisateurs</TabsTrigger>
          <TabsTrigger value="vendors" data-testid="tab-vendors">Vendeurs</TabsTrigger>
          <TabsTrigger value="analytics" data-testid="tab-analytics">Analytiques</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Activité récente</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Nouveau vendeur inscrit</p>
                      <p className="text-sm text-muted-foreground">Fruits de Saison - Il y a 1 heure</p>
                    </div>
                    <Badge>Nouveau</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Pic de commandes</p>
                      <p className="text-sm text-muted-foreground">+42 commandes aujourd'hui</p>
                    </div>
                    <Badge variant="default">Info</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Maintenance programmée</p>
                      <p className="text-sm text-muted-foreground">Dimanche 3h-5h</p>
                    </div>
                    <Badge variant="secondary">Planifié</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Statistiques rapides</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Taux de conversion</span>
                    <span className="font-bold">3.2%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Panier moyen</span>
                    <span className="font-bold">42.50€</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Satisfaction client</span>
                    <span className="font-bold">4.6/5</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Temps de livraison moyen</span>
                    <span className="font-bold">32 min</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Utilisateurs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {users.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg" data-testid={`user-item-${user.id}`}>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium" data-testid={`text-user-name-${user.id}`}>{user.name}</h3>
                        {getRoleBadge(user.role)}
                        {getStatusBadge(user.status)}
                      </div>
                      <p className="text-sm text-muted-foreground" data-testid={`text-user-email-${user.id}`}>{user.email}</p>
                      <p className="text-xs text-muted-foreground">
                        {user.orders && `${user.orders} commandes`}
                        {user.products && `${user.products} produits`}
                        {user.deliveries && `${user.deliveries} livraisons`}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" data-testid={`button-edit-user-${user.id}`}>Modifier</Button>
                      <Button variant="outline" size="sm" data-testid={`button-view-user-${user.id}`}>Voir</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="vendors" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Vendeurs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {vendors.map((vendor) => (
                  <div key={vendor.id} className="flex items-center justify-between p-4 border rounded-lg" data-testid={`vendor-item-${vendor.id}`}>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium" data-testid={`text-vendor-name-${vendor.id}`}>{vendor.name}</h3>
                        {getStatusBadge(vendor.status)}
                      </div>
                      <div className="flex gap-4 text-sm text-muted-foreground mt-1">
                        <span>{vendor.products} produits</span>
                        <span data-testid={`text-vendor-revenue-${vendor.id}`}>CA: {vendor.revenue}</span>
                        <span>Note: {vendor.rating}/5</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {vendor.status === "pending" && (
                        <Button size="sm" data-testid={`button-approve-vendor-${vendor.id}`}>Approuver</Button>
                      )}
                      <Button variant="outline" size="sm" data-testid={`button-view-vendor-${vendor.id}`}>Voir</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Analytiques avancées</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-2">Revenus par catégorie</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Fruits & Légumes</span>
                      <span className="font-medium">18,450€ (41%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: "41%" }}></div>
                    </div>
                  </div>
                  <div className="space-y-2 mt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Viandes & Poissons</span>
                      <span className="font-medium">12,230€ (27%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: "27%" }}></div>
                    </div>
                  </div>
                  <div className="space-y-2 mt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Produits Laitiers</span>
                      <span className="font-medium">8,120€ (18%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: "18%" }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

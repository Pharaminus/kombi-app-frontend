import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Package, Headphones, Bell } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

export default function NotificationDetail() {
  const { type, id } = useParams();
  const navigate = useNavigate();

  const icon = () => {
    if (type === "colis") return <Package className="h-8 w-8 text-green-500" />;
    if (type === "service-client") return <Headphones className="h-8 w-8 text-blue-500" />;
    return <Bell className="h-8 w-8 text-orange-500" />;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-secondary/30">
        <div className="container px-4 py-6 max-w-3xl">
          <div className="mb-4">
            <Button variant="ghost" onClick={() => navigate(-1)}>
              <ArrowLeft className="h-4 w-4" /> Retour
            </Button>
          </div>

          <Card className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-12 w-12 rounded-lg bg-secondary/50 flex items-center justify-center">
                {icon()}
              </div>
              <div>
                <h1 className="text-xl font-bold">Détails de la notification</h1>
                <p className="text-sm text-muted-foreground">Type: {type}</p>
              </div>
            </div>

            <div className="space-y-4 text-sm text-muted-foreground">
              <p><strong>ID :</strong> {id}</p>
              <p><strong>Titre :</strong> Exemple de notification</p>
              <p><strong>Message :</strong> Ceci est le détail de la notification. Vous pouvez adapter ce contenu en fonction des données réelles provenant de l'API.</p>
              <p><strong>Date :</strong> 25 Oct 2025 - 10:30</p>
            </div>

            <div className="mt-6">
              <Button variant="outline" onClick={() => navigate('/notifications')}>Retour aux notifications</Button>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}

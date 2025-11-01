import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function Privacy() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-secondary/30">
        <div className="container px-4 py-6 max-w-4xl">
          <div className="mb-4">
            <Button variant="ghost" onClick={() => navigate(-1)}>
              <ArrowLeft className="h-4 w-4" /> Retour
            </Button>
          </div>

          <Card className="p-6">
            <h1 className="text-2xl font-bold mb-4">Politique de confidentialité</h1>
            <div className="prose max-w-none text-sm text-muted-foreground">
              <p>Nous respectons votre vie privée. Cette politique explique quelles données nous collectons, comment elles sont utilisées, et les droits que vous avez concernant vos données.</p>
              <h2>1. Données collectées</h2>
              <p>Nous collectons des informations d'inscription, des informations de paiement, et des données d'utilisation anonymisées.</p>
              <h2>2. Utilisation des données</h2>
              <p>Les données servent à fournir le service, améliorer l'expérience utilisateur et prévenir la fraude.</p>
              <h2>3. Stockage et sécurité</h2>
              <p>Les données sont stockées de manière sécurisée et chiffrées lorsque nécessaire.</p>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}

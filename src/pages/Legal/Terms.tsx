import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function Terms() {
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
            <h1 className="text-2xl font-bold mb-4">Conditions d'utilisation</h1>
            <div className="prose max-w-none text-sm text-muted-foreground">
              <p>Bienvenue sur KOM-B. En utilisant nos services, vous acceptez nos conditions d'utilisation. Ce document décrit les règles, responsabilités et les droits des utilisateurs et de la plateforme.</p>
              <h2>1. Utilisation du service</h2>
              <p>Vous devez fournir des informations exactes et respecter les lois applicables.</p>
              <h2>2. Comptes</h2>
              <p>Ne partagez pas vos identifiants et assurez-vous de garder votre mot de passe confidentiel.</p>
              <h2>3. Paiements</h2>
              <p>Les paiements sont soumis aux conditions du prestataire de paiement. KOM-B décline toute responsabilité en cas de fraude opérée en dehors des flux sécurisés.</p>
              <h2>4. Retours et remboursements</h2>
              <p>Les retours sont soumis à la politique décrite sur la plateforme et peuvent nécessiter une preuve.</p>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}

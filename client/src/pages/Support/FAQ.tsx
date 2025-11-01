import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function FAQ() {
  const navigate = useNavigate();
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
            <h1 className="text-2xl font-bold mb-4">Foire aux questions (FAQ)</h1>
            <Accordion type="single" collapsible>
              <AccordionItem value="1">
                <AccordionTrigger>Comment passer une commande ?</AccordionTrigger>
                <AccordionContent>
                  <p>Ajoutez des produits au panier, puis procédez au paiement via la page Paiement.</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="2">
                <AccordionTrigger>Quels modes de paiement sont acceptés ?</AccordionTrigger>
                <AccordionContent>
                  <p>Mobile Money, cartes bancaires et paiement à la livraison (si disponible).</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="3">
                <AccordionTrigger>Comment demander un retour ?</AccordionTrigger>
                <AccordionContent>
                  <p>Rendez-vous dans Mes commandes → Retour & Remboursement, sélectionnez les articles concernés.</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}

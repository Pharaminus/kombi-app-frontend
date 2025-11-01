import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ArrowLeft, RefreshCw, Package, Upload } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

interface OrderItem {
  id: string;
  name: string;
  image: string;
  quantity: number;
  price: number;
}

const mockOrder = {
  orderNumber: "KOM2025-001",
  date: "20 Oct 2025",
  items: [
    {
      id: "1",
      name: "Cageot de tomates",
      image: "https://images.unsplash.com/photo-1546470427-227c6933e884?w=200&h=200&fit=crop",
      quantity: 2,
      price: 2500,
    },
    {
      id: "2",
      name: "Arachide",
      image: "https://images.unsplash.com/photo-1585353225822-e80e94ce3b20?w=200&h=200&fit=crop",
      quantity: 1,
      price: 2700,
    },
  ],
  total: 7700,
};

export default function ReturnsRefunds() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [returnReason, setReturnReason] = useState("");
  const [returnType, setReturnType] = useState<"return" | "refund">("return");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState<string[]>([]);

  const toggleItem = (itemId: string) => {
    setSelectedItems((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const imageUrls = files.map((file) => URL.createObjectURL(file));
    setImages((prev) => [...prev, ...imageUrls]);
  };

  const handleSubmit = () => {
    if (selectedItems.length === 0) {
      toast({
        title: "Erreur",
        description: "Veuillez sélectionner au moins un produit",
        variant: "destructive",
      });
      return;
    }
    if (!returnReason) {
      toast({
        title: "Erreur",
        description: "Veuillez sélectionner une raison",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Demande envoyée !",
      description: "Votre demande de retour/remboursement a été enregistrée",
    });
    navigate("/orders");
  };

  const returnReasons = [
    "Produit défectueux ou endommagé",
    "Produit non conforme à la description",
    "Erreur de commande",
    "Produit périmé",
    "Qualité insuffisante",
    "Autre",
  ];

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
              <h1 className="text-3xl font-bold flex items-center gap-2">
                <RefreshCw className="h-8 w-8 text-orange-500" />
                Retour & Remboursement
              </h1>
              <p className="text-muted-foreground">
                Commande #{mockOrder.orderNumber}
              </p>
            </div>
          </div>

          {/* Order Items */}
          <Card className="p-6 mb-6">
            <h2 className="font-semibold mb-4">
              Sélectionnez les produits à retourner
            </h2>
            <div className="space-y-3">
              {mockOrder.items.map((item) => (
                <div
                  key={item.id}
                  className={`flex gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedItems.includes(item.id)
                      ? "border-primary bg-primary/5"
                      : "hover:border-gray-300"
                  }`}
                  onClick={() => toggleItem(item.id)}
                >
                  <input
                    type="checkbox"
                    checked={selectedItems.includes(item.id)}
                    onChange={() => toggleItem(item.id)}
                    className="mt-1"
                  />
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-medium">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      Quantité: {item.quantity}
                    </p>
                    <p className="font-medium text-primary">
                      {(item.price * item.quantity).toLocaleString()} XFA
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Return Type */}
          <Card className="p-6 mb-6">
            <h2 className="font-semibold mb-4">Type de demande</h2>
            <RadioGroup value={returnType} onValueChange={(value: any) => setReturnType(value)}>
              <div className="flex items-center space-x-2 p-4 border rounded-lg">
                <RadioGroupItem value="return" id="return" />
                <div className="flex-1">
                  <Label htmlFor="return" className="font-medium cursor-pointer">
                    Retour produit
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Je souhaite retourner le produit et être remboursé
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2 p-4 border rounded-lg">
                <RadioGroupItem value="refund" id="refund" />
                <div className="flex-1">
                  <Label htmlFor="refund" className="font-medium cursor-pointer">
                    Remboursement uniquement
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Je garde le produit mais demande un remboursement partiel
                  </p>
                </div>
              </div>
            </RadioGroup>
          </Card>

          {/* Return Reason */}
          <Card className="p-6 mb-6">
            <h2 className="font-semibold mb-4">Raison du retour *</h2>
            <RadioGroup value={returnReason} onValueChange={setReturnReason}>
              <div className="space-y-2">
                {returnReasons.map((reason) => (
                  <div key={reason} className="flex items-center space-x-2">
                    <RadioGroupItem value={reason} id={reason} />
                    <Label htmlFor={reason} className="cursor-pointer">
                      {reason}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </Card>

          {/* Description */}
          <Card className="p-6 mb-6">
            <h2 className="font-semibold mb-4">Description détaillée</h2>
            <Textarea
              placeholder="Décrivez le problème rencontré..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="resize-none"
            />
          </Card>

          {/* Photos */}
          <Card className="p-6 mb-6">
            <h2 className="font-semibold mb-4">Photos (optionnel)</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Ajoutez des photos pour étayer votre demande
            </p>
            <div className="flex flex-wrap gap-3">
              {images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`Evidence ${index + 1}`}
                  className="h-24 w-24 object-cover rounded-lg"
                />
              ))}
              {images.length < 5 && (
                <label className="h-24 w-24 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-orange-500 hover:bg-orange-50 transition-colors">
                  <Upload className="h-6 w-6 text-gray-400" />
                  <span className="text-xs text-gray-500 mt-1">Ajouter</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </label>
              )}
            </div>
          </Card>

          {/* Refund Info */}
          <Card className="p-6 mb-6 bg-blue-50 border-blue-200">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <Package className="h-5 w-5 text-blue-600" />
              Informations importantes
            </h3>
            <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
              <li>Le retour doit être effectué dans les 14 jours suivant la livraison</li>
              <li>Les produits doivent être dans leur état d'origine</li>
              <li>Le remboursement sera effectué dans 5-7 jours ouvrables</li>
              <li>Les frais de retour peuvent être à votre charge selon le cas</li>
            </ul>
          </Card>

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => navigate(-1)}
            >
              Annuler
            </Button>
            <Button className="flex-1" onClick={handleSubmit}>
              Soumettre la demande
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

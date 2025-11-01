import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ArrowLeft, Flag, Upload, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

export default function Signalement() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [reportType, setReportType] = useState("");
  const [targetType, setTargetType] = useState<"product" | "seller">("product");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState<string[]>([]);

  const reportTypes = [
    "Produit contrefait",
    "Produit dangereux",
    "Description trompeuse",
    "Prix anormal",
    "Contenu inapproprié",
    "Vendeur frauduleux",
    "Spam ou publicité",
    "Violation des droits d'auteur",
    "Autre",
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const imageUrls = files.map((file) => URL.createObjectURL(file));
    setImages((prev) => [...prev, ...imageUrls]);
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (!reportType) {
      toast({
        title: "Erreur",
        description: "Veuillez sélectionner un type de signalement",
        variant: "destructive",
      });
      return;
    }
    if (!subject || !description) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs requis",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Signalement envoyé !",
      description: "Votre signalement a été enregistré. Nous l'examinerons dans les plus brefs délais.",
    });
    navigate(-1);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-secondary/30">
        <div className="container px-4 py-6 max-w-3xl">
          <div className="mb-6 flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-2">
                <Flag className="h-8 w-8 text-orange-500" />
                Signaler un problème
              </h1>
              <p className="text-muted-foreground">
                Aidez-nous à maintenir une plateforme sûre et fiable
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Target Type */}
            <Card className="p-6">
              <h2 className="font-semibold mb-4">Que souhaitez-vous signaler ? *</h2>
              <RadioGroup
                value={targetType}
                onValueChange={(value: any) => setTargetType(value)}
              >
                <div className="flex items-center space-x-2 p-4 border rounded-lg">
                  <RadioGroupItem value="product" id="product" />
                  <Label htmlFor="product" className="cursor-pointer flex-1">
                    <div className="font-medium">Un produit</div>
                    <p className="text-sm text-muted-foreground">
                      Signaler un produit problématique
                    </p>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-4 border rounded-lg">
                  <RadioGroupItem value="seller" id="seller" />
                  <Label htmlFor="seller" className="cursor-pointer flex-1">
                    <div className="font-medium">Un vendeur</div>
                    <p className="text-sm text-muted-foreground">
                      Signaler un comportement inapproprié
                    </p>
                  </Label>
                </div>
              </RadioGroup>
            </Card>

            {/* Report Type */}
            <Card className="p-6">
              <h2 className="font-semibold mb-4">Type de problème *</h2>
              <RadioGroup value={reportType} onValueChange={setReportType}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {reportTypes.map((type) => (
                    <div key={type} className="flex items-center space-x-2">
                      <RadioGroupItem value={type} id={type} />
                      <Label htmlFor={type} className="cursor-pointer">
                        {type}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </Card>

            {/* Subject */}
            <Card className="p-6">
              <h2 className="font-semibold mb-4">Sujet *</h2>
              <Input
                placeholder="Résumez le problème en quelques mots"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </Card>

            {/* Description */}
            <Card className="p-6">
              <h2 className="font-semibold mb-4">Description détaillée *</h2>
              <Textarea
                placeholder="Décrivez le problème en détail. Plus vous fournissez d'informations, plus nous pourrons agir rapidement."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={6}
                className="resize-none"
              />
              <p className="text-xs text-muted-foreground mt-2">
                Minimum 20 caractères
              </p>
            </Card>

            {/* Evidence Photos */}
            <Card className="p-6">
              <h2 className="font-semibold mb-4">Preuves (optionnel)</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Ajoutez des captures d'écran ou des photos pour étayer votre signalement
              </p>
              <div className="flex flex-wrap gap-3">
                {images.map((image, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={image}
                      alt={`Evidence ${index + 1}`}
                      className="h-24 w-24 object-cover rounded-lg"
                    />
                    <button
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 h-6 w-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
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
              <p className="text-xs text-muted-foreground mt-2">
                Ajoutez jusqu'à 5 photos
              </p>
            </Card>

            {/* Contact Info */}
            <Card className="p-6">
              <h2 className="font-semibold mb-4">Informations de contact</h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="votre@email.com"
                    defaultValue="pierre.saha@example.com"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Téléphone (optionnel)</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+237 6XX XXX XXX"
                  />
                </div>
              </div>
            </Card>

            {/* Info Notice */}
            <Card className="p-6 bg-amber-50 border-amber-200">
              <div className="flex gap-3">
                <Flag className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-amber-800">
                  <p className="font-semibold mb-2">Informations importantes</p>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>Vos informations resteront confidentielles</li>
                    <li>Nous vous contacterons si nous avons besoin de plus d'informations</li>
                    <li>Les faux signalements peuvent entraîner des sanctions</li>
                    <li>Le traitement peut prendre 2-5 jours ouvrables</li>
                  </ul>
                </div>
              </div>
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
                Envoyer le signalement
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

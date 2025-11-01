import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronLeft, Home, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Footer } from "@/components/layout/Footer";
import { config } from "@/lib/config";
import { useToast } from "@/hooks/use-toast";

export default function Verify() {
  const [code, setCode] = useState("");
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length === 4) {
      toast({
        title: "Vérification réussie",
        description: "Votre compte a été vérifié avec succès",
      });
      navigate("/home");
    } else {
      toast({
        title: "Code invalide",
        description: "Veuillez saisir un code à 4 chiffres",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b bg-background">
        <div className="container flex h-16 items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <ShoppingCart className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-primary">{config.app.name}</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="ghost" size="icon">
                <Home className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-2 text-primary">
              <Link to="/login" className="font-medium">Login</Link>
              <span>|</span>
              <Link to="/register" className="font-medium">Register</Link>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 bg-background">
        <div className="container px-4 py-12 flex items-center justify-center min-h-[calc(100vh-400px)]">
          <div className="w-full max-w-md space-y-8">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate(-1)}
              className="mb-4"
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Retour
            </Button>

            <div className="text-center space-y-4">
              <h1 className="text-2xl font-bold">
                Saisissez le votre code de confirmation
              </h1>
            </div>

            <form onSubmit={handleVerify} className="space-y-8">
              <div className="flex justify-center">
                <InputOTP
                  maxLength={4}
                  value={code}
                  onChange={setCode}
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} className="w-16 h-16 text-2xl" />
                    <InputOTPSlot index={1} className="w-16 h-16 text-2xl" />
                    <InputOTPSlot index={2} className="w-16 h-16 text-2xl" />
                    <InputOTPSlot index={3} className="w-16 h-16 text-2xl" />
                  </InputOTPGroup>
                </InputOTP>
              </div>

              <Button type="submit" className="w-full" size="lg">
                Vérifier
              </Button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

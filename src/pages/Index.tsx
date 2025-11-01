import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { config } from "@/lib/config";
import logo from "@/assets/logo.png";

export default function Index() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-primary/10 via-background to-orange-500/10">
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md text-center space-y-8 animate-fade-in">
          <div className="space-y-6">
            <div className="flex items-center justify-center animate-scale-in">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full"></div>
                <img 
                  src={logo} 
                  alt={config.app.name} 
                  className="relative h-32 w-32 drop-shadow-2xl"
                />
              </div>
            </div>
            <h1 className="text-5xl font-bold text-primary">{config.app.name}</h1>
            <p className="text-xl text-muted-foreground px-4 leading-relaxed">
              {config.app.description}
            </p>
          </div>

          <div className="space-y-4 pt-8">
            <Link to="/login" className="block">
              <Button size="lg" className="w-full text-lg h-14 shadow-lg hover:shadow-xl transition-all">
                Se Connecter
              </Button>
            </Link>
            <Link to="/register" className="block">
              <Button size="lg" variant="outline" className="w-full text-lg h-14 border-primary/30 hover:bg-primary/5">
                Créer un compte
              </Button>
            </Link>
          </div>

          <div className="pt-8">
            <p className="text-sm text-muted-foreground">
              En continuant, vous acceptez les{" "}
              <Link to="/terms" className="text-primary hover:underline font-medium">
                Conditions d'utilisation
              </Link>{" "}
              et la{" "}
              <Link to="/privacy" className="text-primary hover:underline font-medium">
                Politique de confidentialité
              </Link>
            </p>
          </div>
        </div>
      </div>

      <footer className="py-6 text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} {config.app.name}. Tous droits réservés.</p>
      </footer>
    </div>
  );
}

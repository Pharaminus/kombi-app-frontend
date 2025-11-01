import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div 
      className="flex min-h-screen items-center justify-center relative"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1464454709131-ffd692591ee5?w=1200&h=800&fit=crop')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="text-center relative z-10">
        <h1 className="mb-4 text-9xl font-bold text-white stroke-primary" style={{ WebkitTextStroke: "3px #FF6B00" }}>
          404
        </h1>
        <p className="mb-2 text-2xl font-bold text-white">Oups ! Cette page s'est fanée...</p>
        <p className="mb-8 text-xl text-white">Retournez vite vers nos produits frais !</p>
        <a 
          href="/" 
          className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
        >
          Retour à l'accueil
        </a>
      </div>
    </div>
  );
};

export default NotFound;

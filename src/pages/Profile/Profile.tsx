import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LogOut, Edit2, Heart, Clock, Truck, Headphones, MessageSquare, RefreshCcw, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

interface UserProfile {
  name: string;
  phone: string;
  avatar: string | null;
  ordersCount: number;
}

export default function ProfilePage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Remplacer par votre appel API
    // const fetchUserProfile = async () => {
    //   const response = await fetch('/api/user/profile');
    //   const data = await response.json();
    //   setUser(data);
    // };

    // Données de test
    setUser({
      name: "Pierre Saha",
      phone: "657 065 606",
      avatar: "https://randomuser.me/api/portraits/men/44.jpg", // image de profil
      ordersCount: 3
    });
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      {/* Hero Banner Orange */}
      <div className="bg-orange-500 h-32"></div>

      {/* Main Content */}
      <main className="flex-1 -mt-16">
        <div className="max-w-7xl mx-auto px-4 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Sidebar */}
            <aside className="lg:col-span-3">
              <div className="bg-white rounded-xl shadow-lg p-6">
                {/* Quick Actions */}
                <div className="mb-6">
                  <Link to="/wishlist">
                    <button className="flex items-center gap-3 text-gray-700 hover:text-orange-500 w-full py-2">
                      <Heart className="h-5 w-5" />
                      <span className="font-medium">Liste de souhaits</span>
                    </button>
                  </Link>
                  <Link to="/recently-viewed">
                    <button className="flex items-center gap-3 text-gray-700 hover:text-orange-500 w-full py-2">
                      <Clock className="h-5 w-5" />
                      <span className="font-medium">Consulter récemment</span>
                    </button>
                  </Link>
                </div>

                {/* Parametres */}
                <div className="border-t pt-6">
                  <h3 className="text-sm font-bold text-gray-900 mb-4">Parametres</h3>
                  <ul className="space-y-3 text-sm">
                    <li><button className="text-gray-700 hover:text-orange-500">Langues</button></li>
                    <li><button className="text-gray-700 hover:text-orange-500">Réinitialiser Mot De Passe</button></li>
                    <li><button className="text-gray-700 hover:text-orange-500">Guide Utilisateur</button></li>
                    <li><button className="text-gray-700 hover:text-orange-500">Politique De Retour</button></li>
                    <li><button className="text-gray-700 hover:text-orange-500">FAQ</button></li>
                    <li><button className="text-gray-700 hover:text-orange-500">A Propos De KOM-B</button></li>
                    <li><button className="text-gray-700 hover:text-orange-500">Devenir Vendeur</button></li>
                    <li><button className="text-gray-700 hover:text-orange-500">Devenir Livreur</button></li>
                    <li><button className="text-gray-700 hover:text-orange-500">Suprimer Mon Compte</button></li>
                  </ul>
                  <button className="mt-6 flex items-center gap-2 text-red-500 font-semibold hover:text-red-600">
                    <LogOut className="h-5 w-5" />
                    Deconnexion
                  </button>
                </div>
              </div>
            </aside>

            {/* Profile Content */}
            <div className="lg:col-span-9 space-y-6">
              {/* Profile Card */}
              <div className="bg-white rounded-xl shadow-lg p-8">
                <div className="flex items-center gap-6">
                  <div className="relative">
                    {user?.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="h-28 w-28 rounded-full object-cover border-4 border-orange-200"
                      />
                    ) : (
                      <div className="h-28 w-28 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center border-4 border-orange-200">
                        <span className="text-4xl font-bold text-white">
                          {user?.name.charAt(0)}
                        </span>
                      </div>
                    )}
                    <button className="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-lg border-2 border-gray-100 hover:bg-gray-50">
                      <Edit2 className="h-4 w-4 text-orange-500" />
                    </button>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h1 className="text-2xl font-bold text-gray-900">{user?.name}</h1>
                      <button
                        onClick={() => setEditing(!editing)}
                        className="p-1.5 rounded-lg hover:bg-orange-50 transition-colors"
                        title="Modifier"
                      >
                        <Edit2 className="h-4 w-4 text-orange-500" />
                      </button>
                    </div>
                    <p className="text-gray-600 mt-2 text-lg">{user?.phone}</p>
                  </div>
                </div>
              </div>

              {/* Actions Grid */}
              <div className="bg-white rounded-xl shadow-lg p-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <button className="relative flex flex-col items-center p-6 rounded-xl hover:bg-orange-50 transition-colors group">
                    <div className="relative">
                      <Truck className="h-12 w-12 text-orange-500 mb-3" />
                      {user && user.ordersCount > 0 && (
                        <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs w-6 h-6 flex items-center justify-center rounded-full font-bold">
                          {user.ordersCount}
                        </span>
                      )}
                    </div>
                    <span className="font-semibold text-gray-900 text-center">Commandes</span>
                  </button>

                  <button className="flex flex-col items-center p-6 rounded-xl hover:bg-orange-50 transition-colors group">
                    <Headphones className="h-12 w-12 text-orange-500 mb-3" />
                    <span className="font-semibold text-gray-900 text-center">Service Client</span>
                  </button>

                  <button className="flex flex-col items-center p-6 rounded-xl hover:bg-orange-50 transition-colors group">
                    <MessageSquare className="h-12 w-12 text-orange-500 mb-3" />
                    <span className="font-semibold text-gray-900 text-center">En Attente De Commentaire</span>
                  </button>

                  <button className="flex flex-col items-center p-6 rounded-xl hover:bg-orange-50 transition-colors group">
                    <RefreshCcw className="h-12 w-12 text-orange-500 mb-3" />
                    <span className="font-semibold text-gray-900 text-center">Retour &amp; Remboursement</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer - Orange Section */}
      <div className="bg-orange-500 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-lg font-semibold mb-4">
            TÉLÉCHARGEZ L'APPLICATION KOM-B ET<br />
            ACCÉDEZ AUX OFFRES EXCLUSIVES SUR L'APPLICATION
          </p>
          <div className="flex justify-center gap-4">
            <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-12" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-12" />
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-8 flex justify-center gap-6">
          <a href="#" className="bg-white/20 hover:bg-white/30 rounded-full p-3 transition-colors">
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>
          <a href="#" className="bg-white/20 hover:bg-white/30 rounded-full p-3 transition-colors">
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
            </svg>
          </a>
          <a href="#" className="bg-white/20 hover:bg-white/30 rounded-full p-3 transition-colors">
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Footer - Dark Section */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold mb-4">Contacter nous</h3>
              <p className="text-sm text-gray-400 mb-2">email : kom_b@gmail.com</p>
              <p className="text-sm text-gray-400 mb-2">Telephone : 677 777 777</p>
              <p className="text-sm text-gray-400">Address : Yaoundé ...</p>
            </div>
            <div>
              <h3 className="font-bold mb-4">A propos de KOM-B</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Comment ça marche</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Tutoriel vidéo</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <ShoppingCart className="h-5 w-5" />
              <span className="font-bold">KOM-B</span>
            </div>
            <p className="text-sm text-gray-400">© All right reserved 2025</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
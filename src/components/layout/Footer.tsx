import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import { config } from "@/lib/config";
import logo from "@/assets/logo.png";

export const Footer = () => {
  return (
    <footer className="bg-[#2a2a2a] text-white mt-12">
      {/* Orange Banner */}
      <div className="bg-gradient-to-r from-primary to-orange-500 py-6">
        <div className="container px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-center md:text-left text-primary-foreground font-medium">
              TÉLÉCHARGEZ L'APPLICATION KOM-B ET<br />
              ACCÉDEZ AUX OFFRES EXCLUSIVES SUR L'APPLICATION
            </p>
            <div className="flex gap-3">
              <a href={config.appStores.googlePlay} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-10" />
              </a>
              <a href={config.appStores.appStore} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-10" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Social Media */}
          <div>
            <div className="flex gap-3 mb-6">
              <a href={config.social.facebook} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href={config.social.twitter} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href={config.social.instagram} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href={config.social.youtube} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-primary transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contacter nous</h3>
            <div className="space-y-2 text-sm text-gray-300">
              <p>email : {config.contact.email}</p>
              <p>Telephone : {config.contact.phone}</p>
              <p>Address : {config.contact.address}</p>
            </div>
          </div>

          {/* About */}
          <div>
            <h3 className="text-lg font-semibold mb-4">A propos de KOM-B</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/privacy" className="hover:text-primary transition-colors">Privacy</Link></li>
              <li><Link to="/how-it-works" className="hover:text-primary transition-colors">Comment ça marche</Link></li>
              <li><Link to="/tutorial" className="hover:text-primary transition-colors">Tutoriel vidéo</Link></li>
              <li><Link to="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-6">
        <div className="container px-4 flex flex-col md:flex-row items-center justify-center gap-4">
          <div className="flex items-center gap-2">
            <img src={logo} alt={config.app.name} className="h-8 w-8" />
            <span className="font-semibold text-lg">{config.app.name}</span>
          </div>
          <span className="text-sm text-gray-400">© All right reserved 2025</span>
        </div>
      </div>
    </footer>
  );
};

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/layout/Layout";

// Pages
import AccueilModerne from "./pages/AccueilModerne";
import Index from "./pages/Index";
import Home from "./pages/Home/Home";
import HomeKOMB from "./pages/HomeKOMB";
import Login from "./pages/Login_Register/Login";
import Register from "./pages/Login_Register/Register";
import Verify from "./pages/Verify/Verify";
import Products from "./pages/Products/Products";
import ProductDetail from "./pages/Products/ProductDetail";
import NotFound from "./pages/404_NotFound/NotFound";
import Profile from "./pages/Profile/index";
import EditProfile from "./pages/Profile/EditProfile";
import ResetPassword from "./pages/Profile/ResetPassword";
import Cart from "./pages/Cart/Cart";
import Wishlist from "./pages/Wishlist/Wishlist";
import Orders from "./pages/Orders/Orders";
import OrderDetail from "./pages/Orders/OrderDetail";
import OrderTracking from "./pages/Orders/OrderTracking";
import OrderReview from "./pages/Orders/OrderReview";
import Payment from "./pages/Payment/Payment";
import SellerProfile from "./pages/Seller/SellerProfile";
import RecentlyViewed from "./pages/RecentlyViewed/RecentlyViewed";
import ReturnsRefunds from "./pages/Returns/ReturnsRefunds";
import Signalement from "./pages/Signalement/Signalement";
import FAQ from "./pages/FAQ";
import ServiceClient from "./pages/ServiceClient";
import DevenirVendeur from "./pages/DevenirVendeur";
import DevenirLivreur from "./pages/DevenirLivreur";
import Categories from "./pages/Categories";
import VendorDashboard from "./pages/VendorDashboard";
import DeliveryDashboard from "./pages/DeliveryDashboard";
import AdminDashboard from "./pages/AdminDashboard";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Infinity,
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public routes without layout */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify" element={<Verify />} />
          
          {/* Routes with layout */}
          <Route path="/" element={<Layout><HomeKOMB /></Layout>} />
          <Route path="/home" element={<Layout><HomeKOMB /></Layout>} />
          <Route path="/accueil-moderne" element={<Layout><AccueilModerne /></Layout>} />
          <Route path="/products" element={<Layout><Products /></Layout>} />
          <Route path="/products/:productId" element={<Layout><ProductDetail /></Layout>} />
          <Route path="/profile" element={<Layout><Profile /></Layout>} />
          <Route path="/profile/edit" element={<Layout><EditProfile /></Layout>} />
          <Route path="/profile/reset-password" element={<Layout><ResetPassword /></Layout>} />
          <Route path="/cart" element={<Layout><Cart /></Layout>} />
          <Route path="/wishlist" element={<Layout><Wishlist /></Layout>} />
          <Route path="/orders" element={<Layout><Orders /></Layout>} />
          <Route path="/orders/:orderId" element={<Layout><OrderDetail /></Layout>} />
          <Route path="/orders/:orderId/tracking" element={<Layout><OrderTracking /></Layout>} />
          <Route path="/orders/:orderId/review" element={<Layout><OrderReview /></Layout>} />
          <Route path="/payment" element={<Layout><Payment /></Layout>} />
          <Route path="/seller/:sellerName" element={<Layout><SellerProfile /></Layout>} />
          <Route path="/recently-viewed" element={<Layout><RecentlyViewed /></Layout>} />
          <Route path="/returns" element={<Layout><ReturnsRefunds /></Layout>} />
          <Route path="/signalement" element={<Layout><Signalement /></Layout>} />
          <Route path="/categories" element={<Layout><Categories /></Layout>} />
          <Route path="/faq" element={<Layout><FAQ /></Layout>} />
          <Route path="/service-client" element={<Layout><ServiceClient /></Layout>} />
          <Route path="/aide" element={<Layout><ServiceClient /></Layout>} />
          <Route path="/devenir-vendeur" element={<Layout><DevenirVendeur /></Layout>} />
          <Route path="/devenir-livreur" element={<Layout><DevenirLivreur /></Layout>} />
          
          {/* Role-based dashboards */}
          <Route path="/vendor/dashboard" element={<Layout><VendorDashboard /></Layout>} />
          <Route path="/delivery/dashboard" element={<Layout><DeliveryDashboard /></Layout>} />
          <Route path="/admin/dashboard" element={<Layout><AdminDashboard /></Layout>} />
          
          <Route path="*" element={<Layout><NotFound /></Layout>} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

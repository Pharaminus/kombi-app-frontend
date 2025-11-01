import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Home from "./pages/Home/Home";
import Login from "./pages/Login_Register/Login";
import Register from "./pages/Login_Register/Register";
import Verify from "./pages/Verify/Verify";
import Products from "./pages/Products/Products";
import ProductDetail from "./pages/Products/ProductDetail";
import NotFound from "./pages/404_NotFound/NotFound";
import Profile from "./pages/Profile/Profile";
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
          <Route path="/" element={<Index />} />
          <Route path="/home" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:productId" element={<ProductDetail />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/orders/:orderId" element={<OrderDetail />} />
          <Route path="/orders/:orderId/tracking" element={<OrderTracking />} />
          <Route path="/orders/:orderId/review" element={<OrderReview />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/seller/:sellerName" element={<SellerProfile />} />
          <Route path="/recently-viewed" element={<RecentlyViewed />} />
          <Route path="/returns" element={<ReturnsRefunds />} />
          <Route path="/signalement" element={<Signalement />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

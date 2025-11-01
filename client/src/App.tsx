import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@lib/queryClient";
import { Route, Switch } from "wouter";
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

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <Switch>
        <Route path="/" component={Index} />
        <Route path="/home" component={Home} />
        <Route path="/login" component={Login} />
        <Route path="/register" component={Register} />
        <Route path="/verify" component={Verify} />
        <Route path="/products" component={Products} />
        <Route path="/products/:productId" component={ProductDetail} />
        <Route path="/profile" component={Profile} />
        <Route path="/cart" component={Cart} />
        <Route path="/wishlist" component={Wishlist} />
        <Route path="/orders" component={Orders} />
        <Route path="/orders/:orderId" component={OrderDetail} />
        <Route path="/orders/:orderId/tracking" component={OrderTracking} />
        <Route path="/orders/:orderId/review" component={OrderReview} />
        <Route path="/payment" component={Payment} />
        <Route path="/seller/:sellerName" component={SellerProfile} />
        <Route path="/recently-viewed" component={RecentlyViewed} />
        <Route path="/returns" component={ReturnsRefunds} />
        <Route path="/signalement" component={Signalement} />
        <Route component={NotFound} />
      </Switch>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

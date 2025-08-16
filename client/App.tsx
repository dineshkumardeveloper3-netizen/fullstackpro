import "./suppressWarnings"; // Must be first to suppress warnings early
import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { AppProvider } from "@/contexts/AppContext";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Purchase from "./pages/Purchase";
import OrderConfirmation from "./pages/OrderConfirmation";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";
import Women from "./pages/Women";
import Men from "./pages/Men";
import Accessories from "./pages/Accessories";
import HomeDecor from "./pages/HomeDecor";
import Sale from "./pages/Sale";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <AppProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Layout>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/products" element={<Products />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/purchase/:id" element={<Purchase />} />
                <Route path="/order-confirmation/:orderId" element={<OrderConfirmation />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/women" element={<Women />} />
                <Route path="/women/*" element={<Women />} />
                <Route path="/men" element={<Men />} />
                <Route path="/men/*" element={<Men />} />
                <Route path="/accessories" element={<Accessories />} />
                <Route path="/accessories/*" element={<Accessories />} />
                <Route path="/home-decor" element={<HomeDecor />} />
                <Route path="/sale" element={<Sale />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Layout>
          </BrowserRouter>
        </AppProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

// Ensure root is only created once
const container = document.getElementById("root")!;
interface WindowWithRoot extends Window {
  __reactRoot?: ReturnType<typeof createRoot>;
}
const windowWithRoot = window as WindowWithRoot;

let root = windowWithRoot.__reactRoot;
if (!root) {
  root = createRoot(container);
  windowWithRoot.__reactRoot = root;
}
root.render(<App />);

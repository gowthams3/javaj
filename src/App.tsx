import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { lazy, Suspense } from "react";
import Index from "./pages/Index";
import PrivacyPolicy from "./pages/PrivacyPolicy";

const Products = lazy(() => import("./pages/Products"));
const Maxvolt = lazy(() => import("./pages/Maxvolt"));
const TooPulp = lazy(() => import("./pages/TooPulp"));
const JS = lazy(() => import("./pages/JS"));
const About = lazy(() => import("./pages/About"));
const Distributor = lazy(() => import("./pages/Distributor"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const Loading = () => (
  <div className="min-h-screen bg-background flex items-center justify-center">
    <div className="text-2xl font-heading text-gradient-red animate-pulse">JAVAJ</div>
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/products" element={<Products />} />
            <Route path="/maxvolt" element={<Maxvolt />} />
            <Route path="/toopulp" element={<TooPulp />} />
            <Route path="/js" element={<JS />} />
            <Route path="/about" element={<About />} />
            <Route path="/distributor" element={<Distributor />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

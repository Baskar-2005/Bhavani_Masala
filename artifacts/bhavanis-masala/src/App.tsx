import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";

import { CartProvider } from "@/contexts/CartContext";

import { LoadingScreen } from "@/components/LoadingScreen";
import { CartDrawer } from "@/components/CartDrawer";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FallingElements } from "@/components/FallingElements";

import { HeroSection } from "@/components/sections/HeroSection";
import { ProductSection } from "@/components/sections/ProductsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { RecipesSection } from "@/components/sections/RecipesSection";
import { QualityAssuranceSection } from "@/components/sections/QualityAssuranceSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ExportAndDealerSection } from "@/components/sections/ExportAndDealerSection";

import ProductsPage from "@/pages/products";

const queryClient = new QueryClient();

function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [heroReady, setHeroReady] = useState(false);

  function handleLoadComplete() {
    // Remove the loader — AnimatePresence will play exit animations before unmounting.
    // Start hero animations slightly after so content appears as the panels sweep away.
    setIsLoading(false);
    setTimeout(() => setHeroReady(true), 150);
  }

  return (
    <div className="min-h-screen bg-background w-full overflow-x-hidden font-sans">
      {/* AnimatePresence lets LoadingScreen run its exit animation fully before unmounting */}
      <AnimatePresence>
        {isLoading && <LoadingScreen key="loader" onComplete={handleLoadComplete} />}
      </AnimatePresence>

      <FallingElements />
      <Navbar />
      <CartDrawer />

      <main>
        <HeroSection heroReady={heroReady} />
        <FeaturesSection />
        <ProductSection />
        <ExperienceSection />
        <TimelineSection />
        <RecipesSection />
        <QualityAssuranceSection />
        <GallerySection />
        <ReviewsSection />
        <ExportAndDealerSection />
      </main>

      <Footer />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/products" component={ProductsPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </CartProvider>
    </QueryClientProvider>
  );
}

export default App;

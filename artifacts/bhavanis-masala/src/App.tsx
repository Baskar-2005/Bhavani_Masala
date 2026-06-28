import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { useState } from "react";

// Context
import { CartProvider } from "@/contexts/CartContext";

// Components
import { LoadingScreen } from "@/components/LoadingScreen";
import { CartDrawer } from "@/components/CartDrawer";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AmbientParticles } from "@/components/AmbientParticles";

// Sections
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

const queryClient = new QueryClient();

function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="min-h-screen bg-background w-full overflow-x-hidden font-sans">
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      
      <AmbientParticles />
      <Navbar />
      <CartDrawer />
      
      <main>
        <HeroSection />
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

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Star, ShieldCheck, Home, Globe } from "lucide-react";

interface HeroSectionProps {
  heroReady: boolean;
}

export function HeroSection({ heroReady }: HeroSectionProps) {
  const headline = "Every Pinch Tells a Story.".split(" ");

  const badges = [
    { icon: <Star className="text-[#EFBF3A] fill-[#EFBF3A]" size={15} />, text: "4.9 Google Rating" },
    { icon: <ShieldCheck className="text-[#5D8A4F]" size={15} />, text: "100% Authentic" },
    { icon: <Home className="text-white/80" size={15} />, text: "Homemade Taste" },
    { icon: <Globe className="text-[#C73E2D]" size={15} />, text: "Export Quality" },
  ];

  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-bg.png"
          alt="Traditional Indian Kitchen at Sunrise"
          className="w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-background/80" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-start justify-center pt-28">
        <div className="max-w-3xl">
          {/* Headline — word by word */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-[1.08] tracking-tight flex flex-wrap gap-x-4">
            {headline.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 60, filter: "blur(12px)" }}
                animate={heroReady ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                transition={{ duration: 0.9, delay: i * 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={heroReady ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.85, ease: "easeOut" }}
            className="text-lg md:text-xl text-white/85 mb-10 max-w-xl leading-relaxed font-light"
          >
            Bringing the authentic taste of home to every kitchen with carefully
            selected spices, traditional recipes, and uncompromising quality.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={heroReady ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 1.1, ease: "easeOut" }}
            className="flex flex-wrap items-center gap-3 mb-14"
          >
            <a href="#products">
              <Button
                size="lg"
                data-testid="button-explore-products"
                className="bg-[#C73E2D] hover:bg-[#C73E2D]/90 text-white rounded-full px-8 py-6 text-base font-semibold shadow-[0_4px_30px_rgba(199,62,45,0.55)] hover:shadow-[0_4px_40px_rgba(199,62,45,0.7)] hover:scale-105 transition-all duration-300"
              >
                Explore Products
              </Button>
            </a>
            <Button
              size="lg"
              data-testid="button-taste-tradition"
              className="bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white rounded-full px-8 py-6 text-base font-semibold hover:scale-105 transition-all duration-300"
            >
              Taste the Tradition
            </Button>
            <Button
              size="lg"
              data-testid="button-become-distributor"
              className="bg-transparent border border-white/40 text-white hover:bg-white/10 rounded-full px-8 py-6 text-base font-semibold hover:scale-105 transition-all duration-300"
            >
              Become a Distributor
            </Button>
          </motion.div>

          {/* Floating Badges */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={heroReady ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.35 }}
            className="flex flex-wrap gap-3"
          >
            {badges.map((badge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.85, y: 20 }}
                animate={heroReady ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 1.35 + index * 0.1, ease: "easeOut" }}
                data-testid={`badge-hero-${index}`}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-white"
                style={{
                  background: "rgba(255,255,255,0.12)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255,255,255,0.22)",
                  boxShadow: "0 2px 16px rgba(0,0,0,0.18)",
                }}
              >
                {badge.icon}
                {badge.text}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={heroReady ? { opacity: 1 } : {}}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-white/40 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          className="w-0.5 h-8 bg-gradient-to-b from-white/40 to-transparent rounded-full"
        />
      </motion.div>
    </section>
  );
}

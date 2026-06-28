import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Star, ShieldCheck, Home, Globe } from "lucide-react";

export function HeroSection() {
  const headline = "Every Pinch Tells a Story.".split(" ");

  const badges = [
    { icon: <Star className="text-secondary fill-secondary" size={16} />, text: "4.9 Google Rating" },
    { icon: <ShieldCheck className="text-accent" size={16} />, text: "100% Authentic" },
    { icon: <Home className="text-muted-foreground" size={16} />, text: "Homemade Taste" },
    { icon: <Globe className="text-primary" size={16} />, text: "Export Quality" },
  ];

  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-bg.png"
          alt="Traditional Indian Kitchen at Sunrise"
          className="w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/90" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-start justify-center">
        <div className="max-w-3xl">
          {/* Animated Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-[1.1] tracking-tight flex flex-wrap gap-x-4">
            {headline.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.8, delay: i * 0.15 + 0.5, ease: "easeOut" }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl leading-relaxed font-light"
          >
            Bringing the authentic taste of home to every kitchen with carefully selected spices, traditional recipes, and uncompromising quality.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.8 }}
            className="flex flex-wrap items-center gap-4 mb-16"
          >
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg shadow-[0_0_20px_rgba(199,62,45,0.5)] transition-all hover:scale-105">
              Explore Products
            </Button>
            <Button size="lg" variant="secondary" className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white rounded-full px-8 py-6 text-lg transition-all hover:scale-105">
              Taste the Tradition
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-white/50 text-white hover:bg-white hover:text-black rounded-full px-8 py-6 text-lg transition-all hover:scale-105">
              Become a Distributor
            </Button>
          </motion.div>

          {/* Floating Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2.2 }}
            className="flex flex-wrap gap-3"
          >
            {badges.map((badge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 2.2 + index * 0.1 }}
                className="glass-panel px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium text-white shadow-lg"
                style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)' }}
              >
                {badge.icon}
                {badge.text}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

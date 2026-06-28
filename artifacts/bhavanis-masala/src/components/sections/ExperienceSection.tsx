import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Utensils, HeartPulse } from "lucide-react";

const spices = [
  {
    id: "turmeric",
    name: "Turmeric",
    color: "#EFBF3A",
    origin: "Erode, Tamil Nadu",
    aroma: "Earthy, slightly bitter, warm.",
    flavor: "Mildly pungent, peppery, mustard-like.",
    dishes: "Curries, Dals, Golden Milk.",
    health: "Powerful anti-inflammatory, antioxidant rich (Curcumin)."
  },
  {
    id: "chili",
    name: "Red Chili",
    color: "#C73E2D",
    origin: "Guntur, Tamil Nadu",
    aroma: "Sharp, pungent, tickles the nose.",
    flavor: "Fierce heat with a subtle smoky undertone.",
    dishes: "Sambar, Chicken Chettinad, Pickles.",
    health: "Boosts metabolism, high in Vitamin C."
  },
  {
    id: "coriander",
    name: "Coriander",
    color: "#5D8A4F",
    origin: "Rajasthan & Gujarat",
    aroma: "Citrusy, sweet, floral.",
    flavor: "Warm, nutty, slightly lemony.",
    dishes: "Garam Masala base, Rasam, Chutneys.",
    health: "Aids digestion, lowers blood sugar."
  },
  {
    id: "cardamom",
    name: "Cardamom",
    color: "#8A5A44",
    origin: "Kerala (Western Ghats)",
    aroma: "Intensely sweet, resinous, eucalyptus.",
    flavor: "Complex, sweet, minty, spicy.",
    dishes: "Biryani, Payasam, Masala Chai.",
    health: "Digestive aid, breath freshener."
  }
];

export function ExperienceSection() {
  const [activeSpice, setActiveSpice] = useState(spices[0]);

  return (
    <section className="py-24 relative transition-colors duration-700" style={{ backgroundColor: `${activeSpice.color}15` }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Discover Your Spice</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Click to explore the origins, profiles, and secrets behind our core ingredients.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {spices.map((spice) => (
            <button
              key={spice.id}
              onClick={() => setActiveSpice(spice)}
              className={`px-6 py-3 rounded-full text-lg font-semibold transition-all duration-300 shadow-sm ${
                activeSpice.id === spice.id
                  ? "text-white scale-110 shadow-lg"
                  : "bg-background text-foreground hover:bg-background/80"
              }`}
              style={{
                backgroundColor: activeSpice.id === spice.id ? spice.color : undefined
              }}
            >
              {spice.name}
            </button>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSpice.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="glass-panel p-8 md:p-12 rounded-3xl shadow-xl border-l-4"
              style={{ borderLeftColor: activeSpice.color }}
            >
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-4xl font-bold mb-6" style={{ color: activeSpice.color }}>
                    {activeSpice.name}
                  </h3>
                  
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="mt-1 p-2 rounded-full bg-background shadow-sm" style={{ color: activeSpice.color }}>
                        <MapPin size={20} />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Origin</h4>
                        <p className="text-lg text-foreground font-medium">{activeSpice.origin}</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="mt-1 p-2 rounded-full bg-background shadow-sm" style={{ color: activeSpice.color }}>
                        <Utensils size={20} />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Best For</h4>
                        <p className="text-lg text-foreground font-medium">{activeSpice.dishes}</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="mt-1 p-2 rounded-full bg-background shadow-sm" style={{ color: activeSpice.color }}>
                        <HeartPulse size={20} />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Health Benefits</h4>
                        <p className="text-lg text-foreground font-medium">{activeSpice.health}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-center gap-8 bg-background/40 p-6 rounded-2xl">
                  <div>
                    <h4 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-2">Aroma Profile</h4>
                    <p className="text-xl text-foreground font-serif italic">"{activeSpice.aroma}"</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-2">Flavor Profile</h4>
                    <p className="text-xl text-foreground font-serif italic">"{activeSpice.flavor}"</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

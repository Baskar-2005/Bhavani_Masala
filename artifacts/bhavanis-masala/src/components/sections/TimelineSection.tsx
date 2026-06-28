import { motion } from "framer-motion";
import { Sprout, Scissors, TestTube, PackageCheck, Truck, UtensilsCrossed } from "lucide-react";

const steps = [
  { icon: Sprout, title: "Farm Sourcing", desc: "Hand-picked directly from trusted generational farmers." },
  { icon: Scissors, title: "Sun Drying & Cleaning", desc: "Natural drying to lock in essential oils and rigorous cleaning." },
  { icon: UtensilsCrossed, title: "Cold Stone Grinding", desc: "Traditional low-heat milling preserves aroma and color." },
  { icon: TestTube, title: "Lab Testing", desc: "Export-grade quality checks for purity and safety." },
  { icon: PackageCheck, title: "Aroma-Lock Packing", desc: "Hygienic multi-layer packaging seals the freshness." },
  { icon: Truck, title: "Your Kitchen", desc: "Delivered fresh to homes across 15+ countries." }
];

export function TimelineSection() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl overflow-hidden shadow-2xl relative h-[600px]"
          >
            <img 
              src="/spice-farm.png" 
              alt="Indian Spice Farm" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent p-12 flex flex-col justify-end">
              <h2 className="text-4xl font-bold text-white mb-4">From Soil to Soul</h2>
              <p className="text-white/90 text-lg">We control every step of the journey to ensure what reaches your plate is nothing short of perfection.</p>
            </div>
          </motion.div>

          <div className="relative">
            {/* Connecting line */}
            <div className="absolute left-8 top-8 bottom-8 w-1 bg-secondary/20 rounded-full hidden md:block" />

            <div className="space-y-8 relative">
              {steps.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20, x: 20 }}
                    whileInView={{ opacity: 1, y: 0, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: idx * 0.15 }}
                    className="flex gap-6 items-start relative z-10"
                  >
                    <div className="flex-shrink-0 w-16 h-16 rounded-full bg-background border-4 border-card shadow-lg flex items-center justify-center text-secondary relative">
                      <Icon size={28} />
                      <div className="absolute inset-0 rounded-full border-2 border-secondary scale-110 opacity-50" />
                    </div>
                    <div className="pt-3">
                      <h3 className="text-2xl font-bold text-foreground mb-2">{step.title}</h3>
                      <p className="text-muted-foreground text-lg">{step.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

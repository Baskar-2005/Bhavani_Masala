import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, HeartHandshake, LeafyGreen, Factory, Globe2 } from "lucide-react";

const features = [
  { icon: LeafyGreen, title: "Authentic Ingredients", desc: "No fillers, no shortcuts. Just 100% pure spices." },
  { icon: Factory, title: "Modern Hygiene", desc: "Processed in fully automated, untouched facilities." },
  { icon: Globe2, title: "Export Certified", desc: "Meeting the strictest international food safety standards." },
  { icon: HeartHandshake, title: "Women-Led", desc: "Empowering rural women through employment and leadership." },
  { icon: ShieldCheck, title: "No Artificial Colors", desc: "The vibrant reds and yellows come strictly from nature." },
  { icon: CheckCircle2, title: "Consistent Taste", desc: "Standardized recipes ensure every batch tastes like home." },
];

export function FeaturesSection() {
  return (
    <section className="py-24 bg-card relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] opacity-40 mix-blend-overlay"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Why Choose Bhavani's?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We don't just sell spices. We preserve heritage.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-panel p-8 rounded-3xl hover:bg-background/80 transition-colors border border-border/50 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform group-hover:bg-primary group-hover:text-white">
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{feat.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feat.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

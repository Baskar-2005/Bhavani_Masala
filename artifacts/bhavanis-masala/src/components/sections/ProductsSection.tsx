import { motion } from "framer-motion";
import { Flame, Leaf, PackageSearch } from "lucide-react";
import { Button } from "@/components/ui/button";

const products = [
  { name: "Chili Powder", desc: "Fiery red and perfectly ground.", color: "bg-primary/10", border: "border-primary/30" },
  { name: "Turmeric Powder", desc: "Golden healing from Erode.", color: "bg-secondary/10", border: "border-secondary/30" },
  { name: "Coriander Powder", desc: "Earthy and aromatic.", color: "bg-accent/10", border: "border-accent/30" },
  { name: "Sambar Powder", desc: "The soul of South India.", color: "bg-[#8A5A44]/10", border: "border-[#8A5A44]/30" },
  { name: "Rasam Powder", desc: "Tangy, spicy comfort.", color: "bg-primary/10", border: "border-primary/30" },
  { name: "Chicken Masala", desc: "Rich restaurant-style flavor.", color: "bg-[#2D241F]/10", border: "border-[#2D241F]/30" },
  { name: "Garam Masala", desc: "Aromatic blend of whole spices.", color: "bg-secondary/10", border: "border-secondary/30" },
  { name: "Biryani Masala", desc: "For the perfect Sunday feast.", color: "bg-[#8A5A44]/10", border: "border-[#8A5A44]/30" },
];

export function ProductSection() {
  return (
    <section id="products" className="py-24 bg-card relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Our Finest Spices</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Milled at low temperatures to retain volatile oils. Pure, potent, and perfectly balanced.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Hero Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 h-[400px] lg:h-auto rounded-3xl overflow-hidden relative shadow-2xl"
          >
            <img 
              src="/spice-collection.png" 
              alt="Premium Indian Spice Collection" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 flex flex-col justify-end">
              <h3 className="text-3xl font-bold text-white mb-2">The Signature Collection</h3>
              <p className="text-white/80">Every essential spice for the authentic Indian kitchen.</p>
            </div>
          </motion.div>

          {/* Product Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {products.map((product, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`glass-panel p-6 rounded-2xl border ${product.border} ${product.color} glass-card-hover group cursor-pointer relative overflow-hidden`}
              >
                <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
                  <Leaf size={100} />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">{product.name}</h4>
                <p className="text-sm text-muted-foreground mb-4">{product.desc}</p>
                <div className="flex items-center justify-between mt-auto">
                  <div className="flex gap-2 text-xs font-semibold text-foreground/60">
                    <span className="bg-background/50 px-2 py-1 rounded-md">50g</span>
                    <span className="bg-background/50 px-2 py-1 rounded-md">100g</span>
                    <span className="bg-background/50 px-2 py-1 rounded-md">500g</span>
                  </div>
                  <Button variant="ghost" size="icon" className="rounded-full opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0">
                    <PackageSearch size={18} className="text-primary" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="mt-16 text-center">
          <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-8">
            View Complete Catalog
          </Button>
        </div>
      </div>
    </section>
  );
}
